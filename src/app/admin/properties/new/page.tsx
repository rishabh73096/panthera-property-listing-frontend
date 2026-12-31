import Link from 'next/link';
import PropertyForm from '@/components/admin/PropertyForm';

export default function AddPropertyPage() {
  return (
    <div className="mx-auto w-full max-w-7xl space-y-5">
      <div className="flex items-center justify-between gap-3">
        <Link
          href="/admin/properties"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#b56b45] hover:underline"
        >
          &larr; Back to Properties
        </Link>
      </div>

      <PropertyForm mode="create" />
    </div>
  );
}
