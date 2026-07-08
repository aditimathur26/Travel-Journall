import { Component, input, output } from '@angular/core';

import { BlogCategory } from '../../../core/models/blog.model';

/**
 * SidebarComponent.
 *
 * Shows the list of journal categories. When the user clicks a category
 * we emit an event to the parent, which uses it to filter the blog list.
 *
 * This component is "dumb" / presentational: it only knows about the
 * inputs it receives and the outputs it emits. All filtering logic
 * lives in the parent, which keeps this component easy to reuse.
 */
@Component({
  selector: 'app-sidebar',
  standalone: true,
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss',
})
export class SidebarComponent {
  /** Full list of categories to display. */
  readonly categories = input.required<BlogCategory[]>();

  /** The currently selected category (highlighted in the UI). */
  readonly activeCategory = input.required<BlogCategory>();

  /** Fired when the user picks a category. */
  readonly categoryChange = output<BlogCategory>();

  /** Called from the template when a category is clicked. */
  select(category: BlogCategory): void {
    this.categoryChange.emit(category);
  }
}
