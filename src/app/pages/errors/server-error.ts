import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-server-error',
  imports: [RouterLink],
  template: `
    <div class="card narrow center">
      <h1>We cannot reach the server</h1>
      <p class="muted">Check your connection and try again in a moment.</p>
      <a class="btn btn-primary" routerLink="/">Try again</a>
    </div>
  `,
})
export class ServerErrorPage {}
