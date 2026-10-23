import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FieldError } from '../../components/common/field-error';
import { AuthService } from '../../services/authService';
import { UserService } from '../../services/userService';
import { ToastStore } from '../../store/toast-store';
import { UserCreate } from '../../types/requests/user/UserCreate';

@Component({
  selector: 'app-register',
  imports: [FormsModule, FieldError],
  template: `
    <form class="card narrow" (ngSubmit)="register()">
      <h1>Create your account</h1>
      <div class="row">
        <label>First name <input name="firstName" [(ngModel)]="item.firstName" required /></label>
        <label>Last name <input name="lastName" [(ngModel)]="item.lastName" required /></label>
      </div>
      <app-field-error field="firstName" />
      <app-field-error field="lastName" />
      <label>Email <input name="email" type="email" [(ngModel)]="item.email" required /></label>
      <app-field-error field="email" />
      <label>Password <input name="password" type="password" minlength="8" [(ngModel)]="item.password" required /></label>
      <app-field-error field="password" />
      <fieldset class="choice">
        <legend>I want to</legend>
        <label><input type="radio" name="accountType" value="CAMPER" [(ngModel)]="item.accountType" /> Book stays</label>
        <label><input type="radio" name="accountType" value="HOST" [(ngModel)]="item.accountType" /> Book stays and host my campsite</label>
      </fieldset>
      <button class="btn btn-primary" type="submit" [disabled]="submitting()">Sign up</button>
      <p class="muted">Already have an account? <a href="" (click)="$event.preventDefault(); login()">Log in</a></p>
    </form>
  `,
})
export class RegisterPage {
  private readonly userService = inject(UserService);
  private readonly authService = inject(AuthService);
  private readonly toast = inject(ToastStore);

  protected item: UserCreate = { firstName: '', lastName: '', email: '', password: '', accountType: 'CAMPER' };
  protected readonly submitting = signal(false);

  register() {
    this.submitting.set(true);
    this.userService.register(this.item).subscribe({
      next: () => {
        this.toast.success('Your account is ready. Log in to continue.');
        this.authService.login('/', this.item.email);
      },
      error: () => this.submitting.set(false),
    });
  }

  login() {
    this.authService.login('/');
  }
}
