import { Component, computed, inject, input } from '@angular/core';
import { ErrorStore } from '../../store/error-store';

/** Shows the server-side validation message for one field, like ErrorMessage in the social-media frontend. */
@Component({
  selector: 'app-field-error',
  template: `
    @if (message()) {
      <small class="field-error">{{ message() }}</small>
    }
  `,
})
export class FieldError {
  readonly field = input.required<string>();
  private readonly errorStore = inject(ErrorStore);
  protected readonly message = computed(() => this.errorStore.fieldsErrorMessages()?.get(this.field()));
}
