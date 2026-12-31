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
      <h2 className="mt-1 text-3xl leading-tight font-light tracking-tight text-[#1a1a18] sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[#5a5954] sm:text-base">
          {description}
        </p>
      )}
    </div>
  );
}
