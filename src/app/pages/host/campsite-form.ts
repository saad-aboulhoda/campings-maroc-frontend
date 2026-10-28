import { CurrencyPipe } from '@angular/common';
import { Component, inject, input, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { FieldError } from '../../components/common/field-error';
import { CampsiteService } from '../../services/campsiteService';
import { UnitService } from '../../services/unitService';
import { ToastStore } from '../../store/toast-store';
import { CampsiteCreate } from '../../types/requests/campsite/CampsiteCreate';
import { UnitCreate } from '../../types/requests/unit/UnitCreate';
import { Amenity, AMENITY_LABELS } from '../../types/responses/data/campsite/Amenity';
import { Campsite } from '../../types/responses/data/campsite/Campsite';
import { Region, REGION_LABELS } from '../../types/responses/data/campsite/Region';
import { UNIT_TYPE_LABELS, UnitType } from '../../types/responses/data/unit/UnitType';

@Component({
  selector: 'app-campsite-form',
  imports: [FormsModule, CurrencyPipe, FieldError],
  template: `
    <form class="card" (ngSubmit)="save()">
      <h1>{{ id() ? 'Manage campsite' : 'New campsite' }}</h1>
      <label>Name <input name="name" [(ngModel)]="item.name" required /></label>
      <app-field-error field="name" />
      <label>Description <textarea name="description" rows="4" [(ngModel)]="item.description"></textarea></label>
      <div class="row">
        <label>
          Region
          <select name="region" [(ngModel)]="item.region" required>
            @for (region of regions; track region[0]) {
              <option [ngValue]="region[0]">{{ region[1] }}</option>
            }
          </select>
        </label>
        <label>City <input name="city" [(ngModel)]="item.city" required /></label>
      </div>
      <app-field-error field="city" />
      <label>Address <input name="address" [(ngModel)]="item.address" /></label>
      <div class="row">
        <label>Latitude <input name="latitude" type="number" step="0.000001" [(ngModel)]="item.latitude" /></label>
        <label>Longitude <input name="longitude" type="number" step="0.000001" [(ngModel)]="item.longitude" /></label>
      </div>
      <app-field-error field="latitude" />
      <app-field-error field="longitude" />
      <fieldset class="choice grid-choice">
        <legend>Amenities</legend>
        @for (amenity of amenities; track amenity[0]) {
          <label>
            <input type="checkbox" [checked]="item.amenities.includes(amenity[0])" (change)="toggle(amenity[0])" />
            {{ amenity[1] }}
          </label>
        }
      </fieldset>
      <button class="btn btn-primary" type="submit">{{ id() ? 'Save changes' : 'Create campsite' }}</button>
    </form>

    @if (campsite(); as campsite) {
      <div class="card">
        <div class="page-head">
          <h2>Units</h2>
          <span class="badge" [class]="'badge badge-' + campsite.status.toLowerCase()">{{ campsite.status.toLowerCase() }}</span>
        </div>
        <div class="list">
          @for (unit of campsite.units; track unit.id) {
            <div class="unit-row" [class.inactive]="!unit.active">
              <div>
                <h3>{{ unit.name }}</h3>
                <span class="muted">{{ unitTypeLabels[unit.type] }} · up to {{ unit.capacity }} guests</span>
              </div>
              <span>{{ unit.nightlyPrice | currency: 'MAD' : 'symbol' : '1.0-0' }} / night</span>
              @if (unit.active) {
                <button class="btn btn-danger" (click)="deactivate(unit.id)">Deactivate</button>
              } @else {
                <span class="muted">inactive</span>
              }
            </div>
          }
        </div>

        <form class="row unit-form" (ngSubmit)="addUnit()">
          <label>Name <input name="unitName" [(ngModel)]="unit.name" required /></label>
          <label>
            Type
            <select name="unitType" [(ngModel)]="unit.type">
              @for (type of unitTypes; track type[0]) {
                <option [ngValue]="type[0]">{{ type[1] }}</option>
              }
            </select>
          </label>
          <label>Capacity <input name="capacity" type="number" min="1" max="20" [(ngModel)]="unit.capacity" /></label>
          <label>Price / night (MAD) <input name="nightlyPrice" type="number" min="1" [(ngModel)]="unit.nightlyPrice" /></label>
          <button class="btn btn-primary" type="submit">Add unit</button>
        </form>
        <app-field-error field="nightlyPrice" />
        <app-field-error field="capacity" />

        <div class="actions">
          @if (campsite.status === 'DRAFT') {
            <button class="btn btn-primary" (click)="publish()">Publish</button>
          }
          @if (campsite.status === 'PUBLISHED') {
            <button class="btn btn-danger" (click)="archive()">Archive</button>
          }
        </div>
      </div>
    }
  `,
})
export class CampsiteFormPage implements OnInit {
  readonly id = input<string>();

  private readonly campsiteService = inject(CampsiteService);
  private readonly unitService = inject(UnitService);
  private readonly toast = inject(ToastStore);
  private readonly router = inject(Router);

  protected readonly regions = Object.entries(REGION_LABELS) as [Region, string][];
  protected readonly amenities = Object.entries(AMENITY_LABELS) as [Amenity, string][];
  protected readonly unitTypes = Object.entries(UNIT_TYPE_LABELS) as [UnitType, string][];
  protected readonly unitTypeLabels = UNIT_TYPE_LABELS;

  protected item: CampsiteCreate = { name: '', region: 'SOUSS_MASSA', city: '', amenities: [] };
  protected unit: UnitCreate = this.emptyUnit();
  protected readonly campsite = signal<Campsite | null>(null);

  ngOnInit() {
    const id = this.id();
    if (id) {
      this.campsiteService.findById(id).subscribe((response) => this.show(response.data));
    }
  }

  toggle(amenity: Amenity) {
    this.item.amenities = this.item.amenities.includes(amenity)
      ? this.item.amenities.filter((value) => value !== amenity)
      : [...this.item.amenities, amenity];
  }

  save() {
    const id = this.id();
    if (id) {
      this.campsiteService.update(id, this.item).subscribe((response) => {
        this.show(response.data);
        this.toast.success('Campsite saved.');
      });
    } else {
      this.campsiteService.create(this.item).subscribe((response) => {
        this.toast.success('Campsite created. Add its units, then publish it.');
        this.router.navigate(['/host/campsites', response.data.id]);
      });
    }
  }

  addUnit() {
    const campsite = this.campsite();
    if (!campsite) {
      return;
    }
    this.unitService.create(campsite.id, this.unit).subscribe(() => {
      this.unit = this.emptyUnit();
      this.reload();
    });
  }

  deactivate(unitId: string) {
    this.unitService.deactivate(unitId).subscribe(() => this.reload());
  }

  publish() {
    this.campsiteService.publish(this.id()!).subscribe((response) => {
      this.show(response.data);
      this.toast.success('Your campsite is live.');
    });
  }

  archive() {
    if (confirm('Archive this campsite? It will no longer be bookable.')) {
      this.campsiteService.archive(this.id()!).subscribe((response) => this.show(response.data));
    }
  }

  private reload() {
    this.campsiteService.findById(this.id()!).subscribe((response) => this.show(response.data));
  }

  private show(campsite: Campsite) {
    this.campsite.set(campsite);
    this.item = {
      name: campsite.name,
      description: campsite.description,
      region: campsite.region,
      city: campsite.city,
      address: campsite.address,
      latitude: campsite.latitude,
      longitude: campsite.longitude,
      amenities: [...campsite.amenities],
    };
  }

  private emptyUnit(): UnitCreate {
    return { name: '', type: 'TENT_PITCH', capacity: 2, nightlyPrice: 150 };
  }
}
