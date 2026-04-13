import { Injectable } from '@angular/core';
import { Flavor, Review } from '../models/data.models';

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private flavors: Flavor[] = [
    {
      id: 1,
      name: 'Dark Chocolate',
      description: 'Rich, smooth Belgian dark chocolate.',
      category: 'Classic',
      image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?q=80&w=1000&auto=format&fit=crop',
      color: '#4E342E'
    },
    {
      id: 2,
      name: 'Wild Strawberry',
      description: 'Sweet and tangy fresh strawberries.',
      category: 'Classic',
      image: 'https://images.unsplash.com/photo-1567206563064-6f60f40a2b57?q=80&w=1000&auto=format&fit=crop',
      color: '#F06292'
    },
    {
      id: 3,
      name: 'Sicilian Pistachio',
      description: 'Roasted premium pistachios from Bronte.',
      category: 'Classic',
      image: 'https://images.unsplash.com/photo-1628115611103-475231619842?q=80&w=1000&auto=format&fit=crop',
      color: '#81C784'
    },
    {
      id: 4,
      name: 'Amlou Delight',
      description: 'A traditional Moroccan spread made of toasted almonds, argan oil, and honey.',
      category: 'Moroccan-inspired',
      image: 'https://images.unsplash.com/photo-1600115041434-2e90f2307525?q=80&w=1000&auto=format&fit=crop',
      color: '#A1887F'
    },
    {
      id: 5,
      name: 'Orange Blossom & Cinnamon',
      description: 'Delicate floral notes with a warm spice finish.',
      category: 'Moroccan-inspired',
      image: 'https://images.unsplash.com/photo-1580915411954-282cb1b0d780?q=80&w=1000&auto=format&fit=crop',
      color: '#FFB74D'
    },
    {
      id: 6,
      name: 'Chebakia Crunch',
      description: 'Honeyed sesame pastry bits in a creamy base.',
      category: 'Moroccan-inspired',
      image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?q=80&w=1000&auto=format&fit=crop',
      color: '#D4AF37'
    }
  ];

  private reviews: Review[] = [
    {
      id: 1,
      author: 'Amine B.',
      content: 'The Amlou flavor is simply out of this world. A true taste of Morocco in an ice cream!',
      rating: 5,
      avatar: 'https://i.pravatar.cc/150?u=amine'
    },
    {
      id: 2,
      author: 'Sarah M.',
      content: 'Best artisanal ice cream in Casablanca. The texture is perfect and not too sweet.',
      rating: 5,
      avatar: 'https://i.pravatar.cc/150?u=sarah'
    },
    {
      id: 3,
      author: 'Yassine L.',
      content: 'I love the minimalist design of the shop and the staff is very friendly.',
      rating: 4,
      avatar: 'https://i.pravatar.cc/150?u=yassine'
    }
  ];

  getFlavors() {
    return this.flavors;
  }

  getReviews() {
    return this.reviews;
  }

  getFlavorOfTheMonth() {
    return this.flavors[3]; // Amlou
  }

  orderNow() {
    alert('Thank you for your interest! In a real application, this would open a checkout process or WhatsApp order link for Dar Ice Cream Casablanca.');
  }

  getDirections() {
    window.open('https://www.google.com/maps/dir/?api=1&destination=5+Rue+Théophile+Gauthier,Casablanca', '_blank');
  }
}
