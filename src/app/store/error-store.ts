import { Injectable, signal } from '@angular/core';

/** Field validation messages from the last 400 response, keyed by field name. */
@Injectable({ providedIn: 'root' })
export class ErrorStore {
  readonly fieldsErrorMessages = signal<Map<string, string> | null>(null);

  setFieldsError(fieldsErrorMessages: Map<string, string>) {
    this.fieldsErrorMessages.set(fieldsErrorMessages);
  }

  clearFieldsError() {
    this.fieldsErrorMessages.set(null);
  }

  fieldError(field: string): string | undefined {
    return this.fieldsErrorMessages()?.get(field);
  }
}
