import { Injectable, signal } from '@angular/core';
import { config } from '../config';

export type ToastKind = 'success' | 'error' | 'info';

export interface Toast {
  id: number;
  kind: ToastKind;
  text: string;
}

@Injectable({ providedIn: 'root' })
export class ToastStore {
  private nextId = 1;
  readonly toasts = signal<Toast[]>([]);

  success(text: string) {
    this.push('success', text);
  }

  error(text: string) {
    this.push('error', text);
  }

  info(text: string) {
    this.push('info', text);
  }

  dismiss(id: number) {
    this.toasts.update((toasts) => toasts.filter((toast) => toast.id !== id));
  }

  private push(kind: ToastKind, text: string) {
    const id = this.nextId++;
    this.toasts.update((toasts) => [...toasts, { id, kind, text }]);
    setTimeout(() => this.dismiss(id), config.notification.toastDuration);
  }
}
