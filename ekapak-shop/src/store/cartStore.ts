import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Cart, CartItem, CartState, CartActions, Product, Offer } from '../types';

const CART_STORAGE_KEY = 'ekapak-cart';

const createCartItem = (product: Product, offer: Offer, quantity: number = 1): CartItem => ({
  id: `${product.uuid}-${offer.uuid}`,
  product,
  offer,
  quantity,
  addedAt: new Date(),
});

const calculateTotals = (items: CartItem[]): Pick<Cart, 'totalItems' | 'totalPrice'> => {
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce((sum, item) => sum + (item.offer.price_value * item.quantity), 0);

  return { totalItems, totalPrice };
};

const createInitialCart = (): Cart => ({
  items: [],
  totalItems: 0,
  totalPrice: 0,
  updatedAt: new Date(),
});

export const useCartStore = create<CartState & CartActions>()(
  persist(
    (set, get) => ({
      cart: createInitialCart(),
      isOpen: false,

      addItem: (product: Product, offer: Offer, quantity: number = 1) => {
        set((state) => {
                  const existingItemIndex = state.cart.items.findIndex(
            (item) => item.id === `${product.uuid}-${offer.uuid}`
          );

          let newItems: CartItem[];

          if (existingItemIndex >= 0) {
            // Update existing item
            newItems = state.cart.items.map((item, index) =>
              index === existingItemIndex
                ? { ...item, quantity: item.quantity + quantity }
                : item
            );
          } else {
            // Add new item
            newItems = [...state.cart.items, createCartItem(product, offer, quantity)];
          }

          const totals = calculateTotals(newItems);

          return {
            cart: {
              items: newItems,
              ...totals,
              updatedAt: new Date(),
            },
          };
        });
      },

      removeItem: (itemId: string) => {
        set((state) => {
          const newItems = state.cart.items.filter((item) => item.id !== itemId);
          const totals = calculateTotals(newItems);

          return {
            cart: {
              items: newItems,
              ...totals,
              updatedAt: new Date(),
            },
          };
        });
      },

      updateQuantity: (itemId: string, quantity: number) => {
        if (quantity <= 0) {
          get().removeItem(itemId);
          return;
        }

        set((state) => {
          const newItems = state.cart.items.map((item) =>
            item.id === itemId ? { ...item, quantity } : item
          );
          const totals = calculateTotals(newItems);

          return {
            cart: {
              items: newItems,
              ...totals,
              updatedAt: new Date(),
            },
          };
        });
      },

      clearCart: () => {
        set({ cart: createInitialCart() });
      },

      toggleCart: () => {
        set((state) => ({ isOpen: !state.isOpen }));
      },

      openCart: () => {
        set({ isOpen: true });
      },

      closeCart: () => {
        set({ isOpen: false });
      },
    }),
    {
      name: CART_STORAGE_KEY,
      partialize: (state) => ({ cart: state.cart }), // Only persist cart data, not UI state
    }
  )
);