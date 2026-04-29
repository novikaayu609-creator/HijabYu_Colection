export interface Product {
  id: string;
  name: string;
  price: number;
  category: 'Pashmina' | 'Square Hijab' | 'Instant Hijab' | 'Premium Collection';
  image: string;
  rating: number;
  isNew?: boolean;
}

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Ceruty Babydoll Pashmina',
    price: 25.00,
    category: 'Pashmina',
    image: 'https://i.pinimg.com/1200x/56/8f/13/568f13f5bc3e4f837ec0d84d6c2ff144.jpg',
    rating: 5,
    isNew: true
  },
  {
    id: '2',
    name: 'Paris Voal Square',
    price: 32.00,
    category: 'Square Hijab',
    image: 'https://i.pinimg.com/1200x/c1/a5/15/c1a5152e8696cd2795eceda974eb248e.jpg',
    rating: 4,
    isNew: true
  },
  {
    id: '3',
    name: 'Instant Kaos Rayon',
    price: 20.00,
    category: 'Instant Hijab',
    image: 'https://i.pinimg.com/1200x/b0/d6/c5/b0d6c5746cdd37d3873e81ac6962330a.jpg',
    rating: 5
  },
  {
    id: '4',
    name: 'Premium Silk',
    price: 45.00,
    category: 'Premium Collection',
    image: 'https://i.pinimg.com/736x/18/ec/4e/18ec4e5ef5b73aca5da52a07d710e8c7.jpg',
    rating: 5,
    isNew: true
  },
  {
    id: '5',
    name: 'Pashmina Viscose',
    price: 28.00,
    category: 'Pashmina',
    image: 'https://i.pinimg.com/1200x/ad/77/e5/ad77e5cd47f6f75678d0995153601505.jpg',
    rating: 4
  },
  {
    id: '6',
    name: 'Motif Square',
    price: 18.00,
    category: 'Square Hijab',
    image: 'https://i.pinimg.com/736x/9c/61/7c/9c617cdac31b4044ac98099e9591481c.jpg',
    rating: 4
  }
];

export const TESTIMONIALS = [
  {
    id: 't1',
    name: 'Aisha Rahman',
    comment: 'The material is so soft and comfortable for daily wear. The blue color is exactly as pictured!',
    rating: 5,
    avatar: 'https://i.pravatar.cc/150?u=aisha'
  },
  {
    id: 't2',
    name: 'Zahra Ali',
    comment: 'Luxury experience at an affordable price. Fast delivery and beautiful packaging.',
    rating: 5,
    avatar: 'https://i.pravatar.cc/150?u=zahra'
  },
  {
    id: 't3',
    name: 'Sarah Khan',
    comment: 'Love the premium collection! The embroidery is so subtle and elegant.',
    rating: 4,
    avatar: 'https://i.pravatar.cc/150?u=sarah'
  }
];
