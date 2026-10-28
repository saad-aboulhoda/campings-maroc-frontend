import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { StatusBadge } from '../../components/common/status-badge';
import { ReservationHandler } from '../../handler/reservation/reservationHandler';
import { CampsiteService } from '../../services/campsiteService';
import { ConversationService } from '../../services/conversationService';
import { Campsite } from '../../types/responses/data/campsite/Campsite';
import { REGION_LABELS } from '../../types/responses/data/campsite/Region';
import { Reservation } from '../../types/responses/data/reservation/Reservation';

@Component({
  selector: 'app-host-dashboard',
  imports: [RouterLink, CurrencyPipe, DatePipe, StatusBadge],
  template: `
    <div class="page-head">
      <h1>Hosting</h1>
      <a class="btn btn-primary" routerLink="/host/campsites/new">Add a campsite</a>
    </div>

    <h2>My campsites</h2>
    @if (campsites().length === 0) {
      <p class="empty">You have no campsite yet.</p>
    }
    <div class="list">
      @for (campsite of campsites(); track campsite.id) {
        <div class="card reservation-row">
          <div>
            <h3>{{ campsite.name }}</h3>
            <span class="muted">{{ campsite.city }}, {{ regionLabels[campsite.region] }} · {{ campsite.units.length }} units</span>
          </div>
          <span class="badge" [class]="'badge badge-' + campsite.status.toLowerCase()">{{ campsite.status.toLowerCase() }}</span>
          <div class="actions">
            <a class="btn btn-ghost" [routerLink]="['/host/campsites', campsite.id]">Manage</a>
            @if (campsite.status === 'DRAFT') {
              <button class="btn btn-primary" (click)="publish(campsite)">Publish</button>
            }
          </div>
        </div>
      }
    </div>

    <h2>Upcoming reservations</h2>
    @if (reservations().length === 0) {
      <p class="empty">No reservation yet.</p>
    }
    <div class="list">
      @for (reservation of reservations(); track reservation.id) {
        <div class="card reservation-row">
          <div>
            <h3>{{ reservation.campsiteName }} · {{ reservation.unitName }}</h3>
            <span class="muted">
              {{ reservation.checkIn | date: 'mediumDate' }} to {{ reservation.checkOut | date: 'mediumDate' }} ·
              {{ reservation.guests }} guests
            </span>
          </div>
          <strong>{{ reservation.totalPrice | currency: 'MAD' : 'symbol' : '1.0-0' }}</strong>
          <app-status-badge [status]="reservation.status" />
          <button class="btn btn-ghost" (click)="message(reservation)">Message camper</button>
        </div>
      }
    </div>
  `,
})
export class HostDashboardPage implements OnInit {
  private readonly campsiteService = inject(CampsiteService);
  private readonly reservationHandler = inject(ReservationHandler);
  private readonly conversationService = inject(ConversationService);
  private readonly router = inject(Router);

  protected readonly regionLabels = REGION_LABELS;
  protected readonly campsites = signal<Campsite[]>([]);
  protected readonly reservations = signal<Reservation[]>([]);

  ngOnInit() {
    this.loadCampsites();
    this.reservationHandler.handleFindForHost().subscribe((reservations) => this.reservations.set(reservations));
  }

  publish(campsite: Campsite) {
    this.campsiteService.publish(campsite.id).subscribe(() => this.loadCampsites());
  }

  message(reservation: Reservation) {
    this.conversationService
      .create({ reservationId: reservation.id })
      .subscribe((response) => this.router.navigate(['/messages', response.data.id]));
  }

  private loadCampsites() {
    this.campsiteService.findMine().subscribe((response) => this.campsites.set(response.data.content));
  }
}
