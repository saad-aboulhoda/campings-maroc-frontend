import { computed, Injectable, signal } from '@angular/core';
import { User } from '../types/responses/data/user/User';

export interface Identity {
  id: string;
  email?: string;
  name?: string;
  roles: string[];
}

@Injectable({ providedIn: 'root' })
export class UserStore {
  /** Identity from the Keycloak token, set as soon as the user is logged in. */
  readonly identity = signal<Identity | null>(null);
  /** Profile from user-service, loaded after login. */
  readonly profile = signal<User | null>(null);

  readonly authenticated = computed(() => this.identity() !== null);
  readonly isHost = computed(() => this.identity()?.roles.includes('HOST') ?? false);
  readonly userId = computed(() => this.identity()?.id ?? null);
  readonly displayName = computed(() => {
    const profile = this.profile();
    if (profile?.firstName) {
      return `${profile.firstName} ${profile.lastName ?? ''}`.trim();
    }
    return this.identity()?.name ?? this.identity()?.email ?? '';
  });

  clear() {
    this.identity.set(null);
    this.profile.set(null);
  }
}
