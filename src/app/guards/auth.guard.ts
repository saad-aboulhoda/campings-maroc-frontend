import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/authService';
import { UserStore } from '../store/user-store';

export const authGuard: CanActivateFn = (_route, state) => {
  if (inject(UserStore).authenticated()) {
    return true;
  }
  inject(AuthService).login(state.url);
  return false;
};

export const hostGuard: CanActivateFn = (_route, state) => {
  const userStore = inject(UserStore);
  if (!userStore.authenticated()) {
    inject(AuthService).login(state.url);
    return false;
  }
  return userStore.isHost() ? true : inject(Router).parseUrl('/profile');
};
