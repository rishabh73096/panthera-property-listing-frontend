import Link from 'next/link';

interface SplitActionLinkProps {
  href: string;
  label: string;
}

export default function SplitActionLink({
  href,
  label,
}: SplitActionLinkProps) {
  return (
    <Link
      href={href}
      className="inline-flex items-stretch overflow-hidden rounded-sm border border-[#e3dfd7] shadow-xs transition hover:opacity-95"
    >
      <span className="bg-[#f4f1ea] px-4 py-2.5 text-xs font-semibold tracking-wide text-[#1d1c19]">
        {label}
      </span>
      <span className="flex items-center justify-center bg-[#b56b45] px-3 text-xs font-semibold text-white">
        &#8599;
      </span>
    </Link>
  );
}
