import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { config } from '../config';
import { AvailabilityCriteria } from '../types/requests/campsite/AvailabilityCriteria';
import { CampsiteCreate } from '../types/requests/campsite/CampsiteCreate';
import { CampsiteCriteria } from '../types/requests/campsite/CampsiteCriteria';
import { CampsiteUpdate } from '../types/requests/campsite/CampsiteUpdate';
import { Campsite } from '../types/responses/data/campsite/Campsite';
import { Unit } from '../types/responses/data/unit/Unit';
import { Page, PageParams } from '../types/responses/system/Page';
import { Result } from '../types/responses/system/Result';
import { toParams } from './params';

@Injectable({ providedIn: 'root' })
export class CampsiteService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${config.api.baseUrl}/campsites`;

  findByCriteria(criteria: CampsiteCriteria = {}, params: PageParams = { page: 0, size: 12 }) {
    return this.http.get<Result<Page<Campsite>>>(this.baseUrl, { params: toParams({ ...criteria, ...params }) });
  }

  findById(id: string) {
    return this.http.get<Result<Campsite>>(`${this.baseUrl}/${id}`);
  }

  findMine(params: PageParams = { page: 0, size: 50 }) {
    return this.http.get<Result<Page<Campsite>>>(`${this.baseUrl}/mine`, { params: toParams(params) });
  }

  availability(id: string, criteria: AvailabilityCriteria) {
    return this.http.get<Result<Unit[]>>(`${this.baseUrl}/${id}/availability`, { params: toParams(criteria) });
  }

  create(item: CampsiteCreate) {
    return this.http.post<Result<Campsite>>(this.baseUrl, item);
  }

  update(id: string, item: CampsiteUpdate) {
    return this.http.put<Result<Campsite>>(`${this.baseUrl}/${id}`, item);
  }

  publish(id: string) {
    return this.http.patch<Result<Campsite>>(`${this.baseUrl}/${id}/publish`, null);
  }

  archive(id: string) {
    return this.http.patch<Result<Campsite>>(`${this.baseUrl}/${id}/archive`, null);
  }
}
