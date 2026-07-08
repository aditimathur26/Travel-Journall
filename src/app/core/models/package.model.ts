/**
 * Package model.
 *
 * Describes a single travel package / trip sold on the website.
 */
export interface Package {
  /** Unique identifier for the package. */
  id: number;
  /** Display name of the package. */
  packageName: string;
  /** Destination / location of the trip. */
  location: string;
  /** Trip length, e.g. "7 Days". */
  duration: string;
  /** Price in INR (Indian Rupees). */
  price: number;
  /** Cover image URL (Unsplash). */
  image: string;
  /** Short description of what the trip includes. */
  description: string;
  /** Average customer rating out of 5. */
  rating: number;
}
