import { create } from 'zustand';
import { products } from '../data/products';
import { Product } from '../types';

interface SearchState {
  query: string;
  results: Product[];
  setQuery: (query: string) => void;
}

export const useSearchStore = create<SearchState>((set) => ({
  query: '',
  results: [],
  setQuery: (query) => {
    set({
      query,
      results: query
        ? products.filter((product) =>
            [product.name, product.description, product.origin]
              .map((field) => field?.toLowerCase() || '') // Safely handle undefined fields
              .some((field) => field.includes(query.toLowerCase()))
          )
        : [],
    });
  },
}));
