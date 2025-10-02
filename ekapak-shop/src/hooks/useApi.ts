import { useQuery } from '@tanstack/react-query';
import type { UseQueryOptions } from '@tanstack/react-query';
import { api } from '../services/api';
import type { Category, Product, PaginatedResponse } from '../types';

const QUERY_KEYS = {
  categories: ['categories'] as const,
  category: (id: string) => ['categories', id] as const,
  categoryBySlug: (slug: string) => ['categories', 'slug', slug] as const,
  products: (params?: Record<string, unknown>) => ['products', params] as const,
  product: (id: string) => ['products', id] as const,
  productBySlug: (slug: string) => ['products', 'slug', slug] as const,
};

export const useCategories = (
  options?: UseQueryOptions<Category[], Error>
) => {
  return useQuery({
    queryKey: QUERY_KEYS.categories,
    queryFn: api.getCategories,
    staleTime: 5 * 60 * 1000, // 5 minutes
    ...options,
  });
};

export const useCategory = (
  id: string,
  options?: UseQueryOptions<Category, Error>
) => {
  return useQuery({
    queryKey: QUERY_KEYS.category(id),
    queryFn: () => api.getCategory(id),
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
    ...options,
  });
};

export const useCategoryBySlug = (
  slug: string,
  options?: UseQueryOptions<Category, Error>
) => {
  return useQuery({
    queryKey: QUERY_KEYS.categoryBySlug(slug),
    queryFn: () => api.getCategoryBySlug(slug),
    enabled: !!slug,
    staleTime: 5 * 60 * 1000,
    ...options,
  });
};

export const useProducts = (
  params?: {
    page?: number;
    per_page?: number;
    category?: string;
  },
  options?: UseQueryOptions<PaginatedResponse<Product>, Error>
) => {
  return useQuery({
    queryKey: QUERY_KEYS.products(params),
    queryFn: () => api.getProducts(params),
    staleTime: 2 * 60 * 1000, // 2 minutes
    placeholderData: (previousData) => previousData,
    ...options,
  });
};

export const useProduct = (
  id: string,
  options?: UseQueryOptions<Product, Error>
) => {
  return useQuery({
    queryKey: QUERY_KEYS.product(id),
    queryFn: () => api.getProduct(id),
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
    ...options,
  });
};

export const useProductBySlug = (
  slug: string,
  options?: UseQueryOptions<Product, Error>
) => {
  return useQuery({
    queryKey: QUERY_KEYS.productBySlug(slug),
    queryFn: () => api.getProductBySlug(slug),
    enabled: !!slug,
    staleTime: 5 * 60 * 1000,
    ...options,
  });
};