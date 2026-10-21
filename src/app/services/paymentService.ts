import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { config } from '../config';
import { PaymentCreate } from '../types/requests/payment/PaymentCreate';
import { Payment } from '../types/responses/data/payment/Payment';
import { Result } from '../types/responses/system/Result';

@Injectable({ providedIn: 'root' })
export class PaymentService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${config.api.baseUrl}/payments`;

  /**
   * The idempotency key must stay the same when the same payment attempt is retried,
   * so a lost response never leads to a second charge.
   */
  pay(item: PaymentCreate, idempotencyKey: string) {
    return this.http.post<Result<Payment>>(this.baseUrl, item, { headers: { 'Idempotency-Key': idempotencyKey } });
  }

  findByReservation(reservationId: string) {
    return this.http.get<Result<Payment[]>>(this.baseUrl, { params: { reservationId } });
  }
}
