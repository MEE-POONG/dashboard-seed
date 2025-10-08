import React from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Star, ShoppingCart, Eye } from 'lucide-react';
import { Product } from './ProductCard';

interface ProductGalleryProps {
  products: Product[];
  onProductClick?: (product: Product) => void;
  onAddToCart?: (product: Product) => void;
}

export const ProductGallery: React.FC<ProductGalleryProps> = ({
  products,
  onProductClick,
  onAddToCart
}) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
      {products.map((product) => (
        <div
          key={product.id}
          className="group cursor-pointer"
          onClick={() => onProductClick?.(product)}
        >
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-muted mb-4">
            {product.image_url ? (
              <img 
                src={product.image_url} 
                alt={product.name}
                className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
              />
            ) : (
              <div className="flex items-center justify-center w-full h-full">
                <span className="text-muted-foreground">No image</span>
              </div>
            )}
            {!product.is_available && (
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                <Badge variant="destructive">Out of Stock</Badge>
              </div>
            )}
            
            {/* Overlay with actions */}
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300">
              <div className="absolute bottom-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={(e) => {
                    e.stopPropagation();
                    onProductClick?.(product);
                  }}
                >
                  <Eye className="h-4 w-4" />
                </Button>
                <Button
                  size="sm"
                  disabled={!product.is_available}
                  onClick={(e) => {
                    e.stopPropagation();
                    onAddToCart?.(product);
                  }}
                >
                  <ShoppingCart className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
          
          <div className="space-y-2">
            <div className="flex items-start justify-between">
              <h3 className="font-semibold text-xl line-clamp-1">{product.name}</h3>
              <Badge variant="outline" className="ml-2 shrink-0">{product.category}</Badge>
            </div>
            
            <p className="text-muted-foreground line-clamp-2">{product.description}</p>
            
            <div className="flex items-center gap-1">
              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
              <span className="text-sm font-medium">{product.rating.toFixed(1)}</span>
              <span className="text-sm text-muted-foreground">({product.review_count})</span>
            </div>
            
            <div className="flex items-center justify-between pt-2">
              <div>
                <p className="text-2xl font-bold">${product.price}</p>
                <p className="text-sm text-muted-foreground">by {product.seller_name}</p>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};