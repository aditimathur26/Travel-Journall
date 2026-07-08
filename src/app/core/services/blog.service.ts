import { Injectable } from '@angular/core';

import { Blog, BlogCategory } from '../models/blog.model';

/**
 * BlogService.
 *
 * Single source of truth for blog data. `providedIn: 'root'` means Angular
 * creates one shared instance for the whole app.
 */
@Injectable({ providedIn: 'root' })
export class BlogService {
  private readonly blogs: Blog[] = [
    {
      id: 1,
      title: 'Beyond the Map: Unseen Zanskar',
      category: 'Destinations',
      description:
        'Journey into the heart of India\'s last frontier, where the roads end and the ancient culture of the Zanskar people begins.',
      author: 'Vikram Singh',
      date: '2025-11-15',
      readTime: '8 min read',
      image:
        'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1200&q=80',
      popular: true,
    },
    {
      id: 2,
      title: 'The Silent Valleys of Leh: A Photographer\'s Dawn',
      category: 'Destinations',
      description:
        'Before sunrise, the valley belongs to silence, mist, and the faintest blue light — a spiritual experience for the patient photographer.',
      author: 'Priya Mehta',
      date: '2025-10-22',
      readTime: '6 min read',
      image:
        'https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0?auto=format&fit=crop&w=1200&q=80',
      popular: false,
    },
    {
      id: 3,
      title: 'Japan\'s Cherry Blossoms Beyond the Tourist Traps',
      category: 'Destinations',
      description:
        'A local guide leads us to the secret spots that see sakura at their most magnificent during the Hanami season.',
      author: 'Kenji Watanabe',
      date: '2025-10-05',
      readTime: '7 min read',
      image:
        'https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?auto=format&fit=crop&w=1200&q=80',
      popular: true,
    },
    {
      id: 4,
      title: 'Hidden Culinary Gems of Old Delhi',
      category: 'Food & Drink',
      description:
        'Beyond the famous paratha lanes lies a world of forgotten recipes and family kitchens that have fed the city for centuries.',
      author: 'Richa Sharma',
      date: '2025-09-18',
      readTime: '9 min read',
      image:
       "https://images.unsplash.com/photo-1783163685162-213197d55eab?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw0fHx8ZW58MHx8fHx8?auto=format&fit=crop&w=1200&q=80",
      popular: true,
    },
    {
      id: 5,
      title: 'Rethinking Luxury: The Nomadic Glamping Experience',
      category: 'Guides',
      description:
        'Luxury doesn\'t require concrete. How a new wave of eco-camps is redefining the meaning of a five-star stay in the Thar Desert.',
      author: 'Anit Kapoor',
      date: '2025-09-02',
      readTime: '7 min read',
      image:
        'https://images.unsplash.com/photo-1783163685162-213197d55eab?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D?auto=format&fit=crop&w=1200&q=80',
      popular: false,
    },
    {
      id: 6,
      title: 'The Architecture of Faith: South India\'s Temples',
      category: 'Culture & Art',
      description:
        'Tamil Nadu\'s Dravidian gopurams have been carved stone by stone, layer by layer, across a thousand years of devotion.',
      author: 'Meenakshi R',
      date: '2025-08-28',
      readTime: '10 min read',
      image:
        'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80',
      popular: true,
    },
    {
      id: 7,
      title: 'Sustainable Travel Packing for the Himalayas',
      category: 'Guides',
      description:
        'What to carry, what to leave behind, and how to tread gently while hiking through some of the world\'s most fragile ecosystems.',
      author: 'David Chiu',
      date: '2025-08-10',
      readTime: '11 min read',
      image:
        'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80',
      popular: false,
    },
    {
      id: 8,
      title: 'The Art of Moroccan Tea Ceremony',
      category: 'Culture & Art',
      description:
        'A morning in a Marrakech riad learning the centuries-old ritual of pouring mint tea from impossible heights.',
      author: 'Yasmine El Amrani',
      date: '2025-07-25',
      readTime: '5 min read',
      image:
        'https://images.unsplash.com/photo-1539020140153-e479b8c5b24e?auto=format&fit=crop&w=1200&q=80',
      popular: false,
    },
    {
      id: 9,
      title: 'Desert Nights in Wadi Rum',
      category: 'Destinations',
      description:
        'Sleeping under a blanket of stars in a Jordanian desert camp, with Bedouin tea and silence for miles around.',
      author: 'Omar Haddad',
      date: '2025-07-12',
      readTime: '7 min read',
      image:
        'https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=1200&q=80',
      popular: true,
    },
    {
      id: 10,
      title: 'A Beginner\'s Guide to Safari in Kenya',
      category: 'Guides',
      description:
        'What to pack, when to go, and how to spot the Big Five in the Masai Mara without breaking the bank.',
      author: 'Amara Njoroge',
      date: '2025-06-30',
      readTime: '11 min read',
      image:
        'https://images.unsplash.com/photo-1516426122078-fa9331e9c1cf?auto=format&fit=crop&w=1200&q=80',
      popular: true,
    },
    {
      id: 11,
      title: 'Ramen, Ramen, Ramen: A Tokyo Pilgrimage',
      category: 'Food & Drink',
      description:
        'From tonkotsu to tsukemen — a slurp-by-slurp guide to Tokyo\'s most legendary underground ramen counters.',
      author: 'Haruto Sato',
      date: '2025-06-15',
      readTime: '7 min read',
      image:
        'https://images.unsplash.com/photo-1569718212165-5a8be1f53265?auto=format&fit=crop&w=1200&q=80',
      popular: false,
    },
    {
      id: 12,
      title: 'The Coffee Shops of Vienna',
      category: 'Culture & Art',
      description:
        'Where to read, write, and people-watch in Vienna\'s grand coffee houses — a UNESCO-listed way of life.',
      author: 'Anna Wagner',
      date: '2025-05-20',
      readTime: '5 min read',
      image:
        'https://images.unsplash.com/photo-1554118811-1e0d58224f4c?auto=format&fit=crop&w=1200&q=80',
      popular: false,
    },
    {
      id: 13,
      title: 'Kayaking the Norwegian Fjords',
      category: 'Destinations',
      description:
        'Paddling through mirror-still water beneath cliffs that drop a thousand metres into the sea — Norway at its rawest.',
      author: 'Ingrid Larsen',
      date: '2025-04-18',
      readTime: '9 min read',
      image:
        'https://images.unsplash.com/photo-1601999009162-2459b2507695?auto=format&fit=crop&w=1200&q=80',
      popular: false,
    },
    {
      id: 14,
      title: 'Wine Tasting in Tuscany\'s Val d\'Orcia',
      category: 'Food & Drink',
      description:
        'Cypress-lined roads, family-run vineyards, and long lunches under the Tuscan sun — a slow-travel diary.',
      author: 'Giulia Bianchi',
      date: '2025-03-30',
      readTime: '8 min read',
      image:
        'https://images.unsplash.com/photo-1504279577054-acfeccf8fc52?auto=format&fit=crop&w=1200&q=80',
      popular: false,
    },
    {
      id: 15,
      title: 'Backpacking Through Vietnam in 14 Days',
      category: 'Guides',
      description:
        'Hanoi to Ho Chi Minh City by train, bus, and motorbike — pho, beaches, and the kindness of strangers.',
      author: 'Minh Tran',
      date: '2025-02-14',
      readTime: '12 min read',
      image:
        'https://images.unsplash.com/photo-1583417319075-51c9a1cf6c3a?auto=format&fit=crop&w=1200&q=80',
      popular: true,
    },
  ];

  getAll(): Blog[] {
    return [...this.blogs];
  }

  getCategories(): BlogCategory[] {
    return [
      'All Stories',
      'Destinations',
      'Culture & Art',
      'Guides',
      'Food & Drink',
    ];
  }

  getFeatured(): Blog {
    return this.blogs[0];
  }
}
