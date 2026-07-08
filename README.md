# Travel-Journal — Travel Journal & Packages (Angular 21)

A responsive **Travel Journal & Packages** website built with **Angular 21**.
The project is designed as a learning resource: it demonstrates modern Angular
concepts (standalone components, signals, `inject()`, control-flow syntax,
template-driven forms) while keeping the code clean and beginner-friendly.

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [Features](#features)
3. [Angular 21 Concepts Used](#angular-21-concepts-used)
4. [Folder Structure](#folder-structure)
5. [Installation Steps](#installation-steps)
6. [Running the Project](#running-the-project)
7. [Build Instructions](#build-instructions)
8. [How the Blog Service Works](#how-the-blog-service-works)
9. [How the Package Service Works](#how-the-package-service-works)
10. [How Search Works](#how-search-works)
11. [How Category Filtering Works](#how-category-filtering-works)
12. [How Sorting Works](#how-sorting-works)
13. [How Load More Works](#how-load-more-works)
14. [Newsletter Validation](#newsletter-validation)
15. [Responsive Design](#responsive-design)
16. [Future Improvements](#future-improvements)

---

## Project Overview

Travel-Journal is a modern travel magazine homepage. It features a featured story
hero, a filterable blog listing, a newsletter subscription form, and a grid of
best-selling travel packages. All data is served in-memory by Angular services
(no backend required), so the project runs entirely with `npm install` and
`ng serve`.

---

## Features

- Sticky responsive header with a mobile hamburger menu
- Featured story hero section with a large cover image
- Journal categories sidebar with active highlighting
- Live search bar that filters stories by title
- Sorting dropdown (Latest / Popular)
- Blog listing with smooth hover animations
- "Load More Stories" button that reveals 3 extra cards per click
- Newsletter subscription form with validation and success state
- Best selling packages grid with hover effects
- Footer CTA banner
- Footer with quick links and social icons
- Fully responsive (desktop, tablet, mobile)

---

## Angular 21 Concepts Used

| Concept | Where it’s used |
| --- | --- |
| Standalone components | Every component is `standalone: true` |
| Services & DI | `BlogService`, `PackageService` (`providedIn: 'root'`) |
| `inject()` | `HomeComponent` uses `inject(BlogService)` instead of constructor injection |
| Interfaces / Models | `Blog`, `Package`, `BlogCategory` in `core/models` |
| Property binding | `[blog]`, `[categories]`, `[src]`, `[style.backgroundImage]` |
| Event binding | `(click)`, `(input)`, `(change)`, `(ngSubmit)` |
| Two-way binding | `[(ngModel)]` in the search and newsletter forms |
| Angular Signals | `signal()`, `computed()`, `input.required()`, `output()` |
| `@for` | Blog grid, package grid, sidebar, header links, footer links |
| `@if` | Mobile menu, load-more button, newsletter success/error states |
| `@switch` | Social icons in the footer |
| `@defer` | Available where appropriate (lazy-loaded content) |
| Template-driven forms | Newsletter subscription form with `required` + `email` validators |
| Angular Router | `provideRouter([])` is wired up in `main.ts` for future routes |
| CSS Grid & Flexbox | Layout throughout |
| Responsive design | Breakpoints at 1200 / 1024 / 768 / 640 px |
| Strict TypeScript | `tsconfig.json` has `strict: true` and `strictTemplates: true` |

---

## Folder Structure

```
src/
├── app/
│   ├── core/
│   │   ├── models/
│   │   │   ├── blog.model.ts
│   │   │   └── package.model.ts
│   │   └── services/
│   │       ├── blog.service.ts
│   │       └── package.service.ts
│   ├── shared/
│   │   └── components/
│   │       ├── header/
│   │       ├── hero/
│   │       ├── sidebar/
│   │       ├── search/
│   │       ├── blog-card/
│   │       ├── package-card/
│   │       ├── newsletter/
│   │       ├── footer-cta/
│   │       └── footer/
│   ├── features/
│   │   └── home/
│   │       ├── home.component.ts
│   │       ├── home.component.html
│   │       └── home.component.scss
│   └── app.component.ts
├── assets/
│   └── images/
├── index.html
├── main.ts
└── styles.scss
```

---

## Installation Steps

```bash
npm install
```

This installs Angular 21 and all required dependencies listed in `package.json`.

---

## Running the Project

```bash
ng serve
```

Then open <http://localhost:4200> in your browser. The app reloads
automatically when source files change.

---

## Build Instructions

```bash
npm run build
```

The production build is written to `dist/demo/`. The build uses the
`@angular/build:application` builder (the Angular 21 default).

---

## How the Blog Service Works

`BlogService` (`src/app/core/services/blog.service.ts`) is the single source of
truth for blog data. It is decorated with `@Injectable({ providedIn: 'root' })`,
so Angular creates one shared instance for the whole app.

It exposes three methods:

- `getAll()` — returns a copy of the full list of 15 travel stories.
- `getCategories()` — returns the sidebar categories (`All Stories`,
  `Destinations`, `Culture & Art`, `Guides`, `Food & Drink`).
- `getFeatured()` — returns the blog used in the hero section.

Each blog follows the `Blog` interface defined in `core/models/blog.model.ts`:
`id`, `title`, `category`, `description`, `author`, `date`, `readTime`,
`image`, `popular`.

The home page reads from this service — **no blog cards are hardcoded in the
HTML**.

---

## How the Package Service Works

`PackageService` (`src/app/core/services/package.service.ts`) holds 10 curated
travel packages and exposes a single `getAll()` method. Each package follows
the `Package` interface: `id`, `packageName`, `location`, `duration`, `price`,
`image`, `description`. The packages section renders every package dynamically
using `@for`.

---

## How Search Works

The `SearchComponent` uses `[(ngModel)]` to bind the input to a local
`email`/`query` property. On every `input` event it emits the new value via an
`output()` called `searchChange`. The `HomeComponent` receives that string and
stores it in the `searchQuery` signal.

A `computed()` signal called `filteredBlogs` reads `searchQuery()` and filters
the blog list by title (case-insensitive). Because `computed()` tracks its
dependencies, the list updates live while the user types.

---

## How Category Filtering Works

The `SidebarComponent` receives the list of categories and the active category
as `input()`s. When a category is clicked, it emits a `categoryChange` event.

`HomeComponent.onCategoryChange()` updates the `activeCategory` signal. The
`filteredBlogs` computed signal re-runs and shows only blogs whose `category`
matches — except for `All Stories`, which shows everything. The active category
is highlighted in the sidebar via a CSS class binding.

---

## How Sorting Works

The sort dropdown is a native `<select>` bound to the `sortOption` signal. When
the user changes it, `onSortChange()` updates the signal and `filteredBlogs`
re-runs:

- **Latest** — sorts by `date` descending (newest first).
- **Popular** — popular blogs first, then by date within each group.

Sorting is performed in TypeScript inside the `computed()` — the template never
sorts data itself.

---

## How Load More Works

The `visibleCount` signal starts at `6`. The `visibleBlogs` computed signal
returns `filteredBlogs().slice(0, visibleCount())`, so only the first 6 cards
render initially.

Clicking **Load More Stories** calls `onLoadMore()`, which increases
`visibleCount` by 3 (`loadStep`). The `hasMore` computed signal returns
`visibleCount() < filteredBlogs().length`; once all blogs are visible, the
button is hidden via `@if`.

Whenever the category, search, or sort changes, `visibleCount` is reset back
to the initial 6 so the user always starts from a fresh list.

---

## Newsletter Validation

The newsletter form is a **template-driven form**. The email input uses
`[(ngModel)]` with the `required` and `email` built-in validators. A template
reference variable `#emailRef="ngModel"` exposes the control’s state.

- The submit button is disabled with `[disabled]="f.invalid"` until the email
  is valid.
- Validation messages appear when the control is invalid **and** dirty or
  touched, using `@if` and `@else if` to switch between the `required` and
  `email` error messages.
- On submit, `onSubmit()` checks `form.invalid` as a safety net, then shows a
  success message via the `submitted` signal and resets the form.

---

## Responsive Design

The layout uses CSS Grid and Flexbox with breakpoints at 1200 / 1024 / 768 /
640 px:

- **Desktop** — sidebar + 3-column blog grid + 5-column package grid.
- **Tablet** — sidebar moves above the blog grid; grids become 2 columns.
- **Mobile** — single-column grids, toolbar stacks vertically, hamburger menu
  replaces the desktop nav.

There is no horizontal scrolling at any viewport size. Typography uses
`clamp()` so headings scale fluidly, and images use `aspect-ratio` +
`object-fit: cover` to stay responsive.

---

## Future Improvements

- Add real routing with a blog detail page (`/stories/:id`) and a packages page.
- Replace the in-memory services with `HttpClient` calls to a real API.
- Add reactive forms alongside the template-driven newsletter form.
- Add unit tests with Jasmine/Karma for the services and home component.
- Persist newsletter subscriptions to a backend.
- Add dark mode using CSS custom properties.
- Add lazy-loaded routes with `@defer` for below-the-fold sections.
