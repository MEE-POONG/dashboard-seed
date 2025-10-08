import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ViewTypeSelector } from '@/components/marketplace/ViewTypeSelector';
import { ProductDisplay } from '@/components/marketplace/ProductDisplay';
import { ViewType } from '@/components/marketplace/ProductDisplaySwitcher';
import { Product } from '@/components/marketplace/ProductCard';
import { Save } from 'lucide-react';

interface ProductDisplaySettingsProps {
  product: Product;
  onSave?: (productId: string, defaultView: ViewType) => void;
}

export const ProductDisplaySettings: React.FC<ProductDisplaySettingsProps> = ({
  product,
  onSave
}) => {
  const [selectedView, setSelectedView] = useState<ViewType>('grid');

  const handleSave = () => {
    onSave?.(product.id, selectedView);
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Display Settings</CardTitle>
          <CardDescription>
            Choose how your product will be displayed by default in the marketplace
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <ViewTypeSelector
            value={selectedView}
            onValueChange={setSelectedView}
            label="Default Display Type"
          />
          
          <Button onClick={handleSave} className="w-full">
            <Save className="h-4 w-4 mr-2" />
            Save Display Settings
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Preview</CardTitle>
          <CardDescription>
            See how your product will look in the selected display type
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ProductDisplay
            products={[product]}
            defaultView={selectedView}
            showSwitcher={false}
          />
        </CardContent>
      </Card>
    </div>
  );
};