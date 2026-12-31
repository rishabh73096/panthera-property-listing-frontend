interface AdminLoadingProps {
  rows?: number;
  label?: string;
}

export default function AdminLoading({
  rows = 4,
  label = 'Loading data...',
}: AdminLoadingProps) {
  return (
    <div
      aria-label={label}
      className="space-y-3 rounded-2xl border border-[#dce3db] bg-white p-5"
    >
      {Array.from({ length: rows }).map((_, index) => (
        <div
          key={index}
          className="h-12 w-full animate-pulse rounded-xl bg-[#edf2ec]"
        />
      ))}
    </div>
  );
}
