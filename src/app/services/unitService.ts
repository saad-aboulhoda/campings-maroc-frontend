import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { config } from '../config';
import { UnitCreate } from '../types/requests/unit/UnitCreate';
import { UnitUpdate } from '../types/requests/unit/UnitUpdate';
import { Unit } from '../types/responses/data/unit/Unit';
import { Result } from '../types/responses/system/Result';

@Injectable({ providedIn: 'root' })
export class UnitService {
  private readonly http = inject(HttpClient);

  create(campsiteId: string, item: UnitCreate) {
    return this.http.post<Result<Unit>>(`${config.api.baseUrl}/campsites/${campsiteId}/units`, item);
  }

  update(id: string, item: UnitUpdate) {
    return this.http.put<Result<Unit>>(`${config.api.baseUrl}/units/${id}`, item);
  }

  deactivate(id: string) {
    return this.http.delete<Result<null>>(`${config.api.baseUrl}/units/${id}`);
  }
}
