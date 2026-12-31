import Link from 'next/link';
import PropertyForm from '@/components/admin/PropertyForm';

export default function AddPropertyPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-5">
      <div className="flex items-center justify-between gap-3">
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
          className="text-xs font-semibold text-[#14532d] hover:underline"
        >
          &larr; Back to Properties
        </Link>
      </div>

      <PropertyForm mode="create" />
    </div>
  );
}
