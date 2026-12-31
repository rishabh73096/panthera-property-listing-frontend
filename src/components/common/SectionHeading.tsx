interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div>
      {eyebrow && (
        <p className="text-xs font-semibold tracking-widest text-[#b56b45] uppercase">
          {eyebrow}
        </p>
      )}
      <h2 className="font-display mt-1 text-3xl leading-[1.08] font-medium tracking-tight text-[#1a1a18] sm:text-4xl lg:text-[42px]">
        {title}
      </h2>
      {description && (
        <p className="mt-2 max-w-2xl text-xs leading-relaxed text-[#5a5954] sm:text-sm lg:text-base">
          {description}
        </p>
      )}
    </div>
  );
}
