import type { Metadata } from 'next';
import Link from 'next/link';
import Footer from '@/components/layout/Footer';
import Header from '@/components/layout/Header';
import { getSiteUrl, SITE_NAME } from '@/lib/seo';

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'Learn how Panthera Properties collects, uses, and protects visitor enquiry details and session information.',
  alternates: {
    canonical: '/privacy',
  },
  openGraph: {
    title: `Privacy Policy | ${SITE_NAME}`,
    description:
      'Privacy practices for property enquiries, data security, and cookie usage on Panthera Properties.',
    url: `${siteUrl}/privacy`,
    type: 'website',
  },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#faf9f6] text-[#1a1a18]">
      <Header />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 sm:py-16 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-widest text-[#b56b45] uppercase">
            Legal &amp; Compliance
          </p>
          <h1 className="mt-2 text-2xl font-light tracking-tight text-[#1a1a18] sm:text-3xl lg:text-4xl">
            Privacy Policy
          </h1>
          <p className="mt-2 text-xs text-[#6e6d68]">
            Effective Date: December 31, 2026
          </p>

          <div className="mt-6 space-y-5 rounded-2xl border border-[#e6e2da] bg-white p-4 text-xs leading-relaxed text-[#4a4945] sm:mt-8 sm:space-y-6 sm:p-8 sm:text-sm">
            <section>
              <h2 className="text-base font-semibold text-[#1a1a18]">
                1. Information We Collect
              </h2>
              <p className="mt-2">
                When you submit a property enquiry on Panthera Properties, we
                collect the details you provide—specifically your full name,
                email address, mobile number, selected property reference, and
                enquiry message.
              </p>
            </section>

            <section>
              <h2 className="text-base font-semibold text-[#1a1a18]">
                2. How We Use Your Information
              </h2>
              <p className="mt-2">
                Your enquiry information is used solely to connect you with our
                property advisory team, respond to your questions, and coordinate
                requested property viewings. We do not sell or rent visitor
                contact details to third parties.
              </p>
            </section>

            <section>
              <h2 className="text-base font-semibold text-[#1a1a18]">
                3. Cookies &amp; Session Security
              </h2>
              <p className="mt-2">
                Public visitors can browse listings and submit enquiries without
                logging in. Administrative authentication uses secure,
                HttpOnly cookies strictly for authorized session management.
              </p>
            </section>

            <section>
              <h2 className="text-base font-semibold text-[#1a1a18]">
                4. Data Protection &amp; Retention
              </h2>
              <p className="mt-2">
                Enquiry records are stored in MongoDB Atlas with role-based
                access controls so only authorized administrators can review and
                manage submissions. You may request removal of your enquiry
                details by contacting our advisory desk.
              </p>
            </section>

            <section>
              <h2 className="text-base font-semibold text-[#1a1a18]">
                5. Contact Us
              </h2>
              <p className="mt-2">
                For privacy-related questions, reach out to{' '}
                <span className="font-medium text-[#1a1a18]">
                  advisory@pantheraproperties.example
                </span>{' '}
                or visit our{' '}
                <Link
                  href="/#contact-form"
                  className="font-semibold text-[#b56b45] hover:underline"
                >
                  contact section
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
