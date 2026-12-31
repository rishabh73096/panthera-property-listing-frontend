import Link from 'next/link';

interface AdminEmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  actionHref?: string;
  onAction?: () => void;
}

export default function AdminEmptyState({
  title,
  description,
  actionLabel,
  actionHref,
  onAction,
}: AdminEmptyStateProps) {
  return (
    <div className="rounded-2xl border border-[#e6e2da] bg-white p-10 text-center">
      <h3 className="text-base font-semibold text-[#1a1a18]">{title}</h3>
      <p className="mx-auto mt-1.5 max-w-md text-sm text-[#5a5954]">
        {description}
      </p>
      {actionLabel && actionHref && (
        <Link
          href={actionHref}
          className="mt-4 inline-flex rounded-md bg-[#b56b45] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#9f5b38]"
        >
          {actionLabel}
        </Link>
      )}
      {actionLabel && onAction && !actionHref && (
        <button
          type="button"
          onClick={onAction}
          className="mt-4 inline-flex rounded-md bg-[#b56b45] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#9f5b38]"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
