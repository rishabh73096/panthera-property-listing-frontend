'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import axios from 'axios';
import Button from '@/components/common/Button';
import { FormInput, FormTextarea } from '@/components/common/FormInput';
import SearchableSelect from '@/components/common/SearchableSelect';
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
  const propertyOptions = useMemo(
    () => availableProperties ?? fetchedOptions,
    [availableProperties, fetchedOptions]
  );

  const searchableOptions = useMemo(
    () =>
      propertyOptions.map((item) => ({
        value: item._id,
        label: item.title,
        sublabel: `${item.locality}, ${item.city}`,
      })),
    [propertyOptions]
  );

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
          Thank You for Your Enquiry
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
          Send Another Enquiry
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

      {needsPropertySelector && (
        <SearchableSelect
          id="enquiry-property"
          label="Select Property"
          required
          options={searchableOptions}
          value={values.selectedPropertyId}
          onChange={(nextId) => updateField('selectedPropertyId', nextId)}
          placeholder="Choose a property..."
          searchPlaceholder="Search by property name, city, or locality..."
          error={fieldErrors.selectedPropertyId}
        />
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <FormInput
          id="enquiry-name"
          name="name"
          label="Full Name"
          type="text"
          autoComplete="name"
          required
          value={values.name}
          onChange={(e) => updateField('name', e.target.value)}
          placeholder="Enter your full name"
          error={fieldErrors.name}
        />

        <FormInput
          id="enquiry-email"
          name="email"
          label="Email Address"
          type="email"
          autoComplete="email"
          required
          value={values.email}
          onChange={(e) => updateField('email', e.target.value)}
          placeholder="you@example.com"
          error={fieldErrors.email}
        />
      </div>

      <FormInput
        id="enquiry-phone"
        name="phone"
        label="Mobile Number"
        type="tel"
        autoComplete="tel"
        required
        value={values.phone}
        onChange={(e) => updateField('phone', e.target.value)}
        placeholder="e.g. 9876543210 or +91 9876543210"
        error={fieldErrors.phone}
      />

      <FormTextarea
        id="enquiry-message"
        name="message"
        label="Message"
        rows={4}
        required
        value={values.message}
        onChange={(e) => updateField('message', e.target.value)}
        placeholder={
          propertyTitle
            ? `I am interested in ${propertyTitle}. Please share more details.`
            : 'I am interested in this property. Please contact me.'
        }
        error={fieldErrors.message}
      />

      <Button
        type="submit"
        variant="primary"
        size="lg"
        loading={submitting}
        className="w-full sm:w-auto"
      >
        {submitting ? 'Submitting Enquiry...' : 'Submit Enquiry'}
      </Button>
    </form>
  );
}
