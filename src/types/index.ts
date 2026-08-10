export interface Product {
  id: string;
  name: string;
  category: string;
  imageUrl: string;
  price: number;
  description: string;
  origin: string;
}

export interface Category {
  id: string;
  name: string;
  imageUrl: string;
  description: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  addresses: Address[];
}

export interface Address {
  id: string;
  street: string;
  city: string;
  state: string;
  pincode: string;
  isDefault: boolean;
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  total: number;
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered';
  createdAt: string;
  shippingAddress: Address;
  expectedDelivery: string;
}