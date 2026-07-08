import { Component, input } from '@angular/core';
import { DatePipe } from '@angular/common';

import { Blog } from '../../../core/models/blog.model';

/**
 * BlogCardComponent.
 *
 * A single blog card. It receives one `Blog` as an input and renders
 * the image, category, title, description, author, date, and read time.
 *
 * Keeping the card as its own component means we can reuse it anywhere
 * in the app and keep the home page template clean.
 */
@Component({
  selector: 'app-blog-card',
  standalone: true,
  imports: [DatePipe],
  templateUrl: './blog-card.component.html',
  styleUrl: './blog-card.component.scss',
})
export class BlogCardComponent {
  /** The blog post to render. */
  readonly blog = input.required<Blog>();
}
