interface TestimonialCardProps {
  name: string;
  role: string;
  quote: string;
  initials?: string;
  avatarBgClass?: string;
  className?: string;
}

export default function TestimonialCard({
  name,
  role,
  quote,
  initials,
  avatarBgClass = 'bg-[#14532d]',
  className = '',
}: TestimonialCardProps) {
  return (
    <article
      className={`flex flex-col justify-between rounded-xl bg-[#f7f2f1] p-6 ${className}`}
    >
      <div>
        <p className="text-xs tracking-widest text-[#d4962a]">
          &#9733;&#9733;&#9733;&#9733;&#9733;
        </p>
        <p className="mt-3 text-sm leading-relaxed text-[#3a3935]">{quote}</p>
      </div>

      <div className="mt-6 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          {initials && (
            <span
              className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold text-white ${avatarBgClass}`}
            >
              {initials}
            </span>
          )}
          <div>
            <p className="text-xs font-semibold text-[#1a1a18]">{name}</p>
            <p className="text-[11px] text-[#6e6d68]">{role}</p>
          </div>
        </div>
        <span className="font-serif text-lg text-[#b6b1ac]">&rdquo;</span>
      </div>
    </article>
  );
}
