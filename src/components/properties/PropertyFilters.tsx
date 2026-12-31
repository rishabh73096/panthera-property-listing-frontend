'use client';

import { useEffect, useRef, useState } from 'react';
import Button from '@/components/common/Button';
import { FormInput } from '@/components/common/FormInput';
import SearchableSelect from '@/components/common/SearchableSelect';
import type {
  FurnishingType,
  PropertyFilters as PropertyFiltersType,
  PropertyStatus,
  PropertyType,
} from '@/types';

interface PropertyFiltersProps {
  filters: PropertyFiltersType;
  onUpdate: (patch: Partial<PropertyFiltersType>) => void;
  onClearAll: () => void;
  activeCount: number;
  mobileOpen?: boolean;
  hideMobileTrigger?: boolean;
}

const CITY_OPTIONS = [
  { value: '', label: 'All Cities' },
  { value: 'Nagpur', label: 'Nagpur' },
  { value: 'Noida', label: 'Noida' },
  { value: 'Greater Noida', label: 'Greater Noida' },
  { value: 'Delhi', label: 'Delhi' },
  { value: 'Gurugram', label: 'Gurugram' },
  { value: 'Ghaziabad', label: 'Ghaziabad' },
  { value: 'Bengaluru', label: 'Bengaluru' },
];

const BHK_OPTIONS = [1, 2, 3, 4, 5];

const STATUS_OPTIONS = [
  { value: '', label: 'All Statuses' },
  { value: 'Ready', label: 'Ready' },
  { value: 'Under Construction', label: 'Under Construction' },
];

const PROPERTY_TYPE_OPTIONS = [
  { value: '', label: 'All Types' },
  { value: 'Apartment', label: 'Apartment' },
  { value: 'Villa', label: 'Villa' },
  { value: 'Independent House', label: 'Independent House' },
  { value: 'Plot', label: 'Plot' },
];

const FURNISHING_OPTIONS = [
  { value: '', label: 'Any Furnishing' },
  { value: 'Furnished', label: 'Furnished' },
  { value: 'Semi-Furnished', label: 'Semi-Furnished' },
  { value: 'Unfurnished', label: 'Unfurnished' },
];

