import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { CreateProduct, Product } from '@/types/types';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://145.239.30.37:3000';

export function useProducts() {
  return useQuery({
    queryKey: ['admin-products'],
    queryFn: async () => {
      const response = await fetch(`${API_URL}/products`, {
        cache: 'no-store',
      });
    
      if (!response.ok) {
        throw new Error(`Failed to fetch products: ${response.status}`);
      }
    
      const data: Product[] = await response.json();
      return data;
    },
    staleTime: 1000 * 60 * 5,
  });
}

export function useDeleteProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: number): Promise<void> => {
      const response = await fetch(`${API_URL}/delete/${id}`, {
        method: 'DELETE',
      });
    
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to delete product');
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-products'] });
    },
  });
}

export function useUpdateProductStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, enabled }: { id: number; enabled: boolean }): Promise<void> => {
      const response = await fetch(`${API_URL}/products/${id}/status`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ enabled }),
      });
    
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to update product status');
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-products'] });
    },
  });
}

export function useCreateProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (productData: CreateProduct): Promise<Product> => {
      const formData = new FormData();
      formData.append('name', productData.name);
      formData.append('category', productData.category);
      formData.append('description', productData.description);
      formData.append('weight', productData.weight.toString());
      formData.append('quantity', productData.quantity.toString());
      formData.append('price', productData.price.toString());
      formData.append('enabled', productData.enabled.toString());
      
      if (productData.label) {
        formData.append('label', productData.label);
      }
      
      if (productData.image) {
        formData.append('image', productData.image);
      }

      const response = await fetch(`${API_URL}/products`, {
        method: 'POST',
        body: formData,
      });
    
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to create product');
      }
    
      const data: Product = await response.json();
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-products'] });
    },
  });
}

export function useUpdateProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, productData }: { id: number; productData: CreateProduct }): Promise<Product> => {
      // Создаем FormData для отправки файла
      const formData = new FormData();
      formData.append('name', productData.name);
      formData.append('category', productData.category);
      formData.append('description', productData.description);
      formData.append('weight', productData.weight.toString());
      formData.append('quantity', productData.quantity.toString());
      formData.append('price', productData.price.toString());
      formData.append('enabled', productData.enabled.toString());
      
      if (productData.label) {
        formData.append('label', productData.label);
      }
      
      if (productData.image) {
        formData.append('image', productData.image);
      }

      const response = await fetch(`${API_URL}/products/${id}`, {
        method: 'PUT',
        body: formData,
        // НЕ указываем Content-Type - браузер сам установит multipart/form-data с boundary
      });
    
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to update product');
      }
    
      const data: Product = await response.json();
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-products'] });
    },
  });
}

