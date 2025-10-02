import React, { useState } from 'react';
import { useCategories, useProducts } from '../hooks/useApi';
import { CategoryCard } from '../components/CategoryCard';
import { ProductCard } from '../components/ProductCard';
import { Pagination } from '../components/Pagination';
import { CartButton } from '../components/Cart';
import type { Category } from '../types';

const PRODUCTS_PER_PAGE = 12;

export const CatalogPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string | undefined>();
  const [currentPage, setCurrentPage] = useState(1);

  const {
    data: categories,
    isLoading: categoriesLoading,
    error: categoriesError,
  } = useCategories();

  const {
    data: productsResponse,
    isLoading: productsLoading,
    error: productsError,
  } = useProducts({
    page: currentPage,
    per_page: PRODUCTS_PER_PAGE,
    category: selectedCategory,
  });

  const handleCategorySelect = (category: Category) => {
    setSelectedCategory(category.uuid);
    setCurrentPage(1); // Reset to first page when changing category
  };

  const handleClearCategory = () => {
    setSelectedCategory(undefined);
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    // Scroll to top when changing page
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const products = productsResponse?.data || [];
  const pagination = productsResponse?.meta;

  const selectedCategoryData = categories?.find(cat => cat.uuid === selectedCategory);

  if (categoriesError || productsError) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-500 text-6xl mb-4">⚠️</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Ошибка загрузки</h2>
          <p className="text-gray-600 mb-4">
            {categoriesError?.message || productsError?.message || 'Произошла ошибка при загрузке данных'}
          </p>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700"
          >
            Обновить страницу
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                ЕКАПАК — Каталог товаров
              </h1>
              <p className="text-gray-600 mt-1">
                Найдите всё необходимое для вашего бизнеса
              </p>
            </div>
            <CartButton />
          </div>
        </div>

        {/* Demo Notice */}
        <div className="bg-blue-50 border-l-4 border-blue-400 p-4">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-sm text-blue-700">
                  <strong>Демо-режим:</strong> Используются тестовые данные для демонстрации функционала.
                  В реальном проекте данные загружаются с API aspros.ru
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumbs */}
        <nav className="mb-8">
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <button
              onClick={handleClearCategory}
              className={`hover:text-primary-600 transition-colors ${
                !selectedCategory ? 'text-primary-600 font-medium' : ''
              }`}
            >
              Все категории
            </button>
            {selectedCategoryData && (
              <>
                <span>/</span>
                <span className="text-primary-600 font-medium">
                  {selectedCategoryData.name}
                </span>
              </>
            )}
          </div>
        </nav>

        {/* Main Content */}
        {!selectedCategory ? (
          // Categories Grid
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900">
                Категории товаров
              </h2>
              {categoriesLoading && (
                <div className="text-gray-500">Загрузка...</div>
              )}
            </div>

            {categoriesLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-lg border border-gray-200 p-6 animate-pulse"
                  >
                    <div className="h-4 bg-gray-200 rounded w-3/4 mb-3"></div>
                    <div className="h-3 bg-gray-200 rounded w-full mb-2"></div>
                    <div className="h-3 bg-gray-200 rounded w-2/3"></div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {categories?.map((category) => (
                  <CategoryCard
                    key={category.uuid}
                    category={category}
                    onClick={handleCategorySelect}
                  />
                )) || []}
              </div>
            )}
          </div>
        ) : (
          // Products Grid
          <div>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-semibold text-gray-900">
                  {selectedCategoryData?.name}
                </h2>
                {pagination && (
                  <p className="text-gray-600 text-sm mt-1">
                    Найдено товаров: {pagination.total}
                  </p>
                )}
              </div>
              {productsLoading && (
                <div className="text-gray-500">Загрузка...</div>
              )}
            </div>

            {productsLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {[...Array(8)].map((_, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-lg border border-gray-200 overflow-hidden animate-pulse"
                  >
                    <div className="aspect-video bg-gray-200"></div>
                    <div className="p-4">
                      <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                      <div className="h-3 bg-gray-200 rounded w-full mb-3"></div>
                      <div className="h-6 bg-gray-200 rounded w-1/2 mb-3"></div>
                      <div className="h-8 bg-gray-200 rounded"></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : products.length > 0 ? (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
                  {products.map((product) => (
                    <ProductCard key={product.uuid} product={product} />
                  ))}
                </div>

                {/* Pagination */}
                {pagination && pagination.last_page > 1 && (
                  <Pagination
                    currentPage={pagination.current_page}
                    totalPages={pagination.last_page}
                    onPageChange={handlePageChange}
                    className="mt-8"
                  />
                )}
              </>
            ) : (
              <div className="text-center py-12">
                <div className="text-gray-400 text-6xl mb-4">📦</div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  Товары не найдены
                </h3>
                <p className="text-gray-600">
                  В этой категории пока нет товаров
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};