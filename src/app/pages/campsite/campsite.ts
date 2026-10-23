import { CurrencyPipe } from '@angular/common';
import { Component, computed, inject, input, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { config } from '../../config';
import { addDays, isoDate, nightsBetween } from '../../lib-dates';
import { AuthService } from '../../services/authService';
import { CampsiteService } from '../../services/campsiteService';
import { ReservationService } from '../../services/reservationService';
import { UserStore } from '../../store/user-store';
import { AMENITY_LABELS } from '../../types/responses/data/campsite/Amenity';
import { Campsite } from '../../types/responses/data/campsite/Campsite';
import { REGION_LABELS } from '../../types/responses/data/campsite/Region';
import { Unit } from '../../types/responses/data/unit/Unit';
import { UNIT_TYPE_LABELS } from '../../types/responses/data/unit/UnitType';

@Component({
  selector: 'app-campsite',
  imports: [FormsModule, CurrencyPipe],
  template: `
    @if (campsite(); as campsite) {
      <section class="detail">
        <div>
          <h1>{{ campsite.name }}</h1>
          <p class="muted">{{ campsite.address || campsite.city }}, {{ regionLabels[campsite.region] }}</p>
          @if (campsite.status !== 'PUBLISHED') {
            <p class="notice">This campsite is {{ campsite.status.toLowerCase() }} and only visible to you.</p>
          }
          <p class="pre-line">{{ campsite.description }}</p>
          <div class="chips">
            @for (amenity of campsite.amenities; track amenity) {
              <span class="chip">{{ amenityLabels[amenity] }}</span>
            }
          </div>
        </div>

        <form class="card booking" (ngSubmit)="checkAvailability()">
          <h2>Check availability</h2>
          <label>Check-in <input type="date" name="checkIn" [min]="today" [(ngModel)]="checkIn" required /></label>
          <label>Check-out <input type="date" name="checkOut" [min]="checkIn" [(ngModel)]="checkOut" required /></label>
          <label>Guests <input type="number" name="guests" min="1" [max]="maxGuests" [(ngModel)]="guests" required /></label>
          <button class="btn btn-primary" type="submit">See units</button>
        </form>
      </section>

      @if (units(); as units) {
        <h2>{{ nights() }} night{{ nights() > 1 ? 's' : '' }}, {{ guests }} guest{{ guests > 1 ? 's' : '' }}</h2>
        @if (units.length === 0) {
          <p class="empty">No unit fits {{ guests }} guests here.</p>
        }
        <div class="list">
          @for (unit of units; track unit.id) {
            <div class="card unit-row">
              <div>
                <h3>{{ unit.name }}</h3>
                <span class="muted">{{ unitTypeLabels[unit.type] }} · up to {{ unit.capacity }} guests</span>
              </div>
              <div class="unit-price">
                <strong>{{ unit.nightlyPrice * nights() | currency: 'MAD' : 'symbol' : '1.0-0' }}</strong>
                <span class="muted">{{ unit.nightlyPrice | currency: 'MAD' : 'symbol' : '1.0-0' }} / night</span>
              </div>
              @if (unit.available) {
                <button class="btn btn-primary" [disabled]="booking()" (click)="book(unit)">Book</button>
              } @else {
                <span class="badge badge-cancelled">Taken</span>
              }
            </div>
          }
        </div>
      } @else {
        <h2>Units</h2>
        <div class="list">
          @for (unit of campsite.units; track unit.id) {
            <div class="card unit-row">
              <div>
                <h3>{{ unit.name }}</h3>
                <span class="muted">{{ unitTypeLabels[unit.type] }} · up to {{ unit.capacity }} guests</span>
              </div>
              <span>{{ unit.nightlyPrice | currency: 'MAD' : 'symbol' : '1.0-0' }} / night</span>
            </div>
          }
        </div>
      }
    } @else if (notFound()) {
      <p class="empty">This campsite does not exist or is not published.</p>
    }
  `,
})
export class CampsitePage implements OnInit {
  readonly id = input.required<string>();

  private readonly campsiteService = inject(CampsiteService);
  private readonly reservationService = inject(ReservationService);
  private readonly authService = inject(AuthService);
  private readonly userStore = inject(UserStore);
  private readonly router = inject(Router);

  protected readonly regionLabels = REGION_LABELS;
  protected readonly amenityLabels = AMENITY_LABELS;
  protected readonly unitTypeLabels = UNIT_TYPE_LABELS;
  protected readonly maxGuests = config.reservation.maxGuests;
  protected readonly today = isoDate(new Date());

  protected checkIn = isoDate(addDays(new Date(), 7));
  protected checkOut = isoDate(addDays(new Date(), 9));
  protected guests = 2;

  protected readonly campsite = signal<Campsite | null>(null);
  protected readonly notFound = signal(false);
  protected readonly units = signal<Unit[] | null>(null);
  protected readonly booking = signal(false);
  private readonly searchedNights = signal(0);
  protected readonly nights = computed(() => this.searchedNights());

  ngOnInit() {
    this.campsiteService.findById(this.id()).subscribe({
      next: (response) => this.campsite.set(response.data),
      error: () => this.notFound.set(true),
    });
  }

  checkAvailability() {
    this.campsiteService
      .availability(this.id(), { checkIn: this.checkIn, checkOut: this.checkOut, guests: this.guests })
      .subscribe((response) => {
        this.searchedNights.set(nightsBetween(this.checkIn, this.checkOut));
        this.units.set(response.data);
      });
  }

  book(unit: Unit) {
    if (!this.userStore.authenticated()) {
      this.authService.login(this.router.url);
      return;
    }
    this.booking.set(true);
    this.reservationService
      .create({ unitId: unit.id, checkIn: this.checkIn, checkOut: this.checkOut, guests: this.guests })
      .subscribe({
        next: (response) => this.router.navigate(['/reservations', response.data.id, 'pay']),
        error: () => {
          // Someone else may have taken the nights: refresh what is still free.
          this.booking.set(false);
          this.checkAvailability();
        },
      });
  }
}
