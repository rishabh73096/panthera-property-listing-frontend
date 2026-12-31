import type { Metadata } from 'next';
import Link from 'next/link';
import Footer from '@/components/layout/Footer';
import Header from '@/components/layout/Header';
import { getSiteUrl, SITE_NAME } from '@/lib/seo';

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  title: 'Terms of Service',
  description:
    'Review the terms governing property browsing, enquiry submissions, and advisory services on Panthera Properties.',
  alternates: {
    canonical: '/terms',
  },
  openGraph: {
    title: `Terms of Service | ${SITE_NAME}`,
    description:
      'Terms and conditions for using the Panthera Properties listing and enquiry platform.',
    url: `${siteUrl}/terms`,
    type: 'website',
  },
};

export default function TermsOfServicePage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#faf9f6] text-[#1a1a18]">
      <Header />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 sm:py-16 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-widest text-[#b56b45] uppercase">
            Legal &amp; Compliance
          </p>
          <h1 className="mt-2 text-2xl font-light tracking-tight text-[#1a1a18] sm:text-3xl lg:text-4xl">
            Terms of Service
          </h1>
          <p className="mt-2 text-xs text-[#6e6d68]">
            Effective Date: December 31, 2026
          </p>

          <div className="mt-6 space-y-5 rounded-2xl border border-[#e6e2da] bg-white p-4 text-xs leading-relaxed text-[#4a4945] sm:mt-8 sm:space-y-6 sm:p-8 sm:text-sm">
            <section>
              <h2 className="text-base font-semibold text-[#1a1a18]">
                1. Acceptance of Terms
              </h2>
              <p className="mt-2">
                By accessing or using Panthera Properties, you agree to comply
                with these Terms of Service and all applicable local real estate
                and electronic communication regulations.
              </p>
            </section>

            <section>
              <h2 className="text-base font-semibold text-[#1a1a18]">
                2. Property Listing Information
              </h2>
              <p className="mt-2">
                Property details, pricing in Indian Rupees (INR), square-foot
                areas, and possession statuses are provided for informational
                purposes. Final pricing, statutory charges (such as stamp duty
                and registration), and availability are subject to formal
                verification at the time of transaction.
              </p>
            </section>

            <section>
              <h2 className="text-base font-semibold text-[#1a1a18]">
                3. Visitor Enquiries &amp; Acceptable Use
              </h2>
              <p className="mt-2">
                When submitting an enquiry, you agree to provide accurate
                contact details and refrain from automated spam, abusive
                submissions, or unauthorized attempts to access restricted
                administrative routes.
              </p>
            </section>

            <section>
              <h2 className="text-base font-semibold text-[#1a1a18]">
                4. Intellectual Property
              </h2>
              <p className="mt-2">
                All Panthera branding, layout designs, and editorial content on
                this platform remain the property of Panthera Properties and may
                not be reproduced without prior written permission.
              </p>
            </section>

            <section>
              <h2 className="text-base font-semibold text-[#1a1a18]">
                5. Questions &amp; Support
              </h2>
              <p className="mt-2">
                If you have questions about these terms, please contact{' '}
                <span className="font-medium text-[#1a1a18]">
                  advisory@pantheraproperties.example
                </span>{' '}
                or review our{' '}
                <Link
                  href="/privacy"
                  className="font-semibold text-[#b56b45] hover:underline"
                >
                  Privacy Policy
                </Link>
                .
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
