import React, { useState, useEffect } from 'react';
import { ProductDisplaySwitcher, ViewType } from './ProductDisplaySwitcher';
import { ProductGrid } from './ProductGrid';
import { ProductList } from './ProductList';
import { ProductGallery } from './ProductGallery';
import { Product } from './ProductCard';

interface ProductDisplayProps {
  products: Product[];
  defaultView?: ViewType;
  onProductClick?: (product: Product) => void;
  onAddToCart?: (product: Product) => void;
  showSwitcher?: boolean;
}

export const ProductDisplay: React.FC<ProductDisplayProps> = ({
  products,
  defaultView = 'grid',
  onProductClick,
  onAddToCart,
  showSwitcher = true
}) => {
  const [currentView, setCurrentView] = useState<ViewType>(defaultView);

  useEffect(() => {
    setCurrentView(defaultView);
  }, [defaultView]);

  const renderProducts = () => {
    const commonProps = {
      products,
      onProductClick,
      onAddToCart
    };

    switch (currentView) {
      case 'list':
        return <ProductList {...commonProps} />;
      case 'card':
        return (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {products.map((product) => (
              <div key={product.id} className="border rounded-lg p-4">
                <ProductGrid products={[product]} {...commonProps} />
              </div>
            ))}
          </div>
        );
      case 'gallery':
        return <ProductGallery {...commonProps} />;
      default:
        return <ProductGrid {...commonProps} />;
    }
  };

  return (
    <div className="space-y-6">
      {showSwitcher && (
        <div className="flex justify-between items-center">
          <div className="text-sm text-muted-foreground">
            {products.length} product{products.length !== 1 ? 's' : ''} found
          </div>
          <ProductDisplaySwitcher
            currentView={currentView}
            onViewChange={setCurrentView}
          />
        </div>
      )}
      
      <div className="min-h-[200px]">
        {products.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No products found</p>
          </div>
        ) : (
          renderProducts()
        )}
      </div>
    </div>
  );
};