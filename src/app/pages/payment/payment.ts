import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, computed, DestroyRef, inject, input, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { PaymentService } from '../../services/paymentService';
import { ReservationService } from '../../services/reservationService';
import { ToastStore } from '../../store/toast-store';
import { PaymentMethod } from '../../types/responses/data/payment/PaymentMethod';
import { Reservation } from '../../types/responses/data/reservation/Reservation';

@Component({
  selector: 'app-payment',
  imports: [FormsModule, CurrencyPipe, DatePipe],
  template: `
    @if (reservation(); as reservation) {
      <div class="card narrow">
        <h1>Pay for your stay</h1>
        <p>
          <strong>{{ reservation.campsiteName }}</strong> · {{ reservation.unitName }}<br />
          {{ reservation.checkIn | date: 'mediumDate' }} to {{ reservation.checkOut | date: 'mediumDate' }},
          {{ reservation.nights }} nights, {{ reservation.guests }} guests
        </p>
        <p class="total">{{ reservation.totalPrice | currency: 'MAD' : 'symbol' : '1.2-2' }}</p>

        @if (reservation.status !== 'PENDING_PAYMENT') {
          <p class="notice">This reservation is {{ reservation.status.toLowerCase().replace('_', ' ') }}.</p>
        } @else if (secondsLeft() <= 0) {
          <p class="notice">The payment deadline has passed and the nights were released. Please book again.</p>
        } @else {
          <p class="muted">The nights are held for you for another {{ countdown() }}.</p>
          <form (ngSubmit)="pay()">
            <fieldset class="choice">
              <legend>Payment method</legend>
              <label><input type="radio" name="method" value="CARD" [(ngModel)]="method" /> Card</label>
              <label><input type="radio" name="method" value="MOBILE_WALLET" [(ngModel)]="method" /> Mobile wallet</label>
            </fieldset>
            <label>
              Payment token
              <input name="paymentToken" [(ngModel)]="paymentToken" required />
              <small class="muted">Development provider: any token succeeds, tok_declined is refused.</small>
            </label>
            <button class="btn btn-primary" type="submit" [disabled]="paying()">Pay now</button>
          </form>
        }
      </div>
    }
  `,
})
export class PaymentPage implements OnInit {
  readonly id = input.required<string>();

  private readonly reservationService = inject(ReservationService);
  private readonly paymentService = inject(PaymentService);
  private readonly toast = inject(ToastStore);
  private readonly router = inject(Router);

  protected readonly reservation = signal<Reservation | null>(null);
  protected readonly paying = signal(false);
  protected readonly now = signal(Date.now());
  protected method: PaymentMethod = 'CARD';
  protected paymentToken = 'tok_visa';

  /** One key per payment attempt, reused if the same attempt is retried after a network error. */
  private idempotencyKey = crypto.randomUUID();

  protected readonly secondsLeft = computed(() => {
    const expiresAt = this.reservation()?.expiresAt;
    return expiresAt ? Math.floor((new Date(expiresAt).getTime() - this.now()) / 1000) : 0;
  });
  protected readonly countdown = computed(() => {
    const seconds = Math.max(this.secondsLeft(), 0);
    return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
  });

  constructor() {
    const timer = setInterval(() => this.now.set(Date.now()), 1000);
    inject(DestroyRef).onDestroy(() => clearInterval(timer));
  }

  ngOnInit() {
    this.reservationService.findById(this.id()).subscribe((response) => this.reservation.set(response.data));
  }

  pay() {
    this.paying.set(true);
    this.paymentService
      .pay({ reservationId: this.id(), method: this.method, paymentToken: this.paymentToken }, this.idempotencyKey)
      .subscribe({
        next: (response) => {
          if (response.data.status === 'SUCCEEDED') {
            this.toast.success('Payment received. Your reservation is being confirmed.');
            this.router.navigateByUrl('/reservations');
          } else {
            this.toast.error(response.data.failureReason ?? 'The payment was declined.');
            // A declined attempt is final: the next try is a new payment.
            this.idempotencyKey = crypto.randomUUID();
            this.paying.set(false);
          }
        },
        error: () => this.paying.set(false),
      });
  }
}