export default function PropertyFilters({
  filters,
  onUpdate,
  onClearAll,
  activeCount,
  mobileOpen: controlledMobileOpen,
  hideMobileTrigger = false,
}: PropertyFiltersProps) {
  const [internalMobileOpen, setInternalMobileOpen] = useState(false);
  const mobileOpen =
    controlledMobileOpen !== undefined ? controlledMobileOpen : internalMobileOpen;
  const [localityInput, setLocalityInput] = useState(filters.locality ?? '');
  const [minPriceInput, setMinPriceInput] = useState(
    filters.minPrice !== undefined ? String(filters.minPrice) : ''
  );
  const [maxPriceInput, setMaxPriceInput] = useState(
    filters.maxPrice !== undefined ? String(filters.maxPrice) : ''
  );

  const localityTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const priceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (localityTimerRef.current) clearTimeout(localityTimerRef.current);
      if (priceTimerRef.current) clearTimeout(priceTimerRef.current);
    };
  }, []);

  const handleLocalityChange = (nextLocality: string) => {
    setLocalityInput(nextLocality);
    if (localityTimerRef.current) {
      clearTimeout(localityTimerRef.current);
    }
    localityTimerRef.current = setTimeout(() => {
      onUpdate({ locality: nextLocality.trim() || undefined });
    }, 400);
  };

  const handlePriceChange = (nextMin: string, nextMax: string) => {
    setMinPriceInput(nextMin);
    setMaxPriceInput(nextMax);

    if (priceTimerRef.current) {
      clearTimeout(priceTimerRef.current);
    }

    priceTimerRef.current = setTimeout(() => {
      const parsedMin =
        nextMin.trim() !== '' && Number(nextMin) >= 0
          ? Number(nextMin)
          : undefined;
      const parsedMax =
        nextMax.trim() !== '' && Number(nextMax) >= 0
          ? Number(nextMax)
          : undefined;
      onUpdate({ minPrice: parsedMin, maxPrice: parsedMax });
    }, 450);
  };

  const filterBody = (
    <div className="space-y-5">
      <SearchableSelect
        id="filter-city"
        label="City"
        options={CITY_OPTIONS}
        value={filters.city ?? ''}
        onChange={(val) => onUpdate({ city: val || undefined })}
        searchPlaceholder="Search city..."
      />

      <FormInput
        id="filter-locality"
        label="Locality"
        type="text"
        value={localityInput}
        onChange={(e) => handleLocalityChange(e.target.value)}
        placeholder="e.g. Civil Lines, Dharampeth"
      />

      <div>
        <span className="block text-xs font-semibold text-[#3a3935]">
          BHK Configuration
        </span>
        <div className="mt-2 flex flex-wrap gap-2">
          {BHK_OPTIONS.map((bhk) => {
            const isSelected = filters.bhk === bhk;
            return (
              <button
                key={bhk}
                type="button"
                onClick={() => onUpdate({ bhk: isSelected ? undefined : bhk })}
                className={`cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                  isSelected
                    ? 'border-[#b56b45] bg-[#b56b45] text-white'
                    : 'border-[#dedad0] bg-[#faf9f6] text-[#3a3935] hover:border-[#b56b45]'
                }`}
              >
                {bhk} BHK
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        <FormInput
          id="filter-min-price"
          label="Min Price (₹)"
          type="number"
          min={0}
          step={500000}
          value={minPriceInput}
          onChange={(e) => handlePriceChange(e.target.value, maxPriceInput)}
          placeholder="2000000"
        />
        <FormInput
          id="filter-max-price"
          label="Max Price (₹)"
          type="number"
          min={0}
          step={500000}
          value={maxPriceInput}
          onChange={(e) => handlePriceChange(minPriceInput, e.target.value)}
          placeholder="50000000"
        />
      </div>

      <SearchableSelect
        id="filter-status"
        label="Possession Status"
        options={STATUS_OPTIONS}
        value={filters.status ?? ''}
        onChange={(val) =>
          onUpdate({ status: (val as PropertyStatus) || undefined })
        }
        searchPlaceholder="Search status..."
      />

      <SearchableSelect
        id="filter-type"
        label="Property Type"
        options={PROPERTY_TYPE_OPTIONS}
        value={filters.propertyType ?? ''}
        onChange={(val) =>
          onUpdate({ propertyType: (val as PropertyType) || undefined })
        }
        searchPlaceholder="Search type..."
      />

      <SearchableSelect
        id="filter-furnishing"
        label="Furnishing"
        options={FURNISHING_OPTIONS}
        value={filters.furnishing ?? ''}
        onChange={(val) =>
          onUpdate({ furnishing: (val as FurnishingType) || undefined })
        }
        searchPlaceholder="Search furnishing..."
      />

      <label className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-[#e6e2da] bg-[#faf9f6] px-3.5 py-2.5 text-sm font-medium text-[#2f2e2a]">
        <input
          type="checkbox"
          checked={filters.isFeatured === true}
          onChange={(e) =>
            onUpdate({ isFeatured: e.target.checked ? true : undefined })
          }
          className="h-4 w-4 rounded border-[#c7c2b7] accent-[#b56b45]"
        />
        Featured properties only
      </label>

      {activeCount > 0 && (
        <Button
          variant="secondary"
          size="sm"
          fullWidth
          onClick={onClearAll}
        >
          Clear All Filters ({activeCount})
        </Button>
      )}
    </div>
  );

  return (
    <aside aria-label="Property filters">
      <div className="lg:hidden">
        {!hideMobileTrigger && (
          <button
            type="button"
            onClick={() => setInternalMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            className="flex w-full cursor-pointer items-center justify-between rounded-2xl border border-[#e6e2da] bg-white px-4 py-3 text-sm font-semibold text-[#1a1a18]"
          >
            <span>
              Filters {activeCount > 0 ? `(${activeCount} active)` : ''}
            </span>
            <span className="text-xs font-medium text-[#b56b45]">
              {mobileOpen ? 'Hide' : 'Show'}
            </span>
          </button>
        )}

        {mobileOpen && (
          <div
            className={`${hideMobileTrigger ? '' : 'mt-3 '}rounded-2xl border border-[#e6e2da] bg-white p-4 sm:p-5`}
          >
            {filterBody}
          </div>
        )}
      </div>

      <div className="hidden rounded-2xl border border-[#e6e2da] bg-white p-5 lg:block">
        <div className="mb-4 flex items-center justify-between border-b border-[#efece5] pb-3">
          <h3 className="text-sm font-semibold text-[#1a1a18]">
            Filter Properties
          </h3>
          {activeCount > 0 && (
            <span className="rounded-full bg-[#faf4f0] px-2.5 py-0.5 text-xs font-semibold text-[#b56b45]">
              {activeCount}
            </span>
          )}
        </div>
        {filterBody}
      </div>
    </aside>
  );
}
