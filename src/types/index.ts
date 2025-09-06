export interface User {
  id: string;
  email: string;
  username: string;
  firstName: string;
  lastName: string;
  phone: string;
  address: string;
  createdAt: string;
}

export interface Product {
  id: string;
  title: string;
  description: string;
  category: string;
  price: number;
  image: string;
  sellerId: string;
  sellerName: string;
  createdAt: string;
  status: 'available' | 'sold';
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface Purchase {
  id: string;
  productId: string;
  product: Product;
  buyerId: string;
  purchaseDate: string;
  totalAmount: number;
}

export const CATEGORIES = [
  'Electronics',
  'Furniture',
  'Clothing',
  'Books',
  'Home & Garden',
  'Sports & Outdoors',
  'Toys & Games',
  'Automotive',
  'Art & Collectibles',
  'Other'
];