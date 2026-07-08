import { Component, input } from '@angular/core';
import { DecimalPipe } from '@angular/common';

import { Package } from '../../../core/models/package.model';

/**
 * PackageCardComponent.
 *
 * Renders a single travel package card following the reference design:
 * cover image with rating + duration badges, then location, package name,
 * INR price, and a Details button.
 */
@Component({
  selector: 'app-package-card',
  standalone: true,
  imports: [DecimalPipe],
  templateUrl: './package-card.component.html',
  styleUrl: './package-card.component.scss',
})
export class PackageCardComponent {
  /** The travel package to render. */
  readonly pkg = input.required<Package>();
}
