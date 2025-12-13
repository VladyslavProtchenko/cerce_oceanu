import { create } from 'zustand'
import { Product } from '@/types/types';

interface CatalogueStore {
  category: string;
  search: string;
  filter: 'popular' | 'cheap';
  favorites: Product[];
  setFilter: (filter: 'popular' | 'cheap') => void;
  setSearching: (search: string) => void;
}

export const useCatalogueStore = create<CatalogueStore>((set) => ({
  category: '',
  filter: 'popular',
  search: '',
  favorites: [],
  setFilter: (filter: 'popular' | 'cheap') => set({ filter }),
  setSearching: (search: string) => set({ search }),
}))

