'use client';

import { useRef, useState } from 'react';
import axios from 'axios';
import Button from '@/components/common/Button';
import { FormInput, FormTextarea } from '@/components/common/FormInput';
import { submitContactMessage } from '@/services/contactService';

interface ContactFormValues {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

type ContactFormErrors = Partial<Record<keyof ContactFormValues, string>>;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const INDIAN_MOBILE_REGEX = /^(?:\+91|91)?[6-9]\d{9}$/;

export default function ContactForm() {
  const [values, setValues] = useState<ContactFormValues>({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [fieldErrors, setFieldErrors] = useState<ContactFormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const submittingRef = useRef(false);

  const validate = (): ContactFormErrors => {
    const errors: ContactFormErrors = {};
    const trimmedName = values.name.trim();
    const trimmedEmail = values.email.trim();
    const normalizedPhone = values.phone.replace(/[\s-]/g, '');
    const trimmedSubject = values.subject.trim();
    const trimmedMessage = values.message.trim();

    if (!trimmedName || trimmedName.length < 2) {
      errors.name = 'Full name must be at least 2 characters.';
    }
    if (!trimmedEmail || !EMAIL_REGEX.test(trimmedEmail)) {
      errors.email = 'Please enter a valid email address.';
    }
    if (!normalizedPhone || !INDIAN_MOBILE_REGEX.test(normalizedPhone)) {
      errors.phone =
        'Enter a valid 10-digit Indian mobile number (optionally with +91).';
    }
    if (!trimmedSubject || trimmedSubject.length < 3) {
      errors.subject = 'Subject must be at least 3 characters.';
    }
    if (!trimmedMessage || trimmedMessage.length < 10) {
      errors.message = 'Message must be at least 10 characters.';
    } else if (trimmedMessage.length > 2000) {
      errors.message = 'Message must not exceed 2000 characters.';
    }

    return errors;
  };

  const updateField = <K extends keyof ContactFormValues>(
    key: K,
    nextValue: ContactFormValues[K]
  ) => {
    setValues((prev) => ({ ...prev, [key]: nextValue }));
    setFieldErrors((prev) => ({ ...prev, [key]: undefined }));
    if (submitError) setSubmitError(null);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submittingRef.current) return;

    setSubmitSuccess(null);
    setSubmitError(null);

    const errors = validate();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    submittingRef.current = true;
    setSubmitting(true);

    try {
      const res = await submitContactMessage({
        name: values.name.trim(),
        email: values.email.trim().toLowerCase(),
        phone: values.phone.replace(/[\s-]/g, ''),
        subject: values.subject.trim(),
        message: values.message.trim(),
      });
      setSubmitSuccess(
        res.message ||
          'Thank you for reaching out. Our team has received your message.'
      );
      setValues({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
      });
      setFieldErrors({});
    } catch (error: unknown) {
      let friendlyMessage =
        'Unable to send your message right now. Please try again later.';
      if (axios.isAxiosError<{ message?: string }>(error)) {
        if (!error.response) {
          friendlyMessage =
            'Unable to connect to the server. Please check your internet connection and try again.';
        } else if (error.response.status >= 400 && error.response.status < 500) {
          friendlyMessage = error.response.data?.message || friendlyMessage;
        }
      }
      setSubmitError(friendlyMessage);
    } finally {
      submittingRef.current = false;
      setSubmitting(false);
    }
  };

  if (submitSuccess) {
    return (
      <div
        role="status"
        className="flex flex-col items-center justify-center rounded-2xl border border-[#e6e2da] bg-[#faf9f6] px-6 py-10 text-center sm:px-8 sm:py-12"
      >
        <span
          aria-hidden="true"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-[#eef3ee] text-lg font-bold text-[#14532d]"
        >
          &#10003;
        </span>
        <h3 className="mt-4 text-lg font-semibold text-[#1a1a18] sm:text-xl">
          Thank You for Contacting Us
        </h3>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-[#5a5954]">
          {submitSuccess}
        </p>
        <Button
          type="button"
          variant="secondary"
          size="sm"
          onClick={() => setSubmitSuccess(null)}
          className="mt-6"
        >
          Send Another Message
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => void handleSubmit(e)}
      noValidate
      className="space-y-4"
    >
      {submitError && (
        <div
          role="alert"
          className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800"
        >
          {submitError}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <FormInput
          id="contact-name"
          type="text"
          required
          label="Full Name"
          value={values.name}
          onChange={(e) => updateField('name', e.target.value)}
          placeholder="Enter your full name"
          error={fieldErrors.name}
        />

        <FormInput
          id="contact-email"
          type="email"
          required
          label="Email Address"
          value={values.email}
          onChange={(e) => updateField('email', e.target.value)}
          placeholder="you@example.com"
          error={fieldErrors.email}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <FormInput
          id="contact-phone"
          type="tel"
          required
          label="Mobile Number"
          value={values.phone}
          onChange={(e) => updateField('phone', e.target.value)}
          placeholder="e.g. 9876543210"
          error={fieldErrors.phone}
        />

        <FormInput
          id="contact-subject"
          type="text"
          required
          label="Subject"
          value={values.subject}
          onChange={(e) => updateField('subject', e.target.value)}
          placeholder="e.g. Advisory consultation"
          error={fieldErrors.subject}
        />
      </div>

      <FormTextarea
        id="contact-message"
        rows={4}
        required
        label="Message"
        value={values.message}
        onChange={(e) => updateField('message', e.target.value)}
        placeholder="Tell us how our advisory team can help you..."
        error={fieldErrors.message}
      />

      <Button type="submit" variant="primary" loading={submitting}>
        {submitting ? 'Sending Message...' : 'Send Message'}
      </Button>
    </form>
  );
}
