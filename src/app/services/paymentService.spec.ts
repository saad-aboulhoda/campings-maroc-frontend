import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { config } from '../config';
import { PaymentService } from './paymentService';

describe('PaymentService', () => {
  let service: PaymentService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    service = TestBed.inject(PaymentService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('sends the idempotency key as a header', () => {
    service.pay({ reservationId: 'r-1', method: 'CARD', paymentToken: 'tok_visa' }, 'key-1').subscribe();

    const request = http.expectOne(`${config.api.baseUrl}/payments`);
    expect(request.request.method).toBe('POST');
    expect(request.request.headers.get('Idempotency-Key')).toBe('key-1');
    expect(request.request.body.reservationId).toBe('r-1');
    request.flush({ flag: true, code: 200, message: 'Success', data: null });
  });
});
