export type Theme = 'light' | 'dark';
export type Page = 'Home' | 'Shop' | 'Deals' | 'Contact' | 'Product' | 'Categories';

export interface ApiReview {
  rating: number;
  comment: string;
  date: string;
  reviewerName: string;
  reviewerEmail: string;
}

export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand: string;
  category: string;
  thumbnail: string;
  images: string[];
  reviews?: ApiReview[];
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Testimonial {
  id: number;
  quote: string;
  author: string;
  title: string;
}