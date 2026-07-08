import { Component, output } from '@angular/core';
import { FormsModule } from '@angular/forms';

/**
 * SearchComponent.
 *
 * A small search box that emits the current query every time the user
 * types. The parent (home) component uses that query to filter the
 * blog list by title.
 *
 * We use two-way binding (`[(ngModel)]`) on the input — a core Angular
 * Forms concept — and emit the new value on every `input` event so the
 * results update live while typing.
 */
@Component({
  selector: 'app-search',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './search.component.html',
  styleUrl: './search.component.scss',
})
export class SearchComponent {
  /** Current value of the search input. */
  query = '';

  /** Emits the search string whenever it changes. */
  readonly searchChange = output<string>();

  /** Called on every keystroke; forwards the new value to the parent. */
  onSearch(): void {
    this.searchChange.emit(this.query.trim());
  }
}
