'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import { createProperty, updateProperty } from '@/services/propertyService';
import type {
  CreatePropertyPayload,
  FurnishingType,
  Property,
  PropertyStatus,
  PropertyType,
  UpdatePropertyPayload,
} from '@/types';

interface PropertyFormProps {
  mode: 'create' | 'edit';
  initialProperty?: Property;
}

interface FormValues {
  title: string;
  city: string;
  locality: string;
  bhk: string;
  price: string;
  area: string;
  status: PropertyStatus;
  propertyType: PropertyType;
  furnishing: FurnishingType | '';
  description: string;
  image: string;
  amenitiesText: string;
  isFeatured: boolean;
  isActive: boolean;
}

type FieldErrors = Partial<Record<keyof FormValues, string>>;

const STATUS_OPTIONS: PropertyStatus[] = ['Ready', 'Under Construction'];
const PROPERTY_TYPES: PropertyType[] = [
  'Apartment',
  'Villa',
  'Independent House',
  'Plot',
];
const FURNISHING_OPTIONS: FurnishingType[] = [
  'Furnished',
  'Semi-Furnished',
  'Unfurnished',
];

function buildInitialValues(property?: Property): FormValues {
  if (!property) {
    return {
      title: '',
      city: '',
      locality: '',
      bhk: '3',
      price: '',
      area: '',
      status: 'Ready',
      propertyType: 'Apartment',
      furnishing: 'Semi-Furnished',
      description: '',
      image: '',
      amenitiesText: '',
      isFeatured: false,
      isActive: true,
    };
  }

  return {
    title: property.title,
    city: property.city,
    locality: property.locality,
    bhk: String(property.bhk),
    price: String(property.price),
    area: String(property.area),
    status: property.status,
    propertyType: property.propertyType,
    furnishing: property.furnishing ?? '',
    description: property.description,
    image: property.image,
    amenitiesText: property.amenities.join(', '),
    isFeatured: property.isFeatured,
    isActive: property.isActive,
  };
}

function validateForm(values: FormValues): FieldErrors {
  const errors: FieldErrors = {};

  if (values.title.trim().length < 5 || values.title.trim().length > 150) {
    errors.title = 'Title must be between 5 and 150 characters.';
  }
  if (!values.city.trim()) {
    errors.city = 'City is required.';
  }
  if (!values.locality.trim()) {
    errors.locality = 'Locality is required.';
  }

  const bhkNum = Number(values.bhk);
  if (!Number.isInteger(bhkNum) || bhkNum < 1 || bhkNum > 10) {
    errors.bhk = 'BHK must be a whole number between 1 and 10.';
  }

  const priceNum = Number(values.price);
  if (!Number.isFinite(priceNum) || priceNum <= 0) {
    errors.price = 'Price must be greater than zero.';
  }

  const areaNum = Number(values.area);
  if (!Number.isFinite(areaNum) || areaNum <= 0) {
    errors.area = 'Area must be greater than zero.';
  }

  if (values.description.trim().length < 20) {
    errors.description = 'Description must be at least 20 characters.';
  }

  if (!values.image.trim()) {
    errors.image = 'Image URL is required.';
  }

  return errors;
}

