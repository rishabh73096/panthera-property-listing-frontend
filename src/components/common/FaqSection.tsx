'use client';

import { useState } from 'react';
import SectionHeading from './SectionHeading';

interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Are all properties listed on Panthera verified?',
    answer:
      'Yes. Every active listing undergoes a structured check covering builder/owner details, configuration, locality, and RERA/title readiness before being published.',
  },
  {
    question: 'How do I schedule a site visit for a property?',
    answer:
      'Open any property detail page or use the enquiry form on the homepage, select your preferred property, and submit your contact details. Our advisory team will coordinate your viewing.',
  },
  {
    question: 'What is the difference between Ready and Under Construction?',
    answer:
      'Ready properties have completed construction and are available for immediate possession, while Under Construction residences are in active development with scheduled handover timelines.',
  },
  {
    question: 'Are stamp duty and registration charges included in the listed price?',
    answer:
      'Listed prices represent the base property value in Indian Rupees (INR). Statutory charges such as stamp duty, registration, and society maintenance are detailed separately during advisory consultation.',
  },
  {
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
      className="border-t border-[#ebe9e3] bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.3fr] lg:items-start lg:gap-10">
          <div className="min-w-0">
            <SectionHeading
              eyebrow="Frequently Asked Questions"
              title="Clear Answers Before You Decide"
              description="Everything you need to know about browsing verified residences, scheduling site visits, and submitting enquiries."
            />
          </div>

          <div className="min-w-0 divide-y divide-[#ebe9e3] rounded-2xl border border-[#e6e2da] bg-[#faf9f6]">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.question} className="px-4 py-3.5 sm:px-6 sm:py-5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full cursor-pointer items-center justify-between gap-3 text-left"
                  >
                    <span className="text-xs font-semibold text-[#1a1a18] sm:text-sm lg:text-base">
                      {item.question}
                    </span>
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
                    <p className="mt-3 pr-8 text-sm leading-relaxed text-[#5a5954]">
                      {item.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
