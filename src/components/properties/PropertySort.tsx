'use client';

import type { PropertySortOption } from '@/types';

interface PropertySortProps {
  value: PropertySortOption;
  onChange: (value: PropertySortOption) => void;
}

const SORT_OPTIONS: Array<{ value: PropertySortOption; label: string }> = [
  { value: 'newest', label: 'Newest First' },
  { value: 'oldest', label: 'Oldest First' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
];

export default function PropertySort({ value, onChange }: PropertySortProps) {
  return (
    <div className="flex items-center gap-2">
      <label
        htmlFor="property-sort-select"
        className="text-xs font-semibold whitespace-nowrap text-[#4b5e53]"
      >
        Sort by
      </label>
      <select
        id="property-sort-select"
        value={value}
        onChange={(e) => onChange(e.target.value as PropertySortOption)}
        className="rounded-xl border border-[#d4ddd2] bg-white px-3 py-2 text-sm font-medium text-[#112119] transition focus:border-[#14532d] focus:ring-2 focus:ring-[#14532d]/15 focus:outline-none"
      >
        {SORT_OPTIONS.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}
