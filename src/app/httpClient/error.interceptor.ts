import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { AuthService } from '../services/authService';
import { ErrorStore } from '../store/error-store';
import { ToastStore } from '../store/toast-store';

/**
 * Central error handling, like the response interceptor of the social-media frontend:
 * 401 sends the user to login, 400 fills the field errors, no response means the backend is down.
 */
export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const errorStore = inject(ErrorStore);
  const toast = inject(ToastStore);
  const router = inject(Router);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status === 401) {
        authService.login(router.url);
      } else if (error.status === 400 && error.error?.data && typeof error.error.data === 'object') {
        errorStore.setFieldsError(new Map(Object.entries(error.error.data as Record<string, string>)));
        setTimeout(() => errorStore.clearFieldsError(), 3000);
      } else if (error.status === 0) {
        toast.error('Network error. Please check your connection.');
        if (router.url !== '/server-error') {
          router.navigateByUrl('/server-error');
        }
      } else if (error.status !== 404) {
        toast.error(error.error?.message ?? 'Something went wrong. Please try again.');
      }
      return throwError(() => error);
    }),
  );
};
