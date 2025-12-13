
export type Filter = 'chilled' | 'frozen' | 'ready' | 'marinated' | 'snacks';

export type Product = {
  id: number;
  name: string;
  description: string;
  price: number;
  weight: number;
  quantity: number;
  imageUrl: string;
  category: Filter;
  enabled: boolean;
}


export type CreateProduct = {
  name: string;
  category: Filter;
  description: string;
  price: number;
  weight: number;
  quantity: number;
  label: string | null;
  image: File;
  enabled: boolean;
}

export type CreateBanner = {
  name: string;
  image: File;
}

export type Banner = {
  id: number;
  name: string;
  imageUrl: string;
}

export type Modal = {
  id: number;
  name: string;
  description: string;
  enabled: boolean;
}
export type CreateModal = {
  name: string;
  description: string;
  enabled: boolean;
}