import { create } from 'zustand';

interface WishlistState {
  items: string[];
  addItem: (productId: string) => void;
  removeItem: (productId: string) => void;
  hasItem: (productId: string) => boolean;
}

export const useWishlistStore = create<WishlistState>((set, get) => ({
  items: [],
  addItem: (productId) =>
    set((state) => ({
      items: state.items.includes(productId) ? state.items : [...state.items, productId],
    })),
  removeItem: (productId) =>
    set((state) => ({
      items: state.items.filter((id) => id !== productId),
    })),
  hasItem: (productId) => get().items.includes(productId),
}));