import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { config } from '../config';
import { CampsiteService } from './campsiteService';

describe('CampsiteService', () => {
  let service: CampsiteService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    service = TestBed.inject(CampsiteService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('only sends the search criteria that are set', () => {
    service.findByCriteria({ region: 'DRAA_TAFILALET', city: '', guests: 4 }, { page: 1, size: 12 }).subscribe();

    const request = http.expectOne((req) => req.url === `${config.api.baseUrl}/campsites`);
    expect(request.request.params.get('region')).toBe('DRAA_TAFILALET');
    expect(request.request.params.get('guests')).toBe('4');
    expect(request.request.params.get('page')).toBe('1');
    expect(request.request.params.has('city')).toBeFalse();
    request.flush({ flag: true, code: 200, message: 'Success', data: { content: [] } });
  });

  it('asks for availability with ISO dates', () => {
    service.availability('c-1', { checkIn: '2027-07-01', checkOut: '2027-07-04', guests: 2 }).subscribe();

    const request = http.expectOne((req) => req.url === `${config.api.baseUrl}/campsites/c-1/availability`);
    expect(request.request.params.get('checkIn')).toBe('2027-07-01');
    expect(request.request.params.get('checkOut')).toBe('2027-07-04');
    request.flush({ flag: true, code: 200, message: 'Success', data: [] });
  });
});
