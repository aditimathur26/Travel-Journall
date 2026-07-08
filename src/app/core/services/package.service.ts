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
    {
      id: 4,
      packageName: 'Rajasthan Royal Trail',
      location: 'Jaipur, India',
      duration: '6 Days',
      price: 38000,
      rating: 4.8,
      image:
        'https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=800&q=80',
      description:
        'Forts, palaces, desert safaris, and the vibrant bazaars of the Pink City.',
    },
    {
      id: 5,
      packageName: 'Bali Spirit Retreat',
      location: 'Ubud, Bali',
      duration: '5 Days',
      price: 52000,
      rating: 4.9,
      image:
        'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80',
      description:
        'Rice terraces, temple ceremonies, yoga sessions, and Balinese cooking classes.',
    },
    {
      id: 6,
      packageName: 'Iceland Northern Lights',
      location: 'Reykjavík, Iceland',
      duration: '6 Days',
      price: 165000,
      rating: 5.0,
      image:
        'https://images.unsplash.com/photo-1483347756197-71ef80e95f73?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D?auto=format&fit=crop&w=800&q=80',
      description:
        'Chase the aurora borealis across glacial landscapes and geothermal hot springs.',
    },
    {
      id: 7,
      packageName: 'Japan Cherry Blossom',
      location: 'Kyoto, Japan',
      duration: '9 Days',
      price: 198000,
      rating: 4.9,
      image:
        'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80',
      description:
        'Sakura season, tea houses, Arashiyama bamboo grove, and bullet train rides.',
    },
    {
      id: 8,
      packageName: 'Kenya Safari Express',
      location: 'Masai Mara, Kenya',
      duration: '6 Days',
      price: 248000,
      rating: 4.8,
      image:
        'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=800&q=80',
      description:
        'Game drives at dawn, hot-air balloon over the savanna, and luxury tented camps.',
    },
    {
      id: 9,
      packageName: 'Vietnam Heritage Tour',
      location: 'Hanoi, Vietnam',
      duration: '10 Days',
      price: 74000,
      rating: 4.7,
      image:
        'https://images.unsplash.com/photo-1528127269322-539801943592?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D?auto=format&fit=crop&w=800&q=80',
      description:
        'Ha Long Bay cruise, Hoi An lanterns, ancient temples, and street food trails.',
    },
    {
      id: 10,
      packageName: 'Greek Island Sailing',
      location: 'Santorini, Greece',
      duration: '8 Days',
      price: 182000,
      rating: 4.9,
      image:
        'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=800&q=80',
      description:
        'Sail between Santorini, Mykonos, and Milos with daily swims and breathtaking sunsets.',
    },
  ];

  /** Returns a copy of every travel package. */
  getAll(): Package[] {
    return [...this.packages];
  }
}
