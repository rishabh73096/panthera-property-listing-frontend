'use client';

import { useEffect, useRef, useState } from 'react';
import axios from 'axios';
import { createEnquiry } from '@/services/enquiryService';
import { getProperties } from '@/services/propertyService';
import type { Property } from '@/types';

interface EnquiryFormProps {
  propertyId?: string;
  propertyTitle?: string;
  availableProperties?: Property[];
}

interface EnquiryFormValues {
  selectedPropertyId: string;
  name: string;
  email: string;
  phone: string;
  message: string;
}

type EnquiryFieldErrors = Partial<Record<keyof EnquiryFormValues, string>>;

const INDIAN_PHONE_REGEX = /^(?:\+91[\s-]?|91[\s-]?)?[6-9]\d{9}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateEnquiryFields(
  values: EnquiryFormValues,
  requireSelector: boolean
): EnquiryFieldErrors {
  const errors: EnquiryFieldErrors = {};

  if (requireSelector && !values.selectedPropertyId) {
    errors.selectedPropertyId = 'Please select a property.';
  }

  if (values.name.trim().length < 2) {
    errors.name = 'Full name must be at least 2 characters.';
  }

  if (!EMAIL_REGEX.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!INDIAN_PHONE_REGEX.test(values.phone.trim())) {
    errors.phone =
      'Please enter a valid 10-digit Indian mobile number (e.g. 9876543210 or +91 9876543210).';
  }

  const trimmedMessage = values.message.trim();
  if (trimmedMessage.length < 10) {
    errors.message = 'Message must be at least 10 characters.';
  } else if (trimmedMessage.length > 1000) {
    errors.message = 'Message cannot exceed 1000 characters.';
  }

  return errors;
}

