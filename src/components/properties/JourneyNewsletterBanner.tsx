'use client';

import { FormEvent, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import axios from 'axios';
import MotionReveal from '@/components/common/MotionReveal';
import { subscribeNewsletter } from '@/services/subscriberService';

export default function JourneyNewsletterBanner() {
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubscribe = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSuccessMessage(null);
    setErrorMessage(null);

    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await subscribeNewsletter(trimmed);
      setSuccessMessage(
        response.message ||
          'Subscribed! You will receive Panthera property updates.'
      );
      setEmail('');
    } catch (error: unknown) {
      let message = 'Unable to subscribe right now. Please try again.';
      if (axios.isAxiosError<{ message?: string }>(error)) {
        message = error.response?.data?.message || message;
      }
      setErrorMessage(message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="border-t border-[#ebe9e3] bg-white pt-12 pb-12 sm:pt-16 sm:pb-16">
      <div className="mx-auto max-w-[1440px] space-y-10 px-4 sm:space-y-12 sm:px-6 lg:px-9">
        <MotionReveal>
          <div className="relative overflow-hidden rounded-2xl bg-[#23211e] text-white">
            <Image
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80"
              alt="Modern luxury residence architecture"
              fill
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="object-cover object-center opacity-75"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/25" />

            <div className="relative z-10 flex flex-col justify-end gap-6 px-5 pt-28 pb-8 sm:px-10 sm:pt-40 sm:pb-10 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-lg">
                <h2 className="font-display text-3xl leading-[1.08] font-medium tracking-tight text-white sm:text-4xl lg:text-5xl">
                  Start Your Property
                  <br />
                  Journey Today
                </h2>
              </div>

              <div className="max-w-md">
                <p className="text-xs leading-relaxed text-white/85 sm:text-sm">
                  Search, compare, and secure verified residences in Nagpur and
                  across India with transparent pricing and direct advisory.
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center rounded-full bg-[#9f5430] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#8a4726]"
                  >
                    Contact Us
                  </Link>
                  <Link
                    href="/about"
                    className="inline-flex items-center justify-center rounded-full border border-white/50 bg-white/10 px-5 py-2.5 text-xs font-semibold text-white backdrop-blur-xs transition hover:bg-white/20"
                  >
                    Learn More
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </MotionReveal>

        <MotionReveal delayMs={80}>
          <div className="flex flex-col justify-between gap-6 rounded-2xl border border-[#e6e2da] bg-[#faf9f6] p-5 sm:p-8 lg:flex-row lg:items-center">
            <div className="max-w-md">
              <h3 className="text-base font-semibold text-[#1a1a18] sm:text-lg">
                Sign Up To Our Newsletter
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#5a5954] sm:text-sm">
                Receive new Nagpur property launches, price updates, and
                private viewing invites straight to your inbox.
              </p>
            </div>

            <div className="w-full max-w-md">
              <form
                onSubmit={(e) => void handleSubscribe(e)}
                noValidate
                className="flex flex-col gap-2 rounded-2xl border border-[#dedad0] bg-white p-1.5 sm:flex-row sm:items-center sm:rounded-full"
              >
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errorMessage) setErrorMessage(null);
                  }}
                  placeholder="Enter your email address"
                  className="min-w-0 flex-1 bg-transparent px-3.5 py-2 text-xs text-[#1a1a18] placeholder-[#8a8882] focus:outline-none sm:text-sm"
                />
                <button
                  type="submit"
                  disabled={submitting}
                  className="shrink-0 cursor-pointer rounded-xl bg-[#9f5430] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#8a4726] disabled:opacity-60 sm:rounded-full"
                >
                  {submitting ? 'Subscribing...' : 'Get in Touch'}
                </button>
              </form>

              {successMessage && (
                <p
                  role="status"
                  className="mt-2 text-xs font-medium text-[#14532d]"
                >
                  {successMessage}
                </p>
              )}
              {errorMessage && (
                <p role="alert" className="mt-2 text-xs font-medium text-rose-700">
                  {errorMessage}
                </p>
              )}
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
