import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { from, switchMap } from 'rxjs';
import { config } from '../config';
import { AuthService } from '../services/authService';

/** Adds the Keycloak access token to every call to the API gateway. */
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  if (!req.url.startsWith(config.api.baseUrl)) {
    return next(req);
  }
  const authService = inject(AuthService);
  return from(authService.freshToken()).pipe(
    switchMap((token) =>
      next(token ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } }) : req),
    ),
  );
};
