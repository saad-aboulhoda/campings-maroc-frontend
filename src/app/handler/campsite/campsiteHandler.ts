import { inject, Injectable } from '@angular/core';
import { catchError, map, of } from 'rxjs';
import { CampsiteService } from '../../services/campsiteService';
import { CampsiteCriteria } from '../../types/requests/campsite/CampsiteCriteria';

@Injectable({ providedIn: 'root' })
export class CampsiteHandler {
  private readonly campsiteService = inject(CampsiteService);

  handleFindByCriteria(criteria?: CampsiteCriteria, page = 0) {
    return this.campsiteService.findByCriteria(criteria, { page, size: 12 }).pipe(
      map((response) => response.data),
      catchError((error) => {
        console.error('Error fetching campsites:', error);
        return of(undefined);
      }),
    );
  }
}
