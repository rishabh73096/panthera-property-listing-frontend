import ApiStatus from '@/components/common/ApiStatus';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#f5f7f3] text-[#112119]">
      <header className="border-b border-[#dce3db] bg-white/85 backdrop-blur-xs">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#14532d] text-xs font-bold tracking-wider text-white">
              PP
            </span>
            <span className="text-sm font-semibold tracking-tight text-[#112119]">
              Panthera Properties
            </span>
          </div>
          <span className="rounded-full border border-[#cde0d1] bg-[#edf6ef] px-3 py-1 text-xs font-medium text-[#14532d]">
            Module 01 · Foundation
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-14 sm:py-20">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-widest text-[#166534] uppercase">
            Property Listing &amp; Enquiry Platform
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[#0f1f17] sm:text-5xl">
            Panthera Property Listing
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#43584c] sm:text-lg">
            A full-stack real estate listing and enquiry management system built
            with Next.js, TypeScript, Tailwind CSS, Express, and MongoDB Atlas.
          </p>
        </div>

        <div className="mt-10">
          <ApiStatus />
        </div>

        <section
          aria-label="Architecture overview"
          className="mt-8 grid gap-4 sm:grid-cols-3"
        >
          <div className="rounded-xl border border-[#dce3db] bg-white p-5">
            <p className="text-xs font-semibold tracking-wider text-[#166534] uppercase">
              Frontend
            </p>
            <p className="mt-2 text-sm font-medium text-[#112119]">
              Next.js App Router
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#556b5e]">
              TypeScript strict mode, Tailwind CSS, and a centralized Axios
              service layer.
            </p>
          </div>

          <div className="rounded-xl border border-[#dce3db] bg-white p-5">
            <p className="text-xs font-semibold tracking-wider text-[#166534] uppercase">
              Backend API
            </p>
            <p className="mt-2 text-sm font-medium text-[#112119]">
              Express.js (ESM)
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#556b5e]">
              CORS-configured REST API with health telemetry and environment
              validation.
            </p>
          </div>

          <div className="rounded-xl border border-[#dce3db] bg-white p-5">
            <p className="text-xs font-semibold tracking-wider text-[#166534] uppercase">
              Database
            </p>
            <p className="mt-2 text-sm font-medium text-[#112119]">
              MongoDB Atlas
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#556b5e]">
              Mongoose connection lifecycle with fail-fast startup and
              credential safety.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
