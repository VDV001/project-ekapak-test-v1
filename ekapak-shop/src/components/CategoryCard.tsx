import React from 'react';
import type { Category } from '../types';
import { Card, CardContent } from './ui/Card';

interface CategoryCardProps {
  category: Category;
  onClick?: (category: Category) => void;
}

export const CategoryCard: React.FC<CategoryCardProps> = ({ category, onClick }) => {
  const handleClick = () => {
    if (onClick) {
      onClick(category);
    }
  };

  const hasChildren = category.children && category.children.length > 0;

  return (
    <Card
      className="h-full hover:border-primary-300 transition-all duration-200 cursor-pointer"
      onClick={handleClick}
    >
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h3 className="font-semibold text-lg text-gray-900 mb-2">
              {category.name}
            </h3>

            {category.description && (
              <p className="text-gray-600 text-sm mb-3 line-clamp-3">
                {category.description}
              </p>
            )}

            {hasChildren && (
              <div className="mt-4">
                <p className="text-xs text-gray-500 mb-2">
                  Подкатегории:
                </p>
                <div className="flex flex-wrap gap-1">
                  {category.children!.slice(0, 3).map((child) => (
                    <span
                      key={child.uuid}
                      className="inline-block bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded"
                    >
                      {child.name}
                    </span>
                  ))}
                  {category.children!.length > 3 && (
                    <span className="inline-block bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded">
                      +{category.children!.length - 3}
                    </span>
                  )}
                </div>
              </div>
            )}
          </div>

          <div className="ml-4 flex-shrink-0">
            <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
              <svg
                className="w-6 h-6 text-primary-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                />
              </svg>
            </div>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <span className="text-xs text-gray-500">
            Категория
          </span>
          <svg
            className="w-4 h-4 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </div>
      </CardContent>
    </Card>
  );
};