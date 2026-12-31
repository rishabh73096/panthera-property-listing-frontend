'use client';

import SearchableSelect from '@/components/common/SearchableSelect';
import type { PropertySortOption } from '@/types';

interface PropertySortProps {
  value: PropertySortOption;
  onChange: (value: PropertySortOption) => void;
}

const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest First' },
  { value: 'oldest', label: 'Oldest First' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
];

export default function PropertySort({ value, onChange }: PropertySortProps) {
  return (
    <div className="w-full sm:w-52">
      <SearchableSelect
        id="property-sort-select"
        label="Sort by"
        hideLabel
        options={SORT_OPTIONS}
        value={value}
        onChange={(next) => onChange(next as PropertySortOption)}
        searchPlaceholder="Search sort..."
      />
    </div>
  );
}
