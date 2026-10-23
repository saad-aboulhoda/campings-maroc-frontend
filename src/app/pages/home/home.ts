import { Component, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CampsiteCard } from '../../components/campsite/campsite-card';
import { CampsiteHandler } from '../../handler/campsite/campsiteHandler';
import { CampsiteCriteria } from '../../types/requests/campsite/CampsiteCriteria';
import { Amenity, AMENITY_LABELS } from '../../types/responses/data/campsite/Amenity';
import { Campsite } from '../../types/responses/data/campsite/Campsite';
import { Region, REGION_LABELS } from '../../types/responses/data/campsite/Region';
import { UNIT_TYPE_LABELS, UnitType } from '../../types/responses/data/unit/UnitType';

@Component({
  selector: 'app-home',
  imports: [FormsModule, CampsiteCard],
  template: `
    <section class="hero">
      <h1>Camp under Moroccan skies</h1>
      <p class="muted">From Atlantic beaches to Saharan dunes: find a pitch, a bungalow or a glamping tent.</p>
    </section>

    <form class="card search" (ngSubmit)="search(0)">
      <label>
        Region
        <select name="region" [(ngModel)]="criteria.region">
          <option [ngValue]="undefined">Anywhere</option>
          @for (region of regions; track region[0]) {
            <option [ngValue]="region[0]">{{ region[1] }}</option>
          }
        </select>
      </label>
      <label>
        City
        <input name="city" [(ngModel)]="criteria.city" placeholder="Merzouga, Essaouira..." />
      </label>
      <label>
        Stay type
        <select name="type" [(ngModel)]="criteria.type">
          <option [ngValue]="undefined">Any</option>
          @for (type of unitTypes; track type[0]) {
            <option [ngValue]="type[0]">{{ type[1] }}</option>
          }
        </select>
      </label>
      <label>
        Guests
        <input name="guests" type="number" min="1" max="20" [(ngModel)]="criteria.guests" />
      </label>
      <label>
        Amenity
        <select name="amenity" [(ngModel)]="criteria.amenity">
          <option [ngValue]="undefined">Any</option>
          @for (amenity of amenities; track amenity[0]) {
            <option [ngValue]="amenity[0]">{{ amenity[1] }}</option>
          }
        </select>
      </label>
      <button class="btn btn-primary" type="submit">Search</button>
    </form>

    @if (loading()) {
      <p class="muted">Loading campsites...</p>
    } @else if (campsites().length === 0) {
      <p class="empty">No campsite matches your search yet.</p>
    } @else {
      <div class="grid">
        @for (campsite of campsites(); track campsite.id) {
          <app-campsite-card [campsite]="campsite" />
        }
      </div>
      @if (totalPages() > 1) {
        <div class="pager">
          <button class="btn btn-ghost" [disabled]="page() === 0" (click)="search(page() - 1)">Previous</button>
          <span>Page {{ page() + 1 }} of {{ totalPages() }}</span>
          <button class="btn btn-ghost" [disabled]="page() + 1 >= totalPages()" (click)="search(page() + 1)">Next</button>
        </div>
      }
    }
  `,
})
export class HomePage implements OnInit {
  private readonly campsiteHandler = inject(CampsiteHandler);

  protected readonly regions = Object.entries(REGION_LABELS) as [Region, string][];
  protected readonly unitTypes = Object.entries(UNIT_TYPE_LABELS) as [UnitType, string][];
  protected readonly amenities = Object.entries(AMENITY_LABELS) as [Amenity, string][];

  protected criteria: CampsiteCriteria = {};
  protected readonly campsites = signal<Campsite[]>([]);
  protected readonly loading = signal(true);
  protected readonly page = signal(0);
  protected readonly totalPages = signal(0);

  ngOnInit() {
    this.search(0);
  }

  search(page: number) {
    this.loading.set(true);
    this.campsiteHandler.handleFindByCriteria(this.criteria, page).subscribe((result) => {
      this.campsites.set(result?.content ?? []);
      this.page.set(result?.number ?? 0);
      this.totalPages.set(result?.totalPages ?? 0);
      this.loading.set(false);
    });
  }
}
