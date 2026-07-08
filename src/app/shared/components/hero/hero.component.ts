import { Component, input } from '@angular/core';

import { Blog } from '../../../core/models/blog.model';

/**
 * HeroComponent.
 *
 * Displays the featured travel story as a large banner with the cover
 * image, title, description, author, and a "Read Story" button.
 *
 * The blog is passed in from the parent (home) component using the
 * modern `input()` signal API — Angular 21’s recommended way to
 * declare component inputs.
 */
@Component({
  selector: 'app-hero',
  standalone: true,
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss',
})
export class HeroComponent {
  /** The featured blog to display. Required input from the parent. */
  readonly blog = input.required<Blog>();
}
