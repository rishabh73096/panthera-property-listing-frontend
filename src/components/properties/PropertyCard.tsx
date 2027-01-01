'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { Property } from '@/types';
import { formatArea, formatINR } from '@/utils/formatters';

interface PropertyCardProps {
  property: Property;
}

export default function PropertyCard({ property }: PropertyCardProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const hasValidImage = Boolean(property.image?.trim()) && !imageFailed;

  const badgeText = property.isFeatured ? 'Featured' : property.status;

  return (
    <article className="group flex flex-col">
      <Link
        href={`/properties/${property._id}`}
        className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#eaeae6]"
      >
        {hasValidImage ? (
          <Image
            src={property.image}
            alt={property.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            onError={() => setImageFailed(true)}
            className="object-cover transition duration-500 group-hover:scale-[1.04]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[#e8ebe6] text-[#556b5e]">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className="h-8 w-8"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 10.5L12 3l9 7.5V20a1 1 0 01-1 1h-5.5v-6h-5v6H4a1 1 0 01-1-1v-9.5z"
              />
            </svg>
            <span className="text-xs font-medium">Image unavailable</span>
          </div>
        )}

        <div className="absolute top-3 right-3 flex items-center gap-1.5">
          <span className="rounded-full bg-[#242422]/75 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-xs">
            {badgeText}
          </span>
        </div>
      </Link>

      <div className="flex flex-1 flex-col pt-3.5">
        <Link
          href={`/properties/${property._id}`}
          className="line-clamp-1 text-base font-medium tracking-tight text-[#1a1a18] transition group-hover:text-[#b56b45]"
        >
          {property.title}
        </Link>

        <p className="mt-1 flex items-center gap-1.5 text-xs text-[#6e6d68]">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            className="h-3.5 w-3.5 shrink-0 text-[#8a8882]"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 21s-6-5.686-6-10a6 6 0 1112 0c0 4.314-6 10-6 10z"
            />
            <circle cx="12" cy="11" r="2" />
          </svg>
          <span className="line-clamp-1">
            {property.locality}, {property.city}
          </span>
        </p>

        <div className="mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#55544f]">
          <span>{formatArea(property.area)}</span>
          <span aria-hidden="true" className="text-[#c5c3bc]">
            &bull;
          </span>
          <span>{property.bhk} BHK</span>
          <span aria-hidden="true" className="text-[#c5c3bc]">
            &bull;
          </span>
          <span>{property.propertyType}</span>
          <span aria-hidden="true" className="text-[#c5c3bc]">
            &bull;
          </span>
          <span>{property.status}</span>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#efece5] pt-3">
          <p className="text-base font-semibold tracking-tight text-[#141412]">
            {formatINR(property.price)}
          </p>
          <div className="flex items-center gap-2">
            <Link
              href={`/properties/${property._id}`}
              className="rounded-md border border-[#dedad0] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#1a1a18] transition hover:border-[#9f5430] hover:text-[#9f5430]"
            >
              Explore
            </Link>
            <Link
              href={`/properties/${property._id}`}
              className="rounded-md bg-[#9f5430] px-2.5 py-1.5 text-xs font-semibold text-white transition hover:bg-[#8a4726]"
            >
              Enquire
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
