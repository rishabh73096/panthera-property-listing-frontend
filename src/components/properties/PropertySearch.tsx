'use client';

import { useEffect, useRef, useState } from 'react';

interface PropertySearchProps {
  initialValue?: string;
  onChange: (value: string) => void;
  placeholder?: string;
  debounceMs?: number;
}

export default function PropertySearch({
  initialValue = '',
  onChange,
  placeholder = 'Search by property title, city, or locality...',
  debounceMs = 400,
}: PropertySearchProps) {
  const [inputValue, setInputValue] = useState(initialValue);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleInputChange = (nextValue: string) => {
    setInputValue(nextValue);

    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }

    timerRef.current = setTimeout(() => {
      onChange(nextValue);
    }, debounceMs);
  };

  const handleClear = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    setInputValue('');
    onChange('');
  };

  return (
    <div className="relative w-full">
      <label htmlFor="property-search-input" className="sr-only">
        Search properties
      </label>
      <span className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-[#5e7366]">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="h-4 w-4"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z"
          />
        </svg>
      </span>
      <input
        id="property-search-input"
        type="text"
        value={inputValue}
        onChange={(e) => handleInputChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-xl border border-[#d4ddd2] bg-white py-2.5 pr-16 pl-10 text-sm text-[#112119] placeholder-[#6b7f72] transition focus:border-[#14532d] focus:ring-2 focus:ring-[#14532d]/15 focus:outline-none"
      />
      {inputValue && (
        <button
          type="button"
          onClick={handleClear}
          aria-label="Clear search"
          className="absolute inset-y-0 right-3 flex items-center text-xs font-semibold text-[#5e7366] hover:text-[#112119]"
        >
          Clear
        </button>
      )}
    </div>
  );
}
