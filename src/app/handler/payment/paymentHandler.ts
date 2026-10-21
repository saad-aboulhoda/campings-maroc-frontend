import { inject, Injectable } from '@angular/core';
import { catchError, map, of } from 'rxjs';
import { PaymentService } from '../../services/paymentService';

@Injectable({ providedIn: 'root' })
export class PaymentHandler {
  private readonly paymentService = inject(PaymentService);

  handleFindByReservation(reservationId: string) {
    return this.paymentService.findByReservation(reservationId).pipe(
      map((response) => response.data),
      catchError((error) => {
        console.error('Error fetching payments:', error);
        return of([]);
      }),
    );
  }
}
