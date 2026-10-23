import { Component, computed, input } from '@angular/core';
import {
  RESERVATION_STATUS_LABELS,
  ReservationStatus,
} from '../../types/responses/data/reservation/ReservationStatus';

@Component({
  selector: 'app-status-badge',
  template: `<span class="badge" [class]="'badge badge-' + status().toLowerCase()">{{ label() }}</span>`,
})
export class StatusBadge {
  readonly status = input.required<ReservationStatus>();
  protected readonly label = computed(() => RESERVATION_STATUS_LABELS[this.status()]);
}
