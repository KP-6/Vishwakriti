import { create } from 'zustand';

interface Address {
  street: string;
  city: string;
  state: string;
  pincode: string;
}

interface Order {
  id: string;
  items: string[];
  date: string;
}

interface User {
  name: string;
  email: string;
  addresses: Address[];
  orders: Order[];
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  login: (user: User) => void;
  logout: () => void;
  addAddress: (address: Address) => void;
  removeAddress: (addressId: string) => void;
  addOrder: (order: Order) => void;
  removeOrder: (orderId: string) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: { name: '', email: '', addresses: [], orders: [] }, // Initialize user with empty arrays
  isAuthenticated: false,
  login: (user) => set({ user, isAuthenticated: true }),
  logout: () => set({ user: { name: '', email: '', addresses: [], orders: [] }, isAuthenticated: false }),

  // Address management functions
  addAddress: (address) => set((state) => ({
    user: state.user ? { 
      ...state.user, 
      addresses: [...state.user.addresses, address] 
    } : state.user,
  })),

  // Order management functions
  addOrder: (order) => set((state) => ({
    user: state.user ? { 
      ...state.user, 
      orders: Array.isArray(state.user.orders) ? [...state.user.orders, order] : [order]
    } : state.user,
  })),
}));
