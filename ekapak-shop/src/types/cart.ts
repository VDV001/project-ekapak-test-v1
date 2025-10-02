import type { Product, Offer } from './api';

export interface CartItem {
  id: string; // unique identifier for cart item (product uuid + offer uuid)
  product: Product;
  offer: Offer;
  quantity: number;
  addedAt: Date;
}

export interface Cart {
  items: CartItem[];
  totalItems: number;
  totalPrice: number;
  updatedAt: Date;
}

export interface CartState {
  cart: Cart;
  isOpen: boolean;
}

export interface CartActions {
  addItem: (product: Product, offer: Offer, quantity?: number) => void;
  removeItem: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  toggleCart: () => void;
  openCart: () => void;
  closeCart: () => void;
}