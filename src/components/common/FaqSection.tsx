'use client';

import { useState } from 'react';
import Link from 'next/link';
import MotionReveal from './MotionReveal';
import SectionHeading from './SectionHeading';

interface FaqItem {
  question: string;
  answer: string;
  tag: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    tag: 'Verification',
    question: 'Are all properties listed on Panthera verified?',
    answer:
      'Yes. Every active listing undergoes a structured check covering builder/owner details, configuration, locality, and RERA/title readiness before being published.',
  },
  {
    tag: 'Site Visits',
    question: 'How do I schedule a site visit for a property?',
    answer:
      'Open any property detail page or use the enquiry form, select your preferred residence, and submit your contact details. Our Nagpur advisory team will coordinate your viewing.',
  },
  {
    tag: 'Possession',
    question: 'What is the difference between Ready and Under Construction?',
    answer:
      'Ready properties have completed construction and are available for immediate possession, while Under Construction residences are in active development with scheduled handover timelines.',
  },
  {
    tag: 'Pricing',
    question: 'Are stamp duty and registration charges included in the listed price?',
    answer:
      'Listed prices represent the base property value in Indian Rupees (INR). Statutory charges such as stamp duty, registration, and society maintenance are detailed separately during advisory consultation.',
  },
  {
    tag: 'Enquiries',
    question: 'Can I enquire about multiple properties without creating an account?',
    answer:
      'Yes. Public visitors can browse all listings and submit enquiries across multiple properties without logging in.',
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="border-t border-[#ebe9e3] bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-9">
        <div className="grid gap-10 lg:grid-cols-[0.88fr_1.32fr] lg:items-start lg:gap-14">
          <MotionReveal direction="left" className="min-w-0">
            <SectionHeading
              title="Clear Answers Before You Decide"
              description="Everything you need to know about browsing verified residences, scheduling site visits, and submitting enquiries."
            />

            <div className="mt-6 rounded-2xl border border-[#e8d5c9] bg-gradient-to-br from-[#faf4f0] via-[#fffaf7] to-[#f3ede6] p-5 sm:p-6">
              <p className="text-sm font-semibold text-[#1a1a18]">
                Need direct guidance on a Nagpur property?
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#5a5954] sm:text-sm">
                Speak directly with our advisory desk for floor plans, RERA
                status, and private site tours.
              </p>
              <Link
                href="/contact"
                className="mt-4 inline-flex items-center rounded-lg bg-[#9f5430] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#8a4726]"
              >
                Talk to Advisory &rarr;
              </Link>
            </div>
          </MotionReveal>

          <MotionReveal direction="up" delayMs={90} className="min-w-0 space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              const num = String(idx + 1).padStart(2, '0');
              return (
                <div
                  key={item.question}
                  className={`overflow-hidden rounded-2xl border transition ${
                    isOpen
                      ? 'border-[#b56b45] bg-[#faf4f0]/65 shadow-xs'
                      : 'border-[#e6e2da] bg-[#faf9f6] hover:border-[#d5cfc3]'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                  >
                    <div className="flex min-w-0 items-center gap-3.5 sm:gap-4">
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs font-semibold transition ${
                          isOpen
                            ? 'bg-[#b56b45] text-white'
                            : 'bg-[#e8ece6] text-[#14532d]'
                        }`}
                      >
                        {num}
                      </span>
                      <div className="min-w-0">
                        <span className="block text-sm font-semibold text-[#1a1a18] sm:text-base">
                          {item.question}
                        </span>
                      </div>
                    </div>
                    <span
                      aria-hidden="true"
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-sm font-semibold transition ${
                        isOpen
                          ? 'border-[#b56b45] bg-[#b56b45] text-white'
                          : 'border-[#dedad0] bg-white text-[#4a4945]'
                      }`}
                    >
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="border-t border-[#e8d5c9]/70 px-5 pt-3 pb-5 sm:px-6 sm:pl-[72px]">
                      <span className="mb-1.5 inline-block rounded-full bg-[#e8ece6] px-2.5 py-0.5 text-[11px] font-semibold text-[#14532d]">
                        {item.tag}
                      </span>
                      <p className="text-sm leading-relaxed text-[#4a4945]">
                        {item.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
