import { inject, Injectable } from '@angular/core';
import { catchError, map, of } from 'rxjs';
import { ReservationService } from '../../services/reservationService';

@Injectable({ providedIn: 'root' })
export class ReservationHandler {
  private readonly reservationService = inject(ReservationService);

  handleFindMine() {
    return this.reservationService.findMine().pipe(
      map((response) => response.data.content),
      catchError((error) => {
        console.error('Error fetching reservations:', error);
        return of([]);
      }),
    );
  }

  handleFindForHost() {
    return this.reservationService.findForHost().pipe(
      map((response) => response.data.content),
      catchError((error) => {
        console.error('Error fetching host reservations:', error);
        return of([]);
      }),
    );
  }
}
