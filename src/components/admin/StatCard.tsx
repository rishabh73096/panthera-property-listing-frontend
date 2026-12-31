interface StatCardProps {
  label: string;
  value: number;
  helper?: string;
  accent?: 'green' | 'amber' | 'slate' | 'blue';
}

const ACCENT_MAP: Record<NonNullable<StatCardProps['accent']>, string> = {
  green: 'border-[#e8d5c9] bg-[#faf4f0] text-[#8c4c2c]',
  amber: 'border-amber-200 bg-amber-50 text-amber-800',
  slate: 'border-[#dedad0] bg-[#faf9f6] text-[#4a4945]',
  blue: 'border-sky-200 bg-sky-50 text-sky-800',
};

export default function StatCard({
  label,
  value,
  helper,
  accent = 'green',
}: StatCardProps) {
  return (
    <div className="rounded-2xl border border-[#e6e2da] bg-white p-5">
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs font-semibold tracking-wide text-[#5a5954] uppercase">
          {label}
        </p>
        <span
          className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${ACCENT_MAP[accent]}`}
        >
          Live
        </span>
      </div>
      <p className="mt-3 text-3xl font-light tracking-tight text-[#1a1a18]">
        {value.toLocaleString('en-IN')}
      </p>
      {helper && (
        <p className="mt-1.5 text-xs text-[#6e6d68]">{helper}</p>
      )}
    </div>
  );
}
