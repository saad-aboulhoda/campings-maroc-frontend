import { Component, inject } from '@angular/core';
import { ToastStore } from '../../store/toast-store';

@Component({
  selector: 'app-toasts',
  template: `
    <div class="toasts" aria-live="polite">
      @for (toast of toastStore.toasts(); track toast.id) {
        <div class="toast" [class]="'toast toast-' + toast.kind" (click)="toastStore.dismiss(toast.id)">
          {{ toast.text }}
        </div>
      }
    </div>
  `,
})
export class Toasts {
  protected readonly toastStore = inject(ToastStore);
}
