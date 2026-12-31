'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

export interface SearchableOption {
  value: string;
  label: string;
  sublabel?: string;
}

interface SearchableSelectProps {
  id: string;
  label: string;
  options: SearchableOption[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  searchPlaceholder?: string;
  required?: boolean;
  error?: string;
  hideLabel?: boolean;
  portalMenu?: boolean;
}

export default function SearchableSelect({
  id,
  label,
  options,
  value,
  onChange,
  placeholder = 'Select an option',
  searchPlaceholder = 'Search...',
  required = false,
  error,
  hideLabel = false,
  portalMenu = false,
}: SearchableSelectProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [menuStyle, setMenuStyle] = useState<{
    top: number;
    left: number;
    width: number;
  } | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      const inContainer = containerRef.current?.contains(target);
      const inMenu = menuRef.current?.contains(target);
      if (!inContainer && !inMenu) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  useEffect(() => {
    if (!open || !portalMenu) return;

    const updatePosition = () => {
      const rect = triggerRef.current?.getBoundingClientRect();
      if (!rect) return;
      const estimatedHeight = 290;
      const spaceBelow = window.innerHeight - rect.bottom;
      const openUpward = spaceBelow < estimatedHeight && rect.top > estimatedHeight;
      setMenuStyle({
        top: openUpward ? Math.max(8, rect.top - estimatedHeight - 6) : rect.bottom + 6,
        left: Math.max(8, Math.min(rect.left, window.innerWidth - Math.max(rect.width, 200) - 8)),
        width: Math.max(rect.width, 200),
      });
    };

    updatePosition();
    window.addEventListener('scroll', updatePosition, true);
    window.addEventListener('resize', updatePosition);
    return () => {
      window.removeEventListener('scroll', updatePosition, true);
      window.removeEventListener('resize', updatePosition);
    };
  }, [open, portalMenu]);

  const selectedOption = useMemo(
    () => options.find((opt) => opt.value === value) ?? null,
    [options, value]
  );

  const filteredOptions = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) {
      return options;
    }

    return options.filter(
      (opt) =>
        opt.label.toLowerCase().includes(normalized) ||
        (opt.sublabel && opt.sublabel.toLowerCase().includes(normalized))
    );
  }, [options, query]);

  const handleSelect = (nextValue: string) => {
    onChange(nextValue);
    setQuery('');
    setOpen(false);
  };

  return (
    <div ref={containerRef} className="relative w-full min-w-0">
      <label
        htmlFor={id}
        className={
          hideLabel
            ? 'sr-only'
            : 'block text-xs font-semibold text-[#3a3935]'
        }
      >
        {label} {required ? '*' : ''}
      </label>

      <button
        ref={triggerRef}
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className={`${hideLabel ? '' : 'mt-1.5 '}flex w-full min-w-0 cursor-pointer items-center justify-between gap-2 rounded-xl border border-[#dedad0] bg-white px-3.5 py-2.5 text-left text-xs text-[#1a1a18] transition hover:border-[#b56b45] focus:border-[#b56b45] focus:ring-2 focus:ring-[#b56b45]/15 focus:outline-none sm:text-sm`}
      >
        <span className="min-w-0 flex-1 truncate">
          {selectedOption ? (
            <>
              <span className="font-medium">{selectedOption.label}</span>
              {selectedOption.sublabel && (
                <span className="text-[#6e6d68]">
                  {' '}
                  — {selectedOption.sublabel}
                </span>
              )}
            </>
          ) : (
            <span className="text-[#8a8882]">{placeholder}</span>
          )}
        </span>

        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className={`h-4 w-4 shrink-0 text-[#6e6d68] transition-transform ${
            open ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      {open &&
        (() => {
          const menuNode = (
            <div
              ref={menuRef}
              style={
                portalMenu && menuStyle
                  ? {
                      position: 'fixed',
                      top: menuStyle.top,
                      left: menuStyle.left,
                      width: menuStyle.width,
                      zIndex: 9998,
                    }
                  : undefined
              }
              className={
                portalMenu
                  ? 'overflow-hidden rounded-xl border border-[#dedad0] bg-white shadow-xl'
                  : 'absolute right-0 left-0 z-30 mt-1.5 overflow-hidden rounded-xl border border-[#dedad0] bg-white shadow-lg'
              }
            >
              {options.length > 5 && (
                <div className="border-b border-[#efece5] bg-[#faf9f6] p-2">
                  <input
                    type="text"
                    autoFocus
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={searchPlaceholder}
                    aria-label={searchPlaceholder}
                    className="w-full rounded-lg border border-[#dedad0] bg-white px-3 py-1.5 text-xs text-[#1a1a18] placeholder-[#8a8882] focus:border-[#b56b45] focus:outline-none"
                  />
                </div>
              )}

              <ul
                role="listbox"
                aria-labelledby={id}
                className="max-h-60 overflow-y-auto py-1"
              >
                {filteredOptions.length === 0 ? (
                  <li className="px-3.5 py-3 text-center text-xs text-[#6e6d68]">
                    No matching options found
                  </li>
                ) : (
                  filteredOptions.map((opt) => {
                    const isSelected = opt.value === value;
                    return (
                      <li key={opt.value} role="option" aria-selected={isSelected}>
                        <button
                          type="button"
                          onClick={() => handleSelect(opt.value)}
                          className={`flex w-full cursor-pointer items-center justify-between gap-2 px-3.5 py-2 text-left text-xs transition ${
                            isSelected
                              ? 'bg-[#faf4f0] font-semibold text-[#8c4c2c]'
                              : 'text-[#2f2e2a] hover:bg-[#faf9f6]'
                          }`}
                        >
                          <div className="min-w-0">
                            <p className="truncate">{opt.label}</p>
                            {opt.sublabel && (
                              <p className="truncate text-[11px] text-[#6e6d68]">
                                {opt.sublabel}
                              </p>
                            )}
                          </div>
                          {isSelected && (
                            <span className="shrink-0 font-bold text-[#b56b45]">
                              &#10003;
                            </span>
                          )}
                        </button>
                      </li>
                    );
                  })
                )}
              </ul>
            </div>
          );

          if (portalMenu && typeof document !== 'undefined') {
            return createPortal(menuNode, document.body);
          }

          return menuNode;
        })()}

      {error && <p className="mt-1 text-xs text-rose-700">{error}</p>}
    </div>
  );
}
