import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { config } from '../../config';
import { AuthService } from '../../services/authService';
import { UserStore } from '../../store/user-store';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  template: `
    <header class="navbar">
      <a routerLink="/" class="brand">{{ appName }}</a>
      <nav>
        <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }">Explore</a>
        @if (userStore.authenticated()) {
          <a routerLink="/reservations" routerLinkActive="active">My trips</a>
          <a routerLink="/messages" routerLinkActive="active">Messages</a>
          @if (userStore.isHost()) {
            <a routerLink="/host" routerLinkActive="active">Hosting</a>
          }
          <a routerLink="/profile" routerLinkActive="active">{{ userStore.displayName() || 'Profile' }}</a>
          <button class="btn btn-ghost" (click)="logout()">Log out</button>
        } @else {
          <button class="btn btn-ghost" (click)="login()">Log in</button>
          <a routerLink="/register" class="btn btn-primary">Sign up</a>
        }
      </nav>
    </header>
  `,
})
export class Navbar {
  protected readonly appName = config.app.name;
  protected readonly userStore = inject(UserStore);
  private readonly authService = inject(AuthService);

  login() {
    this.authService.login();
  }

  logout() {
    this.authService.logout();
  }
}
