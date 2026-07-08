import { Component, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

/**
 * NewsletterComponent.
 *
 * A template-driven Angular form for newsletter subscriptions.
 * Demonstrates:
 *  - `ngModel` two-way binding
 *  - Template reference variables (`#f`)
 *  - Built-in validators (required, email)
 *  - Showing validation messages
 *  - Disabling the submit button until the form is valid
 *  - Showing a success message after submitting
 */
@Component({
  selector: 'app-newsletter',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './newsletter.component.html',
  styleUrl: './newsletter.component.scss',
})
export class NewsletterComponent {
  /** Email entered by the user. */
  email = '';

  /** Whether the form was submitted successfully. */
  readonly submitted = signal(false);

  /**
   * Handle form submission.
   * We only call this when the form is valid (the button is disabled
   * otherwise), so we can safely treat the email as confirmed here.
   */
  onSubmit(form: NgForm): void {
    if (form.invalid) {
      return;
    }
    this.submitted.set(true);
    form.resetForm();
  }

  /** Reset the success message so the user can subscribe again. */
  reset(): void {
    this.submitted.set(false);
  }
}
