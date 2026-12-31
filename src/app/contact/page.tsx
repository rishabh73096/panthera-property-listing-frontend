import type { Metadata } from 'next';
import Footer from '@/components/layout/Footer';
import Header from '@/components/layout/Header';
import ContactAdvisorySection from '@/components/properties/ContactAdvisorySection';

export const metadata: Metadata = {
  title: 'Contact Advisory',
  description:
    'Schedule a private property viewing or send an enquiry to the Panthera Properties advisory team across Noida, Gurugram, Delhi, Ghaziabad, and Bengaluru.',
  alternates: {
    canonical: '/contact',
  },
  openGraph: {
    title: 'Contact Advisory | Panthera Properties',
    description:
      'Connect with Panthera Properties for guided site visits, verified floor plans, and transparent residential advisory.',
    url: '/contact',
  },
};

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#faf9f6] text-[#1a1a18]">
      <Header />
      <main className="flex-1">
        <ContactAdvisorySection id="contact-page-form" />
      </main>
      <Footer />
    </div>
  );
}
