import { Injectable } from '@angular/core';

import { Package } from '../models/package.model';

/**
 * PackageService.
 *
 * Holds the list of best-selling travel packages shown on the home page.
 * Prices are in INR (Indian Rupees). Rating is out of 5.
 */
@Injectable({ providedIn: 'root' })
export class PackageService {
  private readonly packages: Package[] = [
    {
      id: 1,
      packageName: 'Spiritual Ladakh Expedition',
      location: 'Ladakh, India',
      duration: '7 Days',
      price: 45000,
      rating: 4.9,
      image:
        'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=80',
      description:
        'Monasteries, high-altitude lakes, and starlit skies on an unforgettable Himalayan journey.',
    },
    {
      id: 2,
      packageName: 'Kerala Backwater Bliss',
      location: 'Alleppey, India',
      duration: '4 Days',
      price: 28500,
      rating: 4.8,
      image:
        'https://images.unsplash.com/photo-1609766418204-94aae0ecfdfc?auto=format&fit=crop&w=800&q=80',
      description:
        'Houseboat stays on serene backwaters, lush paddy fields, and fresh coconut cuisine.',
    },
    {
      id: 3,
      packageName: 'Ancient Egypt Odyssey',
      location: 'Cairo, Egypt',
      duration: '8 Days',
      price: 125000,
      rating: 4.7,
      image:
        'https://images.unsplash.com/photo-1539768942893-daf53e448371?auto=format&fit=crop&w=800&q=80',
      description:
        'Pyramids, the Sphinx, Nile cruises, and the Valley of the Kings on this epic tour.',
    },
  ];

  /** Returns a copy of every travel package. */
  getAll(): Package[] {
    return [...this.packages];
  }
}
