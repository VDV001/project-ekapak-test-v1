import React from 'react';
import type { Product, Offer } from '../types';
import { Button } from './ui/Button';
import { Card, CardContent, CardFooter } from './ui/Card';
import { useCartStore } from '../store/cartStore';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const addItem = useCartStore((state) => state.addItem);

  const defaultOffer = product.offers?.[0];
  const hasOffers = product.offers && product.offers.length > 0;

  const handleAddToCart = (offer: Offer) => {
    addItem(product, offer, 1);
  };

  const formatPrice = (price: number, currency: string) => {
    return new Intl.NumberFormat('ru-RU', {
      style: 'currency',
      currency: currency,
    }).format(price);
  };

  const getImageSrc = () => {
    return product.image || `https://picsum.photos/300/200?random=${product.uuid}`;
  };

  return (
    <Card className="h-full flex flex-col">
      <div className="aspect-video bg-gray-100 overflow-hidden rounded-t-lg">
        <img
          src={getImageSrc()}
          alt={product.name}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-200"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.src = `https://via.placeholder.com/300x200/e5e7eb/6b7280?text=${encodeURIComponent(product.name.slice(0, 20))}`;
          }}
        />
      </div>

      <CardContent className="flex-1 flex flex-col">
        <h3 className="font-semibold text-lg text-gray-900 mb-2 line-clamp-2">
          {product.name}
        </h3>

        {product.description && (
          <p className="text-gray-600 text-sm mb-3 line-clamp-2">
            {product.description}
          </p>
        )}

        {product.sku && (
          <p className="text-xs text-gray-500 mb-2">
            Артикул: {product.sku}
          </p>
        )}

        <div className="mt-auto">
          {hasOffers ? (
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-gray-900">
                  {formatPrice(defaultOffer.price_value, defaultOffer.price_currency)}
                </span>
                <span className="text-sm text-gray-500">
                  за {defaultOffer.base_unit_name_full.toLowerCase()}
                </span>
              </div>

              {defaultOffer.quantity > 0 ? (
                <p className="text-sm text-green-600">
                  В наличии: {defaultOffer.quantity} {defaultOffer.base_unit_international_abbr}
                </p>
              ) : (
                <p className="text-sm text-red-600">Нет в наличии</p>
              )}

              {product.offers.length > 1 && (
                <p className="text-xs text-gray-500">
                  +{product.offers.length - 1} вариант(ов) покупки
                </p>
              )}
            </div>
          ) : (
            <p className="text-gray-500 text-sm">Цена по запросу</p>
          )}
        </div>
      </CardContent>

      <CardFooter>
        {hasOffers && defaultOffer.quantity > 0 ? (
          <Button
            onClick={() => handleAddToCart(defaultOffer)}
            className="w-full"
            size="sm"
          >
            Добавить в корзину
          </Button>
        ) : (
          <Button variant="outline" className="w-full" size="sm" disabled>
            Недоступно
          </Button>
        )}
      </CardFooter>
    </Card>
  );
};