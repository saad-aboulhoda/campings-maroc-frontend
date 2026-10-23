import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  template: `
    <div class="card narrow center">
      <h1>Page not found</h1>
      <p class="muted">This trail leads nowhere.</p>
      <a class="btn btn-primary" routerLink="/">Back to campsites</a>
    </div>
  `,
})
export class NotFoundPage {}
