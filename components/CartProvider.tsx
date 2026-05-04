// components/CartProvider.tsx
"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { toast } from "sonner";

export interface CartItem {
  id: string;
  name: string;
  slug: string;
  tier: string;
  price: number;
  period: string;
  quantity: number;
}

interface CartStore {
  items: CartItem[];
  addToCart: (item: Omit<CartItem, "quantity">) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  totalPrice: () => number;
  itemCount: () => number;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],

      addToCart: (newItem) => {
        set((state) => {
          const existing = state.items.find((item) => item.id === newItem.id);
          if (existing) {
            toast.info(`${newItem.name} (${newItem.tier}) already in cart`);
            return state;
          }
          toast.success(`${newItem.tier} ${newItem.name} added!`);
          return {
            items: [...state.items, { ...newItem, quantity: 1 }],
          };
        });
      },

      removeFromCart: (id) =>
        set((state) => ({
          items: state.items.filter((item) => item.id !== id),
        })),

      updateQuantity: (id, quantity) =>
        set((state) => ({
          items: state.items.map((item) =>
            item.id === id ? { ...item, quantity: Math.max(1, quantity) } : item
          ),
        })),

      clearCart: () => set({ items: [] }),

      totalPrice: () =>
        get().items.reduce((sum, item) => sum + item.price * item.quantity, 0),

      itemCount: () =>
        get().items.reduce((count, item) => count + item.quantity, 0),
    }),
    { name: "elg-cart-storage" }
  )
);

export function CartProvider({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

export const useCart = () => useCartStore();