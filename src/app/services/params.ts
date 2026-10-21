import { HttpParams } from '@angular/common/http';

/** Builds query parameters, skipping empty values. */
export function toParams(values: object): HttpParams {
  let params = new HttpParams();
  Object.entries(values).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      params = params.set(key, String(value));
    }
  });
  return params;
}
