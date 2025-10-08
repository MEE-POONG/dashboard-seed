import React from 'react';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ViewType } from './ProductDisplaySwitcher';

interface ViewTypeSelectorProps {
  value: ViewType;
  onValueChange: (value: ViewType) => void;
  label?: string;
  className?: string;
}

const viewOptions = [
  { value: 'grid' as const, label: 'Grid View' },
  { value: 'list' as const, label: 'List View' },
  { value: 'card' as const, label: 'Card View' },
  { value: 'gallery' as const, label: 'Gallery View' },
];

export const ViewTypeSelector: React.FC<ViewTypeSelectorProps> = ({
  value,
  onValueChange,
  label = "Default Display Type",
  className
}) => {
  return (
    <div className={className}>
      <Label htmlFor="view-type-select">{label}</Label>
      <Select value={value} onValueChange={onValueChange}>
        <SelectTrigger id="view-type-select">
          <SelectValue placeholder="Select display type" />
        </SelectTrigger>
        <SelectContent>
          {viewOptions.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
};