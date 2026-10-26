import { Component, effect, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { FieldError } from '../../components/common/field-error';
import { AuthService } from '../../services/authService';
import { UserService } from '../../services/userService';
import { ToastStore } from '../../store/toast-store';
import { UserStore } from '../../store/user-store';
import { UserUpdate } from '../../types/requests/user/UserUpdate';

@Component({
  selector: 'app-profile',
  imports: [FormsModule, FieldError],
  template: `
    <form class="card narrow" (ngSubmit)="save()">
      <h1>Profile</h1>
      <p class="muted">{{ userStore.identity()?.email }}</p>
      <div class="row">
        <label>First name <input name="firstName" [(ngModel)]="item.firstName" /></label>
        <label>Last name <input name="lastName" [(ngModel)]="item.lastName" /></label>
      </div>
      <app-field-error field="firstName" />
      <app-field-error field="lastName" />
      <label>Phone <input name="phone" [(ngModel)]="item.phone" placeholder="+212..." /></label>
      <app-field-error field="phone" />
      <label>Avatar URL <input name="avatarUrl" [(ngModel)]="item.avatarUrl" /></label>
      <app-field-error field="avatarUrl" />
      <button class="btn btn-primary" type="submit">Save</button>
    </form>

    @if (!userStore.isHost()) {
      <div class="card narrow">
        <h2>Host your campsite</h2>
        <p class="muted">List your campsite and its pitches, bungalows or tents, and receive bookings.</p>
        <button class="btn btn-primary" [disabled]="becomingHost()" (click)="becomeHost()">Become a host</button>
      </div>
    }
  `,
})
export class ProfilePage {
  private readonly userService = inject(UserService);
  private readonly authService = inject(AuthService);
  private readonly toast = inject(ToastStore);
  private readonly router = inject(Router);
  protected readonly userStore = inject(UserStore);

  protected item: UserUpdate = {};
  protected readonly becomingHost = signal(false);

  constructor() {
    effect(() => {
      const profile = this.userStore.profile();
      if (profile) {
        this.item = {
          firstName: profile.firstName,
          lastName: profile.lastName,
          phone: profile.phone ?? '',
          avatarUrl: profile.avatarUrl ?? '',
        };
      }
    });
  }

  save() {
    this.userService.update(this.item).subscribe((response) => {
      this.userStore.profile.set(response.data);
      this.toast.success('Profile saved.');
    });
  }

  becomeHost() {
    this.becomingHost.set(true);
    this.userService.becomeHost().subscribe({
      next: async () => {
        await this.authService.reloadRoles();
        this.toast.success('You are now a host. Add your first campsite.');
        this.router.navigateByUrl('/host/campsites/new');
      },
      error: () => this.becomingHost.set(false),
    });
  }
}
