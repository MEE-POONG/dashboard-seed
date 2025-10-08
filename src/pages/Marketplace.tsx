import React, { useState } from 'react';
import { ProductDisplay } from '@/components/marketplace/ProductDisplay';
import { Product } from '@/components/marketplace/ProductCard';
import { ViewType } from '@/components/marketplace/ProductDisplaySwitcher';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, Filter } from 'lucide-react';

// Mock data for demonstration
const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Wireless Bluetooth Headphones',
    description: 'High-quality wireless headphones with noise cancellation and 30-hour battery life.',
    price: 129.99,
    image_url: '/placeholder.svg',
    category: 'Electronics',
    rating: 4.5,
    review_count: 128,
    seller_name: 'TechStore',
    is_available: true,
  },
  {
    id: '2',
    name: 'Organic Cotton T-Shirt',
    description: 'Comfortable and sustainable organic cotton t-shirt in multiple colors.',
    price: 24.99,
    category: 'Clothing',
    rating: 4.2,
    review_count: 67,
    seller_name: 'EcoFashion',
    is_available: true,
  },
  {
    id: '3',
    name: 'Smart Home Hub',
    description: 'Control all your smart devices from one central hub with voice control.',
    price: 199.99,
    image_url: '/placeholder.svg',
    category: 'Smart Home',
    rating: 4.7,
    review_count: 234,
    seller_name: 'SmartLiving',
    is_available: false,
  },
  {
    id: '4',
    name: 'Artisan Coffee Beans',
    description: 'Premium single-origin coffee beans roasted to perfection.',
    price: 18.99,
    category: 'Food & Beverage',
    rating: 4.8,
    review_count: 89,
    seller_name: 'RoastMaster',
    is_available: true,
  },
];

export default function Marketplace() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [currentView, setCurrentView] = useState<ViewType>('grid');

  const filteredProducts = mockProducts.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = !selectedCategory || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const categories = Array.from(new Set(mockProducts.map(p => p.category)));

  const handleProductClick = (product: Product) => {
    console.log('View product:', product);
    // Navigate to product detail page
  };

  const handleAddToCart = (product: Product) => {
    console.log('Add to cart:', product);
    // Add to cart logic
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-4">Marketplace</h1>
        
        {/* Search and Filter Bar */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          
          <div className="flex gap-2">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-3 py-2 border border-input bg-background rounded-md text-sm"
            >
              <option value="">All Categories</option>
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
            
            <Button variant="outline" size="icon">
              <Filter className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      <ProductDisplay
        products={filteredProducts}
        defaultView={currentView}
        onProductClick={handleProductClick}
        onAddToCart={handleAddToCart}
        showSwitcher={true}
      />
    </div>
  );
}