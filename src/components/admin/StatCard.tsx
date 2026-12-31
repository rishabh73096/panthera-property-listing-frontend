interface StatCardProps {
  label: string;
  value: number;
  helper?: string;
  accent?: 'green' | 'amber' | 'slate' | 'blue';
}

const ACCENT_MAP: Record<NonNullable<StatCardProps['accent']>, string> = {
  green: 'border-emerald-200 bg-emerald-50 text-emerald-800',
  amber: 'border-amber-200 bg-amber-50 text-amber-800',
  slate: 'border-[#d4ddd2] bg-[#f4f7f3] text-[#3b5043]',
  blue: 'border-sky-200 bg-sky-50 text-sky-800',
};

export default function StatCard({
  label,
  value,
  helper,
  accent = 'green',
}: StatCardProps) {
  return (
    <div className="rounded-2xl border border-[#dce3db] bg-white p-5">
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs font-semibold tracking-wide text-[#556b5e] uppercase">
          {label}
        </p>
        <span
          className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${ACCENT_MAP[accent]}`}
        >
          Live
        </span>
      </div>
      <p className="mt-3 text-3xl font-bold tracking-tight text-[#0f1f17]">
        {value.toLocaleString('en-IN')}
      </p>
      {helper && (
        <p className="mt-1.5 text-xs text-[#5e7366]">{helper}</p>
      )}
    </div>
  );
}