export default function EnquiryForm({
  propertyId,
  propertyTitle,
  availableProperties,
}: EnquiryFormProps) {
  const needsPropertySelector = !propertyId;
  const hasProvidedOptions = availableProperties !== undefined;

  const [fetchedOptions, setFetchedOptions] = useState<Property[]>([]);
  const propertyOptions = availableProperties ?? fetchedOptions;

  const [values, setValues] = useState<EnquiryFormValues>({
    selectedPropertyId: propertyId ?? availableProperties?.[0]?._id ?? '',
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [fieldErrors, setFieldErrors] = useState<EnquiryFieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitSuccess, setSubmitSuccess] = useState<string | null>(null);
  const submittingRef = useRef(false);

  useEffect(() => {
    if (!needsPropertySelector || hasProvidedOptions) {
      return;
    }

    let active = true;
    void getProperties({ limit: 20, sort: 'newest' })
      .then((res) => {
        if (!active) return;
        setFetchedOptions(res.data);
        if (res.data.length > 0) {
          setValues((prev) => ({
            ...prev,
            selectedPropertyId: prev.selectedPropertyId || res.data[0]._id,
          }));
        }
      })
      .catch(() => {
        // Keep selector empty if API is unavailable
      });

    return () => {
      active = false;
    };
  }, [needsPropertySelector, hasProvidedOptions]);

  const updateField = (field: keyof EnquiryFormValues, nextValue: string) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitError) {
      setSubmitError(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submittingRef.current) {
      return;
    }

    setSubmitError(null);
    setSubmitSuccess(null);

    const effectivePropertyId = propertyId ?? values.selectedPropertyId;
    const errors = validateEnquiryFields(
      { ...values, selectedPropertyId: effectivePropertyId },
      needsPropertySelector
    );

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    submittingRef.current = true;
    setSubmitting(true);

    try {
      await createEnquiry({
        propertyId: effectivePropertyId,
        name: values.name.trim(),
        email: values.email.trim(),
        phone: values.phone.trim(),
        message: values.message.trim(),
      });

      setValues((prev) => ({
        selectedPropertyId: propertyId ?? prev.selectedPropertyId,
        name: '',
        email: '',
        phone: '',
        message: '',
      }));
      setFieldErrors({});
      setSubmitSuccess(
        'Your enquiry has been submitted. Our property team has received your details.'
      );
    } catch (error: unknown) {
      let friendlyMessage =
        'Unable to submit your enquiry right now. Please try again later.';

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

  return (
    <form
      onSubmit={(e) => void handleSubmit(e)}
      noValidate
      className="space-y-4"
    >
      {submitSuccess && (
        <div
          role="status"
          className="rounded-xl border border-[#d6c2b6] bg-[#faf4f0] px-4 py-3 text-sm font-medium text-[#6e3b22]"
        >
          {submitSuccess}
        </div>
      )}

      {submitError && (
        <div
          role="alert"
          className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800"
        >
          {submitError}
        </div>
      )}

      {needsPropertySelector && (
        <div>
          <label
            htmlFor="enquiry-property"
            className="block text-xs font-semibold text-[#3a3935]"
          >
            Select Property *
          </label>
          <select
            id="enquiry-property"
            value={values.selectedPropertyId}
            onChange={(e) => updateField('selectedPropertyId', e.target.value)}
            aria-invalid={Boolean(fieldErrors.selectedPropertyId)}
            className="mt-1.5 w-full rounded-xl border border-[#dedad0] bg-white px-3.5 py-2.5 text-sm text-[#1a1a18] focus:border-[#b56b45] focus:ring-2 focus:ring-[#b56b45]/15 focus:outline-none"
          >
            {propertyOptions.length === 0 && (
              <option value="">No active properties available</option>
            )}
            {propertyOptions.map((item) => (
              <option key={item._id} value={item._id}>
                {item.title} — {item.locality}, {item.city}
              </option>
            ))}
          </select>
          {fieldErrors.selectedPropertyId && (
            <p className="mt-1 text-xs text-rose-700">
              {fieldErrors.selectedPropertyId}
            </p>
          )}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="enquiry-name"
            className="block text-xs font-semibold text-[#3a3935]"
          >
            Full Name *
          </label>
          <input
            id="enquiry-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={values.name}
            onChange={(e) => updateField('name', e.target.value)}
            aria-invalid={Boolean(fieldErrors.name)}
            placeholder="Enter your full name"
            className="mt-1.5 w-full rounded-xl border border-[#dedad0] bg-white px-3.5 py-2.5 text-sm text-[#1a1a18] placeholder-[#8a8882] focus:border-[#b56b45] focus:ring-2 focus:ring-[#b56b45]/15 focus:outline-none"
          />
          {fieldErrors.name && (
            <p className="mt-1 text-xs text-rose-700">{fieldErrors.name}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="enquiry-email"
            className="block text-xs font-semibold text-[#3a3935]"
          >
            Email Address *
          </label>
          <input
            id="enquiry-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={values.email}
            onChange={(e) => updateField('email', e.target.value)}
            aria-invalid={Boolean(fieldErrors.email)}
            placeholder="you@example.com"
            className="mt-1.5 w-full rounded-xl border border-[#dedad0] bg-white px-3.5 py-2.5 text-sm text-[#1a1a18] placeholder-[#8a8882] focus:border-[#b56b45] focus:ring-2 focus:ring-[#b56b45]/15 focus:outline-none"
          />
          {fieldErrors.email && (
            <p className="mt-1 text-xs text-rose-700">{fieldErrors.email}</p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="enquiry-phone"
          className="block text-xs font-semibold text-[#3a3935]"
        >
          Mobile Number *
        </label>
        <input
          id="enquiry-phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          required
          value={values.phone}
          onChange={(e) => updateField('phone', e.target.value)}
          aria-invalid={Boolean(fieldErrors.phone)}
          placeholder="e.g. 9876543210 or +91 9876543210"
          className="mt-1.5 w-full rounded-xl border border-[#dedad0] bg-white px-3.5 py-2.5 text-sm text-[#1a1a18] placeholder-[#8a8882] focus:border-[#b56b45] focus:ring-2 focus:ring-[#b56b45]/15 focus:outline-none"
        />
        {fieldErrors.phone && (
          <p className="mt-1 text-xs text-rose-700">{fieldErrors.phone}</p>
        )}
      </div>

      <div>
        <label
          htmlFor="enquiry-message"
          className="block text-xs font-semibold text-[#3a3935]"
        >
          Message *
        </label>
        <textarea
          id="enquiry-message"
          name="message"
          rows={4}
          required
          value={values.message}
          onChange={(e) => updateField('message', e.target.value)}
          aria-invalid={Boolean(fieldErrors.message)}
          placeholder={
            propertyTitle
              ? `I am interested in ${propertyTitle}. Please share more details.`
              : 'I am interested in this property. Please contact me.'
          }
          className="mt-1.5 w-full rounded-xl border border-[#dedad0] bg-white px-3.5 py-2.5 text-sm text-[#1a1a18] placeholder-[#8a8882] focus:border-[#b56b45] focus:ring-2 focus:ring-[#b56b45]/15 focus:outline-none"
        />
        {fieldErrors.message && (
          <p className="mt-1 text-xs text-rose-700">{fieldErrors.message}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full rounded-md bg-[#b56b45] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#9f5b38] disabled:cursor-not-allowed disabled:opacity-55 sm:w-auto"
      >
        {submitting ? 'Submitting Enquiry...' : 'Submit Enquiry'}
      </button>
    </form>
  );
}
