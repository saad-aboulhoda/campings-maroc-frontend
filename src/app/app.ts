import { Component, effect, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './components/layout/navbar';
import { Toasts } from './components/layout/toasts';
import { config } from './config';
import { UserService } from './services/userService';
import { UserStore } from './store/user-store';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, Toasts],
  template: `
    <app-navbar />
    <main class="container">
      <router-outlet />
    </main>
    <footer class="footer">
      {{ appName }} · <a [href]="authorUrl" target="_blank" rel="noopener">{{ author }}</a>
    </footer>
    <app-toasts />
  `,
})
export class App {
  protected readonly appName = config.app.name;
  protected readonly author = config.app.author;
  protected readonly authorUrl = config.app.authorUrl;

  private readonly userStore = inject(UserStore);
  private readonly userService = inject(UserService);

  constructor() {
    // Load the profile once the user is logged in.
    effect(() => {
      if (this.userStore.authenticated() && !this.userStore.profile()) {
        this.userService.me().subscribe((response) => this.userStore.profile.set(response.data));
      }
    });
  }
}
