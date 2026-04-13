export interface Flavor {
  id: number;
  name: string;
  description: string;
  category: 'Classic' | 'Moroccan-inspired';
  image: string;
  color: string;
}

export interface Review {
  id: number;
  author: string;
  content: string;
  rating: number;
  avatar: string;
}
