interface StatusBadgeProps {
  label: string;
  variant?: 'success' | 'warning' | 'neutral' | 'info' | 'danger';
}

const VARIANT_CLASSES: Record<
  NonNullable<StatusBadgeProps['variant']>,
  string
> = {
  success: 'border-emerald-200 bg-emerald-50 text-emerald-800',
  warning: 'border-amber-200 bg-amber-50 text-amber-800',
  info: 'border-sky-200 bg-sky-50 text-sky-800',
  danger: 'border-rose-200 bg-rose-50 text-rose-800',
  neutral: 'border-[#d4ddd2] bg-[#f4f7f3] text-[#3b5043]',
};

export function getStatusVariant(
  status: string
): NonNullable<StatusBadgeProps['variant']> {
  switch (status) {
    case 'Ready':
    case 'Active':
    case 'Featured':
    case 'Closed':
      return 'success';
    case 'Under Construction':
    case 'New':
      return 'warning';
    case 'Contacted':
      return 'info';
    case 'Inactive':
      return 'danger';
    default:
      return 'neutral';
  }
}

export default function StatusBadge({ label, variant }: StatusBadgeProps) {
  const resolvedVariant = variant ?? getStatusVariant(label);

  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${VARIANT_CLASSES[resolvedVariant]}`}
    >
      {label}
    </span>
  );
}
