'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import axios from 'axios';
import AdminEmptyState from '@/components/admin/AdminEmptyState';
import AdminLoading from '@/components/admin/AdminLoading';
import StatCard from '@/components/admin/StatCard';
import StatusBadge from '@/components/admin/StatusBadge';
import DashboardCharts from '@/components/admin/DashboardCharts';
import { getAdminSummary } from '@/services/adminService';
import type { AdminDashboardSummary } from '@/types';
import { formatINR } from '@/utils/formatters';

export default function AdminDashboardPage() {
  const [summary, setSummary] = useState<AdminDashboardSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const loadSummary = useCallback(() => {
    setLoading(true);
    setErrorMessage(null);

    void getAdminSummary()
      .then((res) => {
        setSummary(res.data);
      })
      .catch((error: unknown) => {
        let message = 'Unable to load dashboard summary.';
        if (axios.isAxiosError<{ message?: string }>(error)) {
          message = error.response?.data?.message || message;
        }
        setErrorMessage(message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    let active = true;

    void getAdminSummary()
      .then((res) => {
        if (active) setSummary(res.data);
      })
      .catch((error: unknown) => {
        if (!active) return;
        let message = 'Unable to load dashboard summary.';
        if (axios.isAxiosError<{ message?: string }>(error)) {
          message = error.response?.data?.message || message;
        }
        setErrorMessage(message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return <AdminLoading rows={6} label="Loading dashboard summary..." />;
  }

  if (errorMessage) {
    return (
      <div
        role="alert"
        className="rounded-2xl border border-rose-200 bg-rose-50 p-6 text-center"
      >
        <h2 className="text-base font-semibold text-rose-900">
          Dashboard Unavailable
        </h2>
        <p className="mt-1 text-sm text-rose-800">{errorMessage}</p>
        <button
          type="button"
          onClick={loadSummary}
          className="mt-4 rounded-xl bg-rose-900 px-4 py-2 text-xs font-semibold text-white"
        >
          Retry
        </button>
      </div>
    );
  }

  if (!summary) {
    return (
      <AdminEmptyState
        title="No dashboard data available"
        description="Start by adding properties or reviewing incoming enquiries."
        actionLabel="Add Property"
        actionHref="/admin/properties/new"
      />
    );
  }

  const { counts, recentProperties, recentEnquiries, analytics } = summary;

  return (
    <div className="space-y-8">
      <section aria-label="Dashboard statistics" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Unique Site Visitors"
          value={analytics?.uniqueWebsiteVisitors ?? 0}
          helper={`${analytics?.totalWebsiteViews ?? 0} total page views`}
          accent="blue"
        />
        <StatCard
          label="Property Visitors"
          value={analytics?.uniquePropertyVisitors ?? 0}
          helper={`${analytics?.totalPropertyViews ?? 0} property detail views`}
          accent="green"
        />
        <StatCard
          label="Active Properties"
          value={counts.totalActiveProperties}
          helper="Visible on public listings"
          accent="green"
        />
        <StatCard
          label="Featured Properties"
          value={counts.totalFeaturedProperties}
          helper="Highlighted on homepage"
          accent="green"
        />
        <StatCard
          label="Total Enquiries"
          value={counts.totalEnquiries}
          helper="All buyer & visitor leads"
          accent="slate"
        />
        <StatCard
          label="New Enquiries"
          value={counts.newEnquiries}
          helper="Awaiting initial response"
          accent="amber"
        />
        <StatCard
          label="Contacted Enquiries"
          value={counts.contactedEnquiries}
          helper="Follow-up in progress"
          accent="blue"
        />
        <StatCard
          label="Closed Enquiries"
          value={counts.closedEnquiries}
          helper="Completed or archived"
          accent="slate"
        />
      </section>

      <DashboardCharts counts={counts} analytics={analytics} />

      <div className="grid gap-6 xl:grid-cols-2">
        {/* Recently Added Properties */}
        <section className="rounded-2xl border border-[#e6e2da] bg-white p-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-[#1a1a18]">
              Recently Added Properties
            </h2>
            <Link
              href="/admin/properties"
              className="text-xs font-semibold text-[#b56b45] hover:underline"
            >
              Manage all &rarr;
            </Link>
          </div>

          {recentProperties.length === 0 ? (
            <p className="py-6 text-center text-sm text-[#6e6d68]">
              No active properties found.
            </p>
          ) : (
            <ul className="divide-y divide-[#efece5]">
              {recentProperties.map((prop) => (
                <li
                  key={prop._id}
                  className="flex flex-wrap items-center justify-between gap-3 py-3"
                >
                  <div className="min-w-0">
                    <Link
                      href={`/admin/properties/${prop._id}/edit`}
                      className="block truncate text-sm font-semibold text-[#1a1a18] hover:text-[#b56b45]"
                    >
                      {prop.title}
                    </Link>
                    <p className="text-xs text-[#6e6d68]">
                      {prop.locality}, {prop.city} &bull; {prop.bhk} BHK &bull;{' '}
                      {formatINR(prop.price)}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    {prop.isFeatured && <StatusBadge label="Featured" />}
                    <StatusBadge label={prop.status} />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Recent Enquiries */}
        <section className="rounded-2xl border border-[#e6e2da] bg-white p-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-[#1a1a18]">
              Recent Enquiries
            </h2>
            <Link
              href="/admin/enquiries"
              className="text-xs font-semibold text-[#b56b45] hover:underline"
            >
              View all &rarr;
            </Link>
          </div>

          {recentEnquiries.length === 0 ? (
            <p className="py-6 text-center text-sm text-[#556b5e]">
              No enquiries received yet.
            </p>
          ) : (
            <ul className="divide-y divide-[#eef2ed]">
              {recentEnquiries.map((enq) => {
                const propertyTitle =
                  typeof enq.propertyId === 'object' && enq.propertyId
                    ? enq.propertyId.title
                    : 'Property';
                return (
                  <li
                    key={enq._id}
                    className="flex flex-wrap items-center justify-between gap-3 py-3"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-[#13251c]">
                        {enq.name}{' '}
                        <span className="font-normal text-[#556b5e]">
                          ({enq.phone})
                        </span>
                      </p>
                      <p className="truncate text-xs text-[#556b5e]">
                        {propertyTitle} &bull;{' '}
                        {new Date(enq.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    <StatusBadge label={enq.status} />
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
