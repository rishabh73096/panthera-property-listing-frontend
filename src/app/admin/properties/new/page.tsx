import Link from 'next/link';
import PropertyForm from '@/components/admin/PropertyForm';

export default function AddPropertyPage() {
  return (
    <div className="mx-auto w-full max-w-7xl space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-[#0f1f17]">
            Create New Property Listing
          </h2>
          <p className="text-xs text-[#556b5e]">
            Fill in property details below to publish a listing.
          </p>
        </div>
        <Link
          href="/admin/properties"
          className="text-xs font-semibold text-[#b56b45] hover:underline"
        >
          &larr; Back to Properties
        </Link>
      </div>

      <PropertyForm mode="create" />
    </div>
  );
}
