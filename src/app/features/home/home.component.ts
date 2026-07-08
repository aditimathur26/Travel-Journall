import { Component, computed, inject, signal } from '@angular/core';

import { BlogService } from '../../core/services/blog.service';
import { PackageService } from '../../core/services/package.service';
import { Blog, BlogCategory } from '../../core/models/blog.model';
import { Package } from '../../core/models/package.model';

import { HeaderComponent } from '../../shared/components/header/header.component';
import { HeroComponent } from '../../shared/components/hero/hero.component';
import { SidebarComponent } from '../../shared/components/sidebar/sidebar.component';
import { SearchComponent } from '../../shared/components/search/search.component';
import { BlogCardComponent } from '../../shared/components/blog-card/blog-card.component';
import { PackageCardComponent } from '../../shared/components/package-card/package-card.component';
import { NewsletterComponent } from '../../shared/components/newsletter/newsletter.component';
import { FooterCtaComponent } from '../../shared/components/footer-cta/footer-cta.component';
import { FooterComponent } from '../../shared/components/footer/footer.component';

/** Available sort options for the blog list. */
type SortOption = 'latest' | 'popular';

/**
 * HomeComponent.
 *
 * The brain of the home page. It owns the application state (selected
 * category, search query, sort option, and how many blogs to show) and
 * derives the visible blog list from that state using Angular Signals.
 *
 * All filtering, searching, and sorting happens in TypeScript here —
 * the template just reads the computed `visibleBlogs` signal.
 */
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    HeaderComponent,
    HeroComponent,
    SidebarComponent,
    SearchComponent,
    BlogCardComponent,
    PackageCardComponent,
    NewsletterComponent,
    FooterCtaComponent,
    FooterComponent,
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {
  /** Inject the services using the modern `inject()` function. */
  private readonly blogService = inject(BlogService);
  private readonly packageService = inject(PackageService);

  /** Static reference data loaded once from the services. */
  readonly featuredBlog: Blog = this.blogService.getFeatured();
  readonly categories: BlogCategory[] = this.blogService.getCategories();
  readonly allBlogs: Blog[] = this.blogService.getAll();
  readonly packages: Package[] = this.packageService.getAll();

  /* ----------------------------- State signals ---------------------------- */

  /** Currently selected category (default: show everything). */
  readonly activeCategory = signal<BlogCategory>('All Stories');

  /** Current search query (bound to the search box). */
  readonly searchQuery = signal('');

  /** Current sort option (default: latest). */
  readonly sortOption = signal<SortOption>('latest');

  /** How many blog cards are currently visible. */
  readonly visibleCount = signal(6);

  /** Number of extra blogs to reveal each time "Load More" is clicked. */
  private readonly loadStep = 3;

  /* --------------------------- Derived signals ----------------------------- */

  /**
   * The full list of blogs after filtering by category, searching by
   * title, and applying the selected sort order.
   *
   * `computed()` automatically re-runs whenever any of the signals it
   * reads (activeCategory, searchQuery, sortOption) change — so the
   * template always shows up-to-date results.
   */
  readonly filteredBlogs = computed<Blog[]>(() => {
    const category = this.activeCategory();
    const query = this.searchQuery().toLowerCase();
    const sort = this.sortOption();

    let result = this.allBlogs.filter((blog) => {
      const matchesCategory =
        category === 'All Stories' || blog.category === category;
      const matchesQuery = blog.title.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });

    if (sort === 'latest') {
      // Newest first: sort by date descending.
      result = [...result].sort((a, b) => b.date.localeCompare(a.date));
    } else {
      // Popular first: popular=true blogs on top, then by date.
      result = [...result].sort((a, b) => {
        if (a.popular === b.popular) {
          return b.date.localeCompare(a.date);
        }
        return a.popular ? -1 : 1;
      });
    }

    return result;
  });

  /**
   * The slice of `filteredBlogs` that should actually be rendered,
   * based on the current `visibleCount`.
   */
  readonly visibleBlogs = computed<Blog[]>(() =>
    this.filteredBlogs().slice(0, this.visibleCount()),
  );

  /** Whether there are more blogs to load. */
  readonly hasMore = computed(
    () => this.visibleCount() < this.filteredBlogs().length,
  );

  /* ----------------------------- Event handlers --------------------------- */

  /** Set a new active category and reset the visible count. */
  onCategoryChange(category: BlogCategory): void {
    this.activeCategory.set(category);
    this.visibleCount.set(this.loadStep);
  }

  /** Update the search query and reset the visible count. */
  onSearchChange(query: string): void {
    this.searchQuery.set(query);
    this.visibleCount.set(this.loadStep);
  }

  /** Update the sort option and reset the visible count. */
  onSortChange(option: SortOption): void {
    this.sortOption.set(option);
    this.visibleCount.set(this.loadStep);
  }

  /** Reveal more blogs when the "Load More Stories" button is clicked. */
  onLoadMore(): void {
    this.visibleCount.update((count) => count + this.loadStep);
  }
}
