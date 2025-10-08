import React from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Star, ShoppingCart, Eye } from 'lucide-react';
import { Product } from './ProductCard';

interface ProductListItemProps {
  product: Product;
  onClick?: (product: Product) => void;
  onAddToCart?: (product: Product) => void;
}

export const ProductListItem: React.FC<ProductListItemProps> = ({
  product,
  onClick,
  onAddToCart
}) => {
  return (
    <div className="group flex gap-4 p-4 border rounded-lg hover:shadow-md transition-shadow cursor-pointer">
      <div 
        className="relative w-24 h-24 bg-muted rounded-lg overflow-hidden shrink-0"
        onClick={() => onClick?.(product)}
      >
        {product.image_url ? (
          <img 
            src={product.image_url} 
            alt={product.name}
            className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="flex items-center justify-center w-full h-full">
            <span className="text-xs text-muted-foreground">No image</span>
          </div>
        )}
        {!product.is_available && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <Badge variant="destructive" className="text-xs">Out of Stock</Badge>
          </div>
        )}
      </div>
      
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between mb-2">
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-lg truncate">{product.name}</h3>
            <p className="text-sm text-muted-foreground mb-1">by {product.seller_name}</p>
            <Badge variant="outline" className="text-xs">{product.category}</Badge>
          </div>
          <div className="text-right ml-4">
            <p className="text-2xl font-bold">${product.price}</p>
          </div>
        </div>
        
        <p className="text-sm text-muted-foreground line-clamp-2 mb-2">{product.description}</p>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
            <span className="text-sm font-medium">{product.rating.toFixed(1)}</span>
            <span className="text-sm text-muted-foreground">({product.review_count})</span>
          </div>
          
          <div className="flex gap-2">
            <Button
              size="sm"
              variant="outline"
              onClick={(e) => {
                e.stopPropagation();
                onClick?.(product);
              }}
            >
              <Eye className="h-4 w-4 mr-1" />
              View
            </Button>
            <Button
              size="sm"
              disabled={!product.is_available}
              onClick={(e) => {
                e.stopPropagation();
                onAddToCart?.(product);
              }}
            >
              <ShoppingCart className="h-4 w-4 mr-1" />
              Add to Cart
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};