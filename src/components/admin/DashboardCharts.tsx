'use client';

import type { DashboardCounts } from '@/types';

interface DashboardChartsProps {
  counts: DashboardCounts;
}

interface Segment {
  label: string;
  value: number;
  color: string;
  bgClass: string;
}

export default function DashboardCharts({ counts }: DashboardChartsProps) {
  const totalEnquiries = counts.totalEnquiries;
  const enquirySegments: Segment[] = [
    {
      label: 'New',
      value: counts.newEnquiries,
      color: '#b56b45',
      bgClass: 'bg-[#b56b45]',
    },
    {
      label: 'Contacted',
      value: counts.contactedEnquiries,
      color: '#2563eb',
      bgClass: 'bg-blue-600',
    },
    {
      label: 'Closed',
      value: counts.closedEnquiries,
      color: '#1a1a18',
      bgClass: 'bg-[#1a1a18]',
    },
  ];

  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const enquirySum = enquirySegments.reduce((sum, s) => sum + s.value, 0);

  let cumulativeOffset = 0;
  const donutArcs = enquirySegments.map((segment) => {
    const ratio = enquirySum > 0 ? segment.value / enquirySum : 0;
    const dashLength = ratio * circumference;
    const dashOffset = -cumulativeOffset;
    cumulativeOffset += dashLength;
    return {
      ...segment,
      dashLength,
      dashOffset,
      percentage: enquirySum > 0 ? Math.round((segment.value / enquirySum) * 100) : 0,
    };
  });

  const standardActive = Math.max(
    0,
    counts.totalActiveProperties - counts.totalFeaturedProperties
  );

  const inventoryBars = [
    {
      label: 'Active Properties',
      value: counts.totalActiveProperties,
      barColor: 'bg-[#1a1a18]',
      helper: 'Live public listings',
    },
    {
      label: 'Featured Listings',
      value: counts.totalFeaturedProperties,
      barColor: 'bg-[#b56b45]',
      helper: 'Highlighted on homepage',
    },
    {
      label: 'Standard Listings',
      value: standardActive,
      barColor: 'bg-[#9a948a]',
      helper: 'Non-featured active inventory',
    },
  ];

  const maxInventory = Math.max(
    1,
    counts.totalActiveProperties,
    counts.totalFeaturedProperties,
    standardActive
  );

  return (
    <section
      aria-label="Analytics overview"
      className="grid gap-6 xl:grid-cols-2"
    >
      <div className="rounded-2xl border border-[#e6e2da] bg-white p-6">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <h2 className="text-base font-semibold text-[#1a1a18]">
              Enquiry Pipeline Breakdown
            </h2>
            <p className="mt-0.5 text-xs text-[#6e6a63]">
              Distribution across New, Contacted, and Closed statuses
            </p>
          </div>
          <span className="rounded-full border border-[#e6e2da] bg-[#faf9f6] px-3 py-1 text-xs font-medium text-[#1a1a18]">
            {totalEnquiries} Total
          </span>
        </div>

        <div className="mt-6 flex flex-col items-center gap-6 sm:flex-row">
          <div className="relative h-40 w-40 shrink-0">
            <svg
              viewBox="0 0 140 140"
              className="h-full w-full -rotate-90"
              role="img"
              aria-label={`Enquiry breakdown chart: ${counts.newEnquiries} new, ${counts.contactedEnquiries} contacted, ${counts.closedEnquiries} closed`}
            >
              <circle
                cx="70"
                cy="70"
                r={radius}
                fill="none"
                stroke="#f0ede6"
                strokeWidth="16"
              />
              {enquirySum > 0 &&
                donutArcs.map((arc) =>
                  arc.dashLength > 0 ? (
                    <circle
                      key={arc.label}
                      cx="70"
                      cy="70"
                      r={radius}
                      fill="none"
                      stroke={arc.color}
                      strokeWidth="16"
                      strokeDasharray={`${arc.dashLength} ${circumference}`}
                      strokeDashoffset={arc.dashOffset}
                      strokeLinecap="butt"
                    />
                  ) : null
                )}
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="text-2xl font-semibold text-[#1a1a18]">
                {totalEnquiries}
              </span>
              <span className="text-[11px] font-medium uppercase tracking-wider text-[#6e6a63]">
                Enquiries
              </span>
            </div>
          </div>

          <div className="w-full flex-1 space-y-4">
            {donutArcs.map((item) => (
              <div key={item.label}>
                <div className="flex items-center justify-between text-xs">
                  <span className="flex items-center gap-2 font-medium text-[#1a1a18]">
                    <span
                      className={`h-2.5 w-2.5 rounded-full ${item.bgClass}`}
                      aria-hidden="true"
                    />
                    {item.label}
                  </span>
                  <span className="text-[#6e6a63]">
                    {item.value} ({item.percentage}%)
                  </span>
                </div>
                <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#f0ede6]">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${item.bgClass}`}
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-[#e6e2da] bg-white p-6">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <h2 className="text-base font-semibold text-[#1a1a18]">
              Property Inventory Split
            </h2>
            <p className="mt-0.5 text-xs text-[#6e6a63]">
              Active catalog vs. featured homepage placements
            </p>
          </div>
          <span className="rounded-full border border-[#e6e2da] bg-[#faf9f6] px-3 py-1 text-xs font-medium text-[#1a1a18]">
            {counts.totalActiveProperties} Active
          </span>
        </div>

        <div className="mt-6 space-y-5">
          {inventoryBars.map((bar) => {
            const widthPct =
              counts.totalActiveProperties > 0
                ? Math.round((bar.value / maxInventory) * 100)
                : 0;
            return (
              <div key={bar.label}>
                <div className="flex items-baseline justify-between gap-2">
                  <div>
                    <p className="text-sm font-medium text-[#1a1a18]">
                      {bar.label}
                    </p>
                    <p className="text-xs text-[#6e6a63]">{bar.helper}</p>
                  </div>
                  <span className="text-base font-semibold text-[#1a1a18]">
                    {bar.value}
                  </span>
                </div>
                <div className="mt-2 h-3 w-full overflow-hidden rounded-full bg-[#f0ede6]">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${bar.barColor}`}
                    style={{ width: `${widthPct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
