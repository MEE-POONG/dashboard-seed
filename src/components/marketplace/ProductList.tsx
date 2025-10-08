import React from 'react';
import { Product } from './ProductCard';
import { ProductListItem } from './ProductListItem';

interface ProductListProps {
  products: Product[];
  onProductClick?: (product: Product) => void;
  onAddToCart?: (product: Product) => void;
}

export const ProductList: React.FC<ProductListProps> = ({
  products,
  onProductClick,
  onAddToCart
}) => {
  return (
    <div className="space-y-4">
      {products.map((product) => (
        <ProductListItem
          key={product.id}
          product={product}
          onClick={onProductClick}
          onAddToCart={onAddToCart}
        />
      ))}
    </div>
  );
};