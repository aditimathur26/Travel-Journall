/**
 * Blog model.
 *
 * This interface describes the shape of a single travel journal entry.
 * Using an interface (instead of a class) keeps the data lightweight and
 * gives us strong typing across services and templates.
 */
export interface Blog {
  /** Unique identifier for the blog post. */
  id: number;
  /** Headline / title of the story. */
  title: string;
  /** Category used for sidebar filtering. */
  category: BlogCategory;
  /** Short summary shown on the blog card. */
  description: string;
  /** Person who wrote the story. */
  author: string;
  /** Publication date in ISO format (YYYY-MM-DD). */
  date: string;
  /** Estimated reading time, e.g. "5 min read". */
  readTime: string;
  /** Cover image URL (Unsplash). */
  image: string;
  /** Whether the story is marked as popular (used for sorting). */
  popular: boolean;
}

/**
 * The list of categories shown in the sidebar.
 * Keeping them as a union type prevents typos and gives us autocompletion.
 */
export type BlogCategory =
  | 'All Stories'
  | 'Destinations'
  | 'Culture & Art'
  | 'Guides'
  | 'Food & Drink';
