import type { Category, Product, PaginatedResponse } from '../types';
import { mockCategories, mockProducts, createMockPaginatedResponse } from './mockData';

const API_BASE_URL = 'https://api.aspros.ru/api';
const USE_MOCK_DATA = true; // Переключатель для демонстрации

class ApiError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.status = status;
    this.name = 'ApiError';
  }
}

async function request<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;

  try {
    const response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        ...options?.headers,
      },
      ...options,
    });

    if (!response.ok) {
      throw new ApiError(response.status, `HTTP ${response.status}: ${response.statusText}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    throw new ApiError(0, error instanceof Error ? error.message : 'Network error');
  }
}

// Mock API functions for demo
async function mockDelay<T>(data: T, delay = 500): Promise<T> {
  return new Promise(resolve => setTimeout(() => resolve(data), delay));
}

export const api = {
  // Categories
  getCategories: (): Promise<Category[]> => {
    if (USE_MOCK_DATA) {
      return mockDelay(mockCategories);
    }
    return request<Category[]>('/categories');
  },

  getCategory: (id: string): Promise<Category> => {
    if (USE_MOCK_DATA) {
      const category = mockCategories.find(cat => cat.uuid === id);
      if (!category) {
        throw new ApiError(404, 'Category not found');
      }
      return mockDelay(category);
    }
    return request<Category>(`/categories/${id}`);
  },

  getCategoryBySlug: (slug: string): Promise<Category> => {
    if (USE_MOCK_DATA) {
      const category = mockCategories.find(cat => cat.slug === slug);
      if (!category) {
        throw new ApiError(404, 'Category not found');
      }
      return mockDelay(category);
    }
    return request<Category>(`/categories/${slug}`);
  },

  // Products
  getProducts: (params?: {
    page?: number;
    per_page?: number;
    category?: string;
  }): Promise<PaginatedResponse<Product>> => {
    if (USE_MOCK_DATA) {
      let filteredProducts = mockProducts;

      // Filter by category if specified
      if (params?.category) {
        filteredProducts = mockProducts.filter(product =>
          product.category_uuid === params.category
        );
      }

      const page = params?.page || 1;
      const perPage = params?.per_page || 12;

      return mockDelay(createMockPaginatedResponse(filteredProducts, page, perPage));
    }

    const searchParams = new URLSearchParams();
    if (params?.page) searchParams.set('page', params.page.toString());
    if (params?.per_page) searchParams.set('per_page', params.per_page.toString());
    if (params?.category) searchParams.set('category', params.category);

    const queryString = searchParams.toString();
    const endpoint = `/products${queryString ? `?${queryString}` : ''}`;

    return request<PaginatedResponse<Product>>(endpoint);
  },

  getProduct: (id: string): Promise<Product> => {
    if (USE_MOCK_DATA) {
      const product = mockProducts.find(prod => prod.uuid === id);
      if (!product) {
        throw new ApiError(404, 'Product not found');
      }
      return mockDelay(product);
    }
    return request<Product>(`/products/${id}`);
  },

  getProductBySlug: (slug: string): Promise<Product> => {
    if (USE_MOCK_DATA) {
      const product = mockProducts.find(prod => prod.slug === slug);
      if (!product) {
        throw new ApiError(404, 'Product not found');
      }
      return mockDelay(product);
    }
    return request<Product>(`/products/slug/${slug}`);
  },
};