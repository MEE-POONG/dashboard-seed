import React from 'react';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import { Grid3X3, List, LayoutGrid, Images } from 'lucide-react';

export type ViewType = 'grid' | 'list' | 'card' | 'gallery';

interface ProductDisplaySwitcherProps {
  currentView: ViewType;
  onViewChange: (view: ViewType) => void;
  className?: string;
}

const viewOptions = [
  { value: 'grid' as const, icon: Grid3X3, label: 'Grid' },
  { value: 'list' as const, icon: List, label: 'List' },
  { value: 'card' as const, icon: LayoutGrid, label: 'Card' },
  { value: 'gallery' as const, icon: Images, label: 'Gallery' },
];

export const ProductDisplaySwitcher: React.FC<ProductDisplaySwitcherProps> = ({
  currentView,
  onViewChange,
  className
}) => {
  return (
    <ToggleGroup
      type="single"
      value={currentView}
      onValueChange={(value) => value && onViewChange(value as ViewType)}
      className={className}
    >
      {viewOptions.map(({ value, icon: Icon, label }) => (
        <ToggleGroupItem
          key={value}
          value={value}
          aria-label={`Switch to ${label} view`}
          className="data-[state=on]:bg-primary data-[state=on]:text-primary-foreground"
        >
          <Icon className="h-4 w-4" />
          <span className="sr-only">{label}</span>
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
};