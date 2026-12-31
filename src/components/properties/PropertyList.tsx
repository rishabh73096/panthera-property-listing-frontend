'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import axios from 'axios';
import { getProperties } from '@/services/propertyService';
import type {
  PaginationMeta,
  Property,
  PropertyFilters as PropertyFiltersType,
  PropertySortOption,
} from '@/types';
import PropertyCard from './PropertyCard';
import PropertyFilters from './PropertyFilters';
import PropertySearch from './PropertySearch';
import PropertySort from './PropertySort';

interface PropertyListProps {
  heroSearch?: string;
  initialCity?: string;
  onSearchReset?: () => void;
  onPropertiesLoaded?: (items: Property[]) => void;
}

const DEFAULT_FILTERS: PropertyFiltersType = {
  page: 1,
  limit: 9,
  sort: 'newest',
};

export default function PropertyList({
  heroSearch = '',
  initialCity = '',
  onSearchReset,
  onPropertiesLoaded,
}: PropertyListProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [filters, setFilters] = useState<PropertyFiltersType>(() => ({
    ...DEFAULT_FILTERS,
    search: heroSearch.trim() || undefined,
    city: initialCity.trim() || undefined,
  }));
  const [resetVersion, setResetVersion] = useState(0);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [properties, setProperties] = useState<Property[]>([]);
  const [pagination, setPagination] = useState<PaginationMeta | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const requestSeqRef = useRef(0);

  const effectiveFilters = useMemo<PropertyFiltersType>(() => filters, [filters]);

  const runFetch = useCallback((queryFilters: PropertyFiltersType) => {
    const seq = ++requestSeqRef.current;

    void getProperties(queryFilters)
      .then((res) => {
        if (seq !== requestSeqRef.current) return;
        setProperties(res.data);
        setPagination(res.pagination);
        setErrorMessage(null);
        onPropertiesLoaded?.(res.data);
      })
      .catch((error: unknown) => {
        if (seq !== requestSeqRef.current) return;
        let message =
          'Unable to load property listings right now. Please ensure the backend server is running.';
        if (axios.isAxiosError<{ message?: string }>(error)) {
          message = error.response?.data?.message || message;
        }
        setErrorMessage(message);
        setProperties([]);
        setPagination(null);
      })
      .finally(() => {
        if (seq === requestSeqRef.current) {
          setLoading(false);
        }
      });
  }, [onPropertiesLoaded]);

  useEffect(() => {
    runFetch(effectiveFilters);
  }, [effectiveFilters, runFetch]);

  const handleUpdateFilters = useCallback(
    (patch: Partial<PropertyFiltersType>) => {
      setLoading(true);
      setErrorMessage(null);
      setFilters((prev) => ({
        ...prev,
        ...patch,
        page: patch.page ?? 1,
      }));
    },
    []
  );

  const handleSearchChange = useCallback(
    (searchValue: string) => {
      const normalized = searchValue.trim() || undefined;
      if (!normalized && heroSearch.trim()) {
        router.replace(pathname, { scroll: false });
      }
      setLoading(true);
      setErrorMessage(null);
      setFilters((prev) => ({
        ...prev,
        search: normalized,
        page: 1,
      }));
    },
    [heroSearch, pathname, router]
  );

  const handleSortChange = useCallback((sort: PropertySortOption) => {
    setLoading(true);
    setErrorMessage(null);
    setFilters((prev) => ({ ...prev, sort, page: 1 }));
  }, []);

  const handlePageChange = useCallback((nextPage: number) => {
    setLoading(true);
    setErrorMessage(null);
    setFilters((prev) => ({ ...prev, page: nextPage }));
    const section = document.getElementById('properties');
    section?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const handleClearAll = useCallback(() => {
    setLoading(true);
    setErrorMessage(null);
    onSearchReset?.();
    if (heroSearch.trim() || initialCity.trim()) {
      router.replace(pathname, { scroll: false });
    }
    setFilters(DEFAULT_FILTERS);
    setResetVersion((v) => v + 1);
  }, [heroSearch, initialCity, onSearchReset, pathname, router]);

  const handleRetry = useCallback(() => {
    setLoading(true);
    setErrorMessage(null);
    runFetch(effectiveFilters);
  }, [effectiveFilters, runFetch]);

  const activeFilterCount = useMemo(() => {
    const keys: Array<keyof PropertyFiltersType> = [
      'search',
      'city',
      'locality',
      'bhk',
      'minPrice',
      'maxPrice',
      'status',
      'propertyType',
      'furnishing',
      'isFeatured',
    ];
    return keys.filter((key) => effectiveFilters[key] !== undefined).length;
  }, [effectiveFilters]);

  return (
    <div className="grid gap-6 lg:grid-cols-[280px_1fr] lg:gap-8">
      <div className="hidden lg:block">
        <PropertyFilters
          key={`filters-desktop-${resetVersion}`}
          filters={effectiveFilters}
          onUpdate={handleUpdateFilters}
          onClearAll={handleClearAll}
          activeCount={activeFilterCount}
        />
      </div>

      <div className="min-w-0 space-y-4 sm:space-y-6">
        <div className="rounded-2xl border border-[#e6e2da] bg-white p-3 sm:p-4">
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
            <div className="flex-1">
              <PropertySearch
                key={`search-${resetVersion}`}
                initialValue={effectiveFilters.search ?? ''}
                onChange={handleSearchChange}
              />
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:flex sm:items-center">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen((prev) => !prev)}
                aria-expanded={mobileFiltersOpen}
                className="flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl border border-[#dedad0] bg-[#faf9f6] px-3.5 py-2.5 text-xs font-semibold text-[#1a1a18] transition hover:border-[#b56b45] lg:hidden"
              >
                <span className="flex items-center gap-1.5">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="h-3.5 w-3.5 text-[#b56b45]"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 4h18l-7 8v6l-4 2v-8L3 4z"
                    />
                  </svg>
                  Filters
                </span>
                {activeFilterCount > 0 ? (
                  <span className="rounded-full bg-[#b56b45] px-1.5 py-0.5 text-[10px] font-bold text-white">
                    {activeFilterCount}
                  </span>
                ) : (
                  <span className="text-[11px] font-medium text-[#6e6d68]">
                    {mobileFiltersOpen ? 'Hide' : 'Open'}
                  </span>
                )}
              </button>

              <PropertySort
                value={effectiveFilters.sort ?? 'newest'}
                onChange={handleSortChange}
              />
            </div>
          </div>
        </div>

        <div className="lg:hidden">
          <PropertyFilters
            key={`filters-mobile-${resetVersion}`}
            filters={effectiveFilters}
            onUpdate={handleUpdateFilters}
            onClearAll={handleClearAll}
            activeCount={activeFilterCount}
            mobileOpen={mobileFiltersOpen}
            hideMobileTrigger
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-[#43584c]">
          <p>
            {loading
              ? 'Loading properties...'
              : pagination
                ? `Showing ${properties.length} of ${pagination.totalRecords} matching ${
                    pagination.totalRecords === 1 ? 'property' : 'properties'
                  }`
                : 'Property listings'}
          </p>
          {activeFilterCount > 0 && !loading && (
            <button
              type="button"
              onClick={handleClearAll}
              className="text-xs font-semibold text-[#b56b45] underline underline-offset-4 hover:text-[#9f5b38]"
            >
              Reset all filters
            </button>
          )}
        </div>

        {loading && (
          <div
            aria-label="Loading properties"
            className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3"
          >
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="overflow-hidden rounded-2xl border border-[#dce3db] bg-white"
              >
                <div className="aspect-[16/10] w-full animate-pulse bg-[#e6ece5]" />
                <div className="space-y-3 p-5">
                  <div className="h-6 w-1/2 animate-pulse rounded bg-[#e6ece5]" />
                  <div className="h-4 w-3/4 animate-pulse rounded bg-[#eef2ed]" />
                  <div className="h-4 w-2/3 animate-pulse rounded bg-[#eef2ed]" />
                  <div className="h-10 w-full animate-pulse rounded-xl bg-[#eef2ed]" />
                </div>
              </div>
            ))}
          </div>
        )}

        {!loading && errorMessage && (
          <div
            role="alert"
            className="rounded-2xl border border-rose-200 bg-rose-50 p-6 text-center"
          >
            <h3 className="text-base font-semibold text-rose-900">
              Could not load properties
            </h3>
            <p className="mt-1.5 text-sm text-rose-800">{errorMessage}</p>
            <button
              type="button"
              onClick={handleRetry}
              className="mt-4 rounded-xl bg-rose-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-rose-800"
            >
              Try Again
            </button>
          </div>
        )}

        {!loading && !errorMessage && properties.length === 0 && (
          <div className="rounded-2xl border border-[#dce3db] bg-white p-10 text-center">
            <h3 className="text-base font-semibold text-[#13251c]">
              No matching properties found
            </h3>
            <p className="mt-2 text-sm text-[#556b5e]">
              Try adjusting your search query, price range, or selected filters
              to see more listings.
            </p>
            {activeFilterCount > 0 && (
              <button
                type="button"
                onClick={handleClearAll}
                className="mt-4 rounded-xl bg-[#b56b45] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#9f5b38]"
              >
                Clear All Filters
              </button>
            )}
          </div>
        )}

        {!loading && !errorMessage && properties.length > 0 && (
          <>
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {properties.map((property) => (
                <PropertyCard key={property._id} property={property} />
              ))}
            </div>

            {pagination && pagination.totalPages > 1 && (
              <nav
                aria-label="Property pagination"
                className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#dce3db] bg-white px-5 py-3.5"
              >
                <p className="text-xs font-medium text-[#556b5e]">
                  Page {pagination.currentPage} of {pagination.totalPages}
                </p>

                <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                  <button
                    type="button"
                    disabled={pagination.currentPage <= 1}
                    onClick={() =>
                      handlePageChange(pagination.currentPage - 1)
                    }
                    className="rounded-lg border border-[#d4ddd2] bg-[#f8faf7] px-3 py-1.5 text-xs font-semibold text-[#1b3a2b] transition hover:border-[#14532d] disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    Previous
                  </button>

                  {Array.from({ length: pagination.totalPages }).map(
                    (_, index) => {
                      const pageNum = index + 1;
                      const isCurrent = pageNum === pagination.currentPage;
                      return (
                        <button
                          key={pageNum}
                          type="button"
                          onClick={() => handlePageChange(pageNum)}
                          aria-current={isCurrent ? 'page' : undefined}
                          className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                            isCurrent
                              ? 'border-[#b56b45] bg-[#b56b45] text-white'
                              : 'border-[#dedad0] bg-white text-[#3a3935] hover:border-[#b56b45]'
                          }`}
                        >
                          {pageNum}
                        </button>
                      );
                    }
                  )}

                  <button
                    type="button"
                    disabled={pagination.currentPage >= pagination.totalPages}
                    onClick={() =>
                      handlePageChange(pagination.currentPage + 1)
                    }
                    className="rounded-lg border border-[#d4ddd2] bg-[#f8faf7] px-3 py-1.5 text-xs font-semibold text-[#1b3a2b] transition hover:border-[#14532d] disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    Next
                  </button>
                </div>
              </nav>
            )}
          </>
        )}
      </div>
    </div>
  );
}
