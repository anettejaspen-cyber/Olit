/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  category: 'phone' | 'accessory' | 'repair';
  image: string;
  tag?: string; // e.g. "Best Seller", "New Arrival", "Exclusive"
  description: string;
  features: string[];
  colors?: string[];
}

export interface RepairService {
  id: string;
  title: string;
  description: string;
  iconName: string; // Used to dynamic render Lucide icons Safely
  basePrice: number;
  estimatedTime: string;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
  avatar: string;
  socialHandle?: string;
  verified: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor?: string;
}

export interface BookingState {
  deviceBrand: string;
  deviceModel: string;
  issueType: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  bookingDate: string;
  bookingTime: string;
  notes: string;
}
