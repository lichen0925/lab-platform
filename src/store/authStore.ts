import { create } from 'zustand';
import type { Customer } from '../types';

interface AuthState {
  token: string | null;
  customer: Customer | null;
  setSession: (token: string, customer: Customer) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  token: null,
  customer: null,
  setSession: (token, customer) => set({ token, customer }),
  logout: () => set({ token: null, customer: null }),
}));
