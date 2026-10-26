import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { StatusBadge } from '../../components/common/status-badge';
import { ReservationHandler } from '../../handler/reservation/reservationHandler';
import { ConversationService } from '../../services/conversationService';
import { ReservationService } from '../../services/reservationService';
import { ToastStore } from '../../store/toast-store';
import { Reservation } from '../../types/responses/data/reservation/Reservation';

@Component({
  selector: 'app-reservations',
  imports: [RouterLink, CurrencyPipe, DatePipe, StatusBadge],
  template: `
    <h1>My trips</h1>
    @if (reservations().length === 0) {
      <p class="empty">No reservation yet. <a routerLink="/">Find a campsite</a></p>
    }
    <div class="list">
      @for (reservation of reservations(); track reservation.id) {
        <div class="card reservation-row">
          <div>
            <h3><a [routerLink]="['/campsites', reservation.campsiteId]">{{ reservation.campsiteName }}</a></h3>
            <span class="muted">
              {{ reservation.unitName }} · {{ reservation.checkIn | date: 'mediumDate' }} to
              {{ reservation.checkOut | date: 'mediumDate' }} · {{ reservation.guests }} guests
            </span>
          </div>
          <strong>{{ reservation.totalPrice | currency: 'MAD' : 'symbol' : '1.0-0' }}</strong>
          <app-status-badge [status]="reservation.status" />
          <div class="actions">
            @if (reservation.status === 'PENDING_PAYMENT') {
              <a class="btn btn-primary" [routerLink]="['/reservations', reservation.id, 'pay']">Pay</a>
            }
            @if (reservation.status === 'CONFIRMED' || reservation.status === 'PENDING_PAYMENT') {
              <button class="btn btn-ghost" (click)="message(reservation)">Message host</button>
              <button class="btn btn-danger" (click)="cancel(reservation)">Cancel</button>
            }
          </div>
        </div>
      }
    </div>
  `,
})
export class ReservationsPage implements OnInit {
  private readonly reservationHandler = inject(ReservationHandler);
  private readonly reservationService = inject(ReservationService);
  private readonly conversationService = inject(ConversationService);
  private readonly toast = inject(ToastStore);
  private readonly router = inject(Router);

  protected readonly reservations = signal<Reservation[]>([]);

  ngOnInit() {
    this.load();
  }

  load() {
    this.reservationHandler.handleFindMine().subscribe((reservations) => this.reservations.set(reservations));
  }

  cancel(reservation: Reservation) {
    if (!confirm(`Cancel your stay at ${reservation.campsiteName}? Any payment will be refunded.`)) {
      return;
    }
    this.reservationService.cancel(reservation.id).subscribe(() => {
      this.toast.success('Reservation cancelled.');
      this.load();
    });
  }

  message(reservation: Reservation) {
    this.conversationService
      .create({ reservationId: reservation.id })
      .subscribe((response) => this.router.navigate(['/messages', response.data.id]));
  }
}
