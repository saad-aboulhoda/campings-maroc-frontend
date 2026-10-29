import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AuthService } from '../services/authService';
import { ErrorStore } from '../store/error-store';
import { ToastStore } from '../store/toast-store';
import { errorInterceptor } from './error.interceptor';

describe('errorInterceptor', () => {
  let http: HttpClient;
  let controller: HttpTestingController;
  let authService: jasmine.SpyObj<AuthService>;

  beforeEach(() => {
    authService = jasmine.createSpyObj<AuthService>('AuthService', ['login']);
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideHttpClient(withInterceptors([errorInterceptor])),
        provideHttpClientTesting(),
        { provide: AuthService, useValue: authService },
      ],
    });
    http = TestBed.inject(HttpClient);
    controller = TestBed.inject(HttpTestingController);
  });

  it('fills the field errors on 400', () => {
    http.post('/v1/users', {}).subscribe({ error: () => undefined });
    controller.expectOne('/v1/users').flush(
      { flag: false, code: 400, message: 'Invalid', data: { email: 'The email is not valid' } },
      { status: 400, statusText: 'Bad Request' },
    );

    expect(TestBed.inject(ErrorStore).fieldError('email')).toBe('The email is not valid');
  });

  it('sends the user to login on 401', () => {
    http.get('/v1/reservations').subscribe({ error: () => undefined });
    controller.expectOne('/v1/reservations').flush(null, { status: 401, statusText: 'Unauthorized' });

    expect(authService.login).toHaveBeenCalled();
  });

  it('shows the server message for business errors', () => {
    http.post('/v1/reservations', {}).subscribe({ error: () => undefined });
    controller.expectOne('/v1/reservations').flush(
      { flag: false, code: 409, message: 'This unit is not available for the selected dates.', data: null },
      { status: 409, statusText: 'Conflict' },
    );

    expect(TestBed.inject(ToastStore).toasts()[0].text).toBe('This unit is not available for the selected dates.');
  });
});
