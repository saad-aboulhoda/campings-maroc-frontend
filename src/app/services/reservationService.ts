import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { config } from '../config';
import { ReservationCreate } from '../types/requests/reservation/ReservationCreate';
import { Reservation } from '../types/responses/data/reservation/Reservation';
import { Page, PageParams } from '../types/responses/system/Page';
import { Result } from '../types/responses/system/Result';
import { toParams } from './params';

@Injectable({ providedIn: 'root' })
export class ReservationService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${config.api.baseUrl}/reservations`;

  create(item: ReservationCreate) {
    return this.http.post<Result<Reservation>>(this.baseUrl, item);
  }

  findById(id: string) {
    return this.http.get<Result<Reservation>>(`${this.baseUrl}/${id}`);
  }

  findMine(params: PageParams = { page: 0, size: 20, sort: 'checkIn,desc' }) {
    return this.http.get<Result<Page<Reservation>>>(this.baseUrl, { params: toParams(params) });
  }

  findForHost(params: PageParams = { page: 0, size: 20, sort: 'checkIn,asc' }) {
    return this.http.get<Result<Page<Reservation>>>(`${this.baseUrl}/host`, { params: toParams(params) });
  }

  cancel(id: string) {
    return this.http.patch<Result<Reservation>>(`${this.baseUrl}/${id}/cancel`, null);
  }
}