export default function PropertyForm({
  mode,
  initialProperty,
}: PropertyFormProps) {
  const router = useRouter();
  const [values, setValues] = useState<FormValues>(() =>
    buildInitialValues(initialProperty)
  );
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const [apiSuccess, setApiSuccess] = useState<string | null>(null);

  const updateField = <K extends keyof FormValues>(
    field: K,
    nextValue: FormValues[K]
  ) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setApiError(null);
    setApiSuccess(null);

    const errors = validateForm(values);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    const amenities = values.amenitiesText
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean);

    const basePayload: CreatePropertyPayload = {
      title: values.title.trim(),
      city: values.city.trim(),
      locality: values.locality.trim(),
      bhk: Number(values.bhk),
      price: Number(values.price),
      area: Number(values.area),
      status: values.status,
      propertyType: values.propertyType,
      furnishing: values.furnishing || undefined,
      description: values.description.trim(),
      image: values.image.trim(),
      amenities,
      isFeatured: values.isFeatured,
    };

    setSubmitting(true);
    try {
      if (mode === 'create') {
        await createProperty(basePayload);
        setApiSuccess('Property created successfully. Redirecting...');
      } else if (initialProperty) {
        const updatePayload: UpdatePropertyPayload = {
          ...basePayload,
          isActive: values.isActive,
        };
        await updateProperty(initialProperty._id, updatePayload);
        setApiSuccess('Property updated successfully. Redirecting...');
      }

      router.push('/admin/properties');
      router.refresh();
    } catch (error: unknown) {
      let message = 'Unable to save property. Please verify your inputs.';
      if (axios.isAxiosError<{ message?: string }>(error)) {
        message = error.response?.data?.message || message;
      }
      setApiError(message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={(e) => void handleSubmit(e)}
      noValidate
      className="space-y-6 rounded-2xl border border-[#dce3db] bg-white p-6 sm:p-8"
    >
      {apiError && (
        <div
          role="alert"
          className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800"
        >
          {apiError}
        </div>
      )}

      {apiSuccess && (
        <div
          role="status"
          className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900"
        >
          {apiSuccess}
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label
            htmlFor="prop-title"
            className="block text-xs font-semibold text-[#3b5043]"
          >
            Property Title *
          </label>
          <input
            id="prop-title"
            type="text"
            value={values.title}
            onChange={(e) => updateField('title', e.target.value)}
            placeholder="e.g. Emerald Crest 3 BHK Sky Residence"
            className="mt-1.5 w-full rounded-xl border border-[#d4ddd2] px-3.5 py-2.5 text-sm text-[#112119] focus:border-[#14532d] focus:outline-none"
          />
          {fieldErrors.title && (
            <p className="mt-1 text-xs text-rose-700">{fieldErrors.title}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="prop-city"
            className="block text-xs font-semibold text-[#3b5043]"
          >
            City *
          </label>
          <input
            id="prop-city"
            type="text"
            value={values.city}
            onChange={(e) => updateField('city', e.target.value)}
            placeholder="e.g. Noida"
            className="mt-1.5 w-full rounded-xl border border-[#d4ddd2] px-3.5 py-2.5 text-sm text-[#112119] focus:border-[#14532d] focus:outline-none"
          />
          {fieldErrors.city && (
            <p className="mt-1 text-xs text-rose-700">{fieldErrors.city}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="prop-locality"
            className="block text-xs font-semibold text-[#3b5043]"
          >
            Locality *
          </label>
          <input
            id="prop-locality"
            type="text"
            value={values.locality}
            onChange={(e) => updateField('locality', e.target.value)}
            placeholder="e.g. Sector 150"
            className="mt-1.5 w-full rounded-xl border border-[#d4ddd2] px-3.5 py-2.5 text-sm text-[#112119] focus:border-[#14532d] focus:outline-none"
          />
          {fieldErrors.locality && (
            <p className="mt-1 text-xs text-rose-700">{fieldErrors.locality}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="prop-bhk"
            className="block text-xs font-semibold text-[#3b5043]"
          >
            BHK (1–10) *
          </label>
          <input
            id="prop-bhk"
            type="number"
            min={1}
            max={10}
            value={values.bhk}
            onChange={(e) => updateField('bhk', e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-[#d4ddd2] px-3.5 py-2.5 text-sm text-[#112119] focus:border-[#14532d] focus:outline-none"
          />
          {fieldErrors.bhk && (
            <p className="mt-1 text-xs text-rose-700">{fieldErrors.bhk}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="prop-price"
            className="block text-xs font-semibold text-[#3b5043]"
          >
            Price (INR) *
          </label>
          <input
            id="prop-price"
            type="number"
            min={1}
            value={values.price}
            onChange={(e) => updateField('price', e.target.value)}
            placeholder="e.g. 16500000"
            className="mt-1.5 w-full rounded-xl border border-[#d4ddd2] px-3.5 py-2.5 text-sm text-[#112119] focus:border-[#14532d] focus:outline-none"
          />
          {fieldErrors.price && (
            <p className="mt-1 text-xs text-rose-700">{fieldErrors.price}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="prop-area"
            className="block text-xs font-semibold text-[#3b5043]"
          >
            Area (sq. ft.) *
          </label>
          <input
            id="prop-area"
            type="number"
            min={1}
            value={values.area}
            onChange={(e) => updateField('area', e.target.value)}
            placeholder="e.g. 1890"
            className="mt-1.5 w-full rounded-xl border border-[#d4ddd2] px-3.5 py-2.5 text-sm text-[#112119] focus:border-[#14532d] focus:outline-none"
          />
          {fieldErrors.area && (
            <p className="mt-1 text-xs text-rose-700">{fieldErrors.area}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="prop-status"
            className="block text-xs font-semibold text-[#3b5043]"
          >
            Status *
          </label>
          <select
            id="prop-status"
            value={values.status}
            onChange={(e) =>
              updateField('status', e.target.value as PropertyStatus)
            }
            className="mt-1.5 w-full rounded-xl border border-[#d4ddd2] bg-white px-3.5 py-2.5 text-sm text-[#112119] focus:border-[#14532d] focus:outline-none"
          >
            {STATUS_OPTIONS.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="prop-type"
            className="block text-xs font-semibold text-[#3b5043]"
          >
            Property Type *
          </label>
          <select
            id="prop-type"
            value={values.propertyType}
            onChange={(e) =>
              updateField('propertyType', e.target.value as PropertyType)
            }
            className="mt-1.5 w-full rounded-xl border border-[#d4ddd2] bg-white px-3.5 py-2.5 text-sm text-[#112119] focus:border-[#14532d] focus:outline-none"
          >
            {PROPERTY_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="prop-furnishing"
            className="block text-xs font-semibold text-[#3b5043]"
          >
            Furnishing
          </label>
          <select
            id="prop-furnishing"
            value={values.furnishing}
            onChange={(e) =>
              updateField('furnishing', e.target.value as FurnishingType | '')
            }
            className="mt-1.5 w-full rounded-xl border border-[#d4ddd2] bg-white px-3.5 py-2.5 text-sm text-[#112119] focus:border-[#14532d] focus:outline-none"
          >
            <option value="">Select furnishing</option>
            {FURNISHING_OPTIONS.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="prop-image"
            className="block text-xs font-semibold text-[#3b5043]"
          >
            Image URL *
          </label>
          <input
            id="prop-image"
            type="url"
            value={values.image}
            onChange={(e) => updateField('image', e.target.value)}
            placeholder="https://images.unsplash.com/..."
            className="mt-1.5 w-full rounded-xl border border-[#d4ddd2] px-3.5 py-2.5 text-sm text-[#112119] focus:border-[#14532d] focus:outline-none"
          />
          {fieldErrors.image && (
            <p className="mt-1 text-xs text-rose-700">{fieldErrors.image}</p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="prop-amenities"
            className="block text-xs font-semibold text-[#3b5043]"
          >
            Amenities (comma-separated)
          </label>
          <input
            id="prop-amenities"
            type="text"
            value={values.amenitiesText}
            onChange={(e) => updateField('amenitiesText', e.target.value)}
            placeholder="Clubhouse, Swimming Pool, 24x7 Security, Covered Parking"
            className="mt-1.5 w-full rounded-xl border border-[#d4ddd2] px-3.5 py-2.5 text-sm text-[#112119] focus:border-[#14532d] focus:outline-none"
          />
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="prop-description"
            className="block text-xs font-semibold text-[#3b5043]"
          >
            Description (min 20 characters) *
          </label>
          <textarea
            id="prop-description"
            rows={4}
            value={values.description}
            onChange={(e) => updateField('description', e.target.value)}
            placeholder="Describe layout, location advantages, and key highlights..."
            className="mt-1.5 w-full rounded-xl border border-[#d4ddd2] px-3.5 py-2.5 text-sm text-[#112119] focus:border-[#14532d] focus:outline-none"
          />
          {fieldErrors.description && (
            <p className="mt-1 text-xs text-rose-700">
              {fieldErrors.description}
            </p>
          )}
        </div>
      </div>

      <div className="flex flex-wrap gap-4 border-t border-[#ebf0ea] pt-5">
        <label className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-[#e3eae1] bg-[#f8faf7] px-4 py-2.5 text-sm font-medium text-[#1b3a2b]">
          <input
            type="checkbox"
            checked={values.isFeatured}
            onChange={(e) => updateField('isFeatured', e.target.checked)}
            className="h-4 w-4 accent-[#14532d]"
          />
          Mark as Featured Property
        </label>

        {mode === 'edit' && (
          <label className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-[#e3eae1] bg-[#f8faf7] px-4 py-2.5 text-sm font-medium text-[#1b3a2b]">
            <input
              type="checkbox"
              checked={values.isActive}
              onChange={(e) => updateField('isActive', e.target.checked)}
              className="h-4 w-4 accent-[#14532d]"
            />
            Active Listing (visible publicly)
          </label>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-end gap-3 border-t border-[#ebf0ea] pt-5">
        <Link
          href="/admin/properties"
          className="rounded-xl border border-[#d4ddd2] bg-white px-4 py-2.5 text-sm font-semibold text-[#33483b] transition hover:bg-[#f5f7f3]"
        >
          Cancel
        </Link>
        <button
          type="submit"
          disabled={submitting}
          className="rounded-xl bg-[#14532d] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#166534] disabled:cursor-not-allowed disabled:opacity-55"
        >
          {submitting
            ? mode === 'create'
              ? 'Creating Property...'
              : 'Saving Changes...'
            : mode === 'create'
              ? 'Create Property'
              : 'Save Changes'}
        </button>
      </div>
    </form>
  );
}
