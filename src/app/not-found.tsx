import Link from 'next/link';
import Footer from '@/components/layout/Footer';
import Header from '@/components/layout/Header';

export default function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#faf9f6] text-[#1a1a18]">
      <Header />

      <main className="flex flex-1 items-center justify-center px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-lg text-center">
          <p className="text-xs font-semibold tracking-[0.22em] text-[#b56b45] uppercase">
            Error 404
          </p>
          <h1 className="mt-3 text-4xl font-light tracking-tight text-[#1a1a18] sm:text-5xl">
            Page Not Found
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-[#5a5954] sm:text-base">
            The page or property listing you are looking for may have been moved,
            removed, or the URL might be incorrect.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/"
              className="rounded-lg bg-[#9f5430] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#8a4726]"
            >
              Back to Home
            </Link>
            <Link
              href="/properties"
              className="rounded-lg border border-[#dedad0] bg-white px-5 py-2.5 text-xs font-semibold text-[#1a1a18] transition hover:border-[#b56b45] hover:text-[#b56b45]"
            >
              Browse Properties
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
