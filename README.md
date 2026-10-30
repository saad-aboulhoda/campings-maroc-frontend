# Campings Maroc Web

Angular client of Campings Maroc, a booking platform for campsites in Morocco. Campers search campsites by
region, city, stay type, group size and amenity, check which units are free for their dates, book and pay,
and message their host. Hosts create campsites, add units (tent pitches, caravan pitches, bungalows,
glamping tents), publish them and follow their reservations.

The backend is [campings-maroc](https://github.com/saad-aboulhoda/campings-maroc) (Spring Boot microservices
behind an API gateway, Keycloak for identity).

## Stack

- Angular 20, standalone components, signals, lazy-loaded routes
- `HttpClient` with functional interceptors
- [keycloak-js](https://www.keycloak.org/securing-apps/javascript-adapter): authorization code flow with PKCE,
  silent SSO check, automatic token refresh
- Karma and Jasmine for unit tests

## How the app calls the API

The API layer follows the same structure as the social-media frontend:

```
src/app/
  config.ts                     API base URL, Keycloak realm and client
  httpClient/
    auth.interceptor.ts         adds a fresh Keycloak access token to every gateway call
    error.interceptor.ts        401 -> login, 400 -> field errors, no response -> server error page
  services/                     one class per backend resource, one method per endpoint
    campsiteService.ts            e.g. findByCriteria(), findById(), availability(), publish()
    reservationService.ts
    paymentService.ts             pay() sends the Idempotency-Key header
    ...
  handler/                      wraps service calls for pages: unwraps Result<T>, logs and recovers from errors
  store/                        signal stores: user, field errors, toasts
  types/
    requests/<resource>/        request bodies and search criteria (CampsiteCreate, ReservationCreate, ...)
    responses/data/<resource>/  response models (Campsite, Unit, Reservation, ...)
    responses/system/           Result<T> and Page<T>, the envelopes every backend response uses
  pages/                        routed screens
  components/                   shared UI
```

A page never builds URLs or headers itself: it calls a service (or a handler when it only needs the data),
and the interceptors take care of authentication and errors in one place.

```ts
// services/reservationService.ts
create(item: ReservationCreate) {
  return this.http.post<Result<Reservation>>(this.baseUrl, item);
}
```

## Running locally

Start the backend with Docker Compose (see its README). It exposes the gateway on `http://localhost:8080` and
Keycloak on `http://localhost:8180`, with the `campings-web` client already allowed to redirect to
`http://localhost:4200`.

```bash
npm install
npm start
```

Open http://localhost:4200. Sign up from the app, then log in on the Keycloak page.

The development payment provider accepts any payment token except `tok_declined`.

## Tests

```bash
npm test
```

## Docker

```bash
docker build -t campings-maroc-web .
docker run -p 4200:80 campings-maroc-web
```

## License

MIT
