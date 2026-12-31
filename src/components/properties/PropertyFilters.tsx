'use client';

import { useEffect, useRef, useState } from 'react';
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
}

const CITIES = [
  'Noida',
  'Greater Noida',
  'Delhi',
  'Gurugram',
  'Ghaziabad',
  'Bengaluru',
];

const BHK_OPTIONS = [1, 2, 3, 4, 5];
const STATUS_OPTIONS: PropertyStatus[] = ['Ready', 'Under Construction'];
const PROPERTY_TYPES: PropertyType[] = [
  'Apartment',
  'Villa',
  'Independent House',
  'Plot',
];
const FURNISHING_OPTIONS: FurnishingType[] = [
  'Furnished',
  'Semi-Furnished',
  'Unfurnished',
];

export default function PropertyFilters({
  filters,
  onUpdate,
  onClearAll,
  activeCount,
}: PropertyFiltersProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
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
      <div>
        <label
          htmlFor="filter-city"
          className="block text-xs font-semibold text-[#3b5043]"
        >
          City
        </label>
        <select
          id="filter-city"
          value={filters.city ?? ''}
          onChange={(e) => onUpdate({ city: e.target.value || undefined })}
          className="mt-1.5 w-full rounded-xl border border-[#d4ddd2] bg-white px-3 py-2 text-sm text-[#112119] focus:border-[#14532d] focus:outline-none"
        >
          <option value="">All Cities</option>
          {CITIES.map((city) => (
            <option key={city} value={city}>
              {city}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="filter-locality"
          className="block text-xs font-semibold text-[#3b5043]"
        >
          Locality
        </label>
        <input
          id="filter-locality"
          type="text"
          value={localityInput}
          onChange={(e) => handleLocalityChange(e.target.value)}
          placeholder="e.g. Sector 150, Whitefield"
          className="mt-1.5 w-full rounded-xl border border-[#d4ddd2] bg-white px-3 py-2 text-sm text-[#112119] placeholder-[#798c80] focus:border-[#14532d] focus:outline-none"
        />
      </div>

      <div>
        <span className="block text-xs font-semibold text-[#3b5043]">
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
                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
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

      <div className="grid grid-cols-2 gap-2.5">
        <div>
          <label
            htmlFor="filter-min-price"
            className="block text-xs font-semibold text-[#3b5043]"
          >
            Min Price (₹)
          </label>
          <input
            id="filter-min-price"
            type="number"
            min={0}
            step={500000}
            value={minPriceInput}
            onChange={(e) => handlePriceChange(e.target.value, maxPriceInput)}
            placeholder="2000000"
            className="mt-1.5 w-full rounded-xl border border-[#d4ddd2] bg-white px-3 py-2 text-sm text-[#112119] placeholder-[#798c80] focus:border-[#14532d] focus:outline-none"
          />
        </div>
        <div>
          <label
            htmlFor="filter-max-price"
            className="block text-xs font-semibold text-[#3b5043]"
          >
            Max Price (₹)
          </label>
          <input
            id="filter-max-price"
            type="number"
            min={0}
            step={500000}
            value={maxPriceInput}
            onChange={(e) => handlePriceChange(minPriceInput, e.target.value)}
            placeholder="50000000"
            className="mt-1.5 w-full rounded-xl border border-[#d4ddd2] bg-white px-3 py-2 text-sm text-[#112119] placeholder-[#798c80] focus:border-[#14532d] focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="filter-status"
          className="block text-xs font-semibold text-[#3b5043]"
        >
          Possession Status
        </label>
        <select
          id="filter-status"
          value={filters.status ?? ''}
          onChange={(e) =>
            onUpdate({
              status: (e.target.value as PropertyStatus) || undefined,
            })
          }
          className="mt-1.5 w-full rounded-xl border border-[#d4ddd2] bg-white px-3 py-2 text-sm text-[#112119] focus:border-[#14532d] focus:outline-none"
        >
          <option value="">All Statuses</option>
          {STATUS_OPTIONS.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="filter-type"
          className="block text-xs font-semibold text-[#3b5043]"
        >
          Property Type
        </label>
        <select
          id="filter-type"
          value={filters.propertyType ?? ''}
          onChange={(e) =>
            onUpdate({
              propertyType: (e.target.value as PropertyType) || undefined,
            })
          }
          className="mt-1.5 w-full rounded-xl border border-[#d4ddd2] bg-white px-3 py-2 text-sm text-[#112119] focus:border-[#14532d] focus:outline-none"
        >
          <option value="">All Types</option>
          {PROPERTY_TYPES.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="filter-furnishing"
          className="block text-xs font-semibold text-[#3b5043]"
        >
          Furnishing
        </label>
        <select
          id="filter-furnishing"
          value={filters.furnishing ?? ''}
          onChange={(e) =>
            onUpdate({
              furnishing: (e.target.value as FurnishingType) || undefined,
            })
          }
          className="mt-1.5 w-full rounded-xl border border-[#d4ddd2] bg-white px-3 py-2 text-sm text-[#112119] focus:border-[#14532d] focus:outline-none"
        >
          <option value="">Any Furnishing</option>
          {FURNISHING_OPTIONS.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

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
        <button
          type="button"
          onClick={onClearAll}
          className="w-full rounded-xl border border-[#dedad0] bg-white px-4 py-2 text-xs font-semibold text-[#b56b45] transition hover:border-[#b56b45] hover:bg-[#faf4f0]"
        >
          Clear All Filters ({activeCount})
        </button>
      )}
    </div>
  );

  return (
    <aside aria-label="Property filters">
      <div className="lg:hidden">
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          className="flex w-full items-center justify-between rounded-2xl border border-[#e6e2da] bg-white px-4 py-3 text-sm font-semibold text-[#1a1a18]"
        >
          <span>
            Filters {activeCount > 0 ? `(${activeCount} active)` : ''}
          </span>
          <span className="text-xs font-medium text-[#b56b45]">
            {mobileOpen ? 'Hide' : 'Show'}
          </span>
        </button>

        {mobileOpen && (
          <div className="mt-3 rounded-2xl border border-[#e6e2da] bg-white p-5">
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
