import { inject, Injectable } from '@angular/core';
import Keycloak from 'keycloak-js';
import { config } from '../config';
import { UserStore } from '../store/user-store';

/**
 * Login goes through Keycloak (authorization code flow with PKCE). The app never sees passwords,
 * except on the sign-up form, which sends them to user-service once to create the account.
 */
@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly userStore = inject(UserStore);
  private readonly keycloak = new Keycloak({
    url: config.auth.keycloak.url,
    realm: config.auth.keycloak.realm,
    clientId: config.auth.keycloak.clientId,
  });

  async init(): Promise<void> {
    try {
      await this.keycloak.init({
        onLoad: 'check-sso',
        pkceMethod: 'S256',
        checkLoginIframe: false,
        silentCheckSsoRedirectUri: `${window.location.origin}/silent-check-sso.html`,
      });
    } catch (error) {
      console.error('Keycloak is not reachable, continuing as a guest', error);
    }
    this.keycloak.onTokenExpired = () => {
      this.keycloak.updateToken(config.auth.minValiditySeconds).catch(() => this.userStore.clear());
    };
    this.keycloak.onAuthLogout = () => this.userStore.clear();
    this.syncIdentity();
  }

  get authenticated(): boolean {
    return !!this.keycloak.authenticated;
  }

  /** Returns a token that is valid for at least a few more seconds, refreshing it when needed. */
  async freshToken(): Promise<string | undefined> {
    if (!this.keycloak.authenticated) {
      return undefined;
    }
    try {
      const refreshed = await this.keycloak.updateToken(config.auth.minValiditySeconds);
      if (refreshed) {
        this.syncIdentity();
      }
    } catch {
      this.userStore.clear();
      return undefined;
    }
    return this.keycloak.token;
  }

  login(redirectPath?: string, loginHint?: string) {
    return this.keycloak.login({
      redirectUri: window.location.origin + (redirectPath ?? window.location.pathname),
      loginHint,
    });
  }

  logout() {
    this.userStore.clear();
    return this.keycloak.logout({ redirectUri: window.location.origin });
  }

  /** Gets a new token after the roles changed on the server, e.g. after becoming a host. */
  async reloadRoles() {
    await this.keycloak.updateToken(-1);
    this.syncIdentity();
  }

  private syncIdentity() {
    const token = this.keycloak.tokenParsed;
    if (!this.keycloak.authenticated || !token?.sub) {
      this.userStore.identity.set(null);
      return;
    }
    this.userStore.identity.set({
      id: token.sub,
      email: token['email'],
      name: token['name'],
      roles: token.realm_access?.roles ?? [],
    });
  }
}
