export type UserRole = 'admin' | 'user';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  stock: number;
  category: string;
  image: string;
}

export interface CartLine {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  stock: number;
  image: string;
  subtotal: number;
}

export interface Cart {
  items: CartLine[];
  total: number;
}

export type OrderStatus = 'pending' | 'paid' | 'failed' | 'shipped';
export type PaymentMethod = 'credit_card' | 'pix' | 'boleto';

export interface Order {
  id: string;
  userId: string;
  userName: string;
  items: { productId: string; name: string; price: number; quantity: number }[];
  total: number;
  status: OrderStatus;
  paymentMethod: PaymentMethod;
  paymentId: string;
  shippingAddress: string;
  createdAt: string;
}

export interface AuthResponse {
  accessToken: string;
  user: User;
}
