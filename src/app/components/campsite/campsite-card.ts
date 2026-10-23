import { CurrencyPipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AMENITY_LABELS } from '../../types/responses/data/campsite/Amenity';
import { Campsite } from '../../types/responses/data/campsite/Campsite';
import { REGION_LABELS } from '../../types/responses/data/campsite/Region';

@Component({
  selector: 'app-campsite-card',
  imports: [RouterLink, CurrencyPipe],
  template: `
    <a class="card campsite-card" [routerLink]="['/campsites', campsite().id]">
      <div class="campsite-card-head">
        <h3>{{ campsite().name }}</h3>
        <span class="muted">{{ campsite().city }}, {{ regionLabels[campsite().region] }}</span>
      </div>
      <p class="clamp">{{ campsite().description }}</p>
      <div class="chips">
        @for (amenity of campsite().amenities.slice(0, 4); track amenity) {
          <span class="chip">{{ amenityLabels[amenity] }}</span>
        }
      </div>
      @if (campsite().priceFrom) {
        <p class="price">from {{ campsite().priceFrom | currency: 'MAD' : 'symbol' : '1.0-0' }} / night</p>
      }
    </a>
  `,
})
export class CampsiteCard {
  readonly campsite = input.required<Campsite>();
  protected readonly regionLabels = REGION_LABELS;
  protected readonly amenityLabels = AMENITY_LABELS;
}
