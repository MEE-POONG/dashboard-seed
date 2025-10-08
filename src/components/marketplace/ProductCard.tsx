import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Star, ShoppingCart, Eye } from 'lucide-react';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image_url?: string;
  category: string;
  rating: number;
  review_count: number;
  seller_name: string;
  is_available: boolean;
}

interface ProductCardProps {
  product: Product;
  onClick?: (product: Product) => void;
  onAddToCart?: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onClick,
  onAddToCart
}) => {
  return (
    <Card className="group cursor-pointer hover:shadow-lg transition-shadow">
      <CardHeader className="p-0">
        <div 
          className="relative aspect-square overflow-hidden rounded-t-lg bg-muted"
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
              <span className="text-muted-foreground">No image</span>
            </div>
          )}
          {!product.is_available && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
              <Badge variant="destructive">Out of Stock</Badge>
            </div>
          )}
        </div>
      </CardHeader>
      <CardContent className="p-4">
        <div className="space-y-2">
          <div className="flex items-start justify-between">
            <CardTitle className="text-lg line-clamp-1">{product.name}</CardTitle>
            <Badge variant="outline" className="ml-2 shrink-0">{product.category}</Badge>
          </div>
          <CardDescription className="line-clamp-2">{product.description}</CardDescription>
          
          <div className="flex items-center gap-1">
            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
            <span className="text-sm font-medium">{product.rating.toFixed(1)}</span>
            <span className="text-sm text-muted-foreground">({product.review_count})</span>
          </div>
          
          <div className="flex items-center justify-between pt-2">
            <div className="space-y-1">
              <p className="text-2xl font-bold">${product.price}</p>
              <p className="text-sm text-muted-foreground">by {product.seller_name}</p>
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
      </CardContent>
    </Card>
  );
};