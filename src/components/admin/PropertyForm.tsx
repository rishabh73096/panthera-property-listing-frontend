'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import { useAdminToast } from '@/components/admin/AdminToast';
import Button from '@/components/common/Button';
import { FormInput, FormTextarea } from '@/components/common/FormInput';
import SearchableSelect from '@/components/common/SearchableSelect';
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
  metaTitle: string;
  metaDescription: string;
  slug: string;
  ogImage: string;
}

type FieldErrors = Partial<Record<keyof FormValues, string>>;

const STATUS_OPTIONS = [
  { value: 'Ready', label: 'Ready' },
  { value: 'Under Construction', label: 'Under Construction' },
];

const PROPERTY_TYPE_OPTIONS = [
  { value: 'Apartment', label: 'Apartment' },
  { value: 'Villa', label: 'Villa' },
  { value: 'Independent House', label: 'Independent House' },
  { value: 'Plot', label: 'Plot' },
];

const FURNISHING_OPTIONS = [
  { value: '', label: 'Select furnishing' },
  { value: 'Furnished', label: 'Furnished' },
  { value: 'Semi-Furnished', label: 'Semi-Furnished' },
  { value: 'Unfurnished', label: 'Unfurnished' },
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
      metaTitle: '',
      metaDescription: '',
      slug: '',
      ogImage: '',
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
    metaTitle: property.metaTitle ?? '',
    metaDescription: property.metaDescription ?? '',
    slug: property.slug ?? '',
    ogImage: property.ogImage ?? '',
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
  const { showToast } = useAdminToast();
  const [values, setValues] = useState<FormValues>(() =>
    buildInitialValues(initialProperty)
  );
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);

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
      metaTitle: values.metaTitle.trim(),
      metaDescription: values.metaDescription.trim(),
      slug: values.slug.trim().toLowerCase(),
      ogImage: values.ogImage.trim(),
    };

    setSubmitting(true);
    try {
      if (mode === 'create') {
        await createProperty(basePayload);
        showToast('Property created successfully.', 'success');
      } else if (initialProperty) {
        const updatePayload: UpdatePropertyPayload = {
          ...basePayload,
          isActive: values.isActive,
        };
        await updateProperty(initialProperty._id, updatePayload);
        showToast('Property updated successfully.', 'success');
      }

      router.push('/admin/properties');
      router.refresh();
    } catch (error: unknown) {
      let message = 'Unable to save property. Please verify your inputs.';
      if (axios.isAxiosError<{ message?: string }>(error)) {
        message = error.response?.data?.message || message;
      }
      setApiError(message);
      showToast(message, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={(e) => void handleSubmit(e)}
      noValidate
      className="w-full min-w-0 space-y-6 rounded-2xl border border-[#e6e2da] bg-white p-4 sm:p-8"
    >
      {apiError && (
        <div
          role="alert"
          className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800"
        >
          {apiError}
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <FormInput
            id="prop-title"
            label="Property Title"
            type="text"
            required
            value={values.title}
            onChange={(e) => updateField('title', e.target.value)}
            placeholder="e.g. Emerald Crest 3 BHK Sky Residence"
            error={fieldErrors.title}
          />
        </div>

        <FormInput
          id="prop-city"
          label="City"
          type="text"
          required
          value={values.city}
          onChange={(e) => updateField('city', e.target.value)}
          placeholder="e.g. Nagpur"
          error={fieldErrors.city}
        />

        <FormInput
          id="prop-locality"
          label="Locality"
          type="text"
          required
          value={values.locality}
          onChange={(e) => updateField('locality', e.target.value)}
          placeholder="e.g. Civil Lines"
          error={fieldErrors.locality}
        />

        <FormInput
          id="prop-bhk"
          label="BHK (1–10)"
          type="number"
          min={1}
          max={10}
          required
          value={values.bhk}
          onChange={(e) => updateField('bhk', e.target.value)}
          error={fieldErrors.bhk}
        />

        <FormInput
          id="prop-price"
          label="Price (INR)"
          type="number"
          min={1}
          required
          value={values.price}
          onChange={(e) => updateField('price', e.target.value)}
          placeholder="e.g. 16500000"
          error={fieldErrors.price}
        />

        <FormInput
          id="prop-area"
          label="Area (sq. ft.)"
          type="number"
          min={1}
          required
          value={values.area}
          onChange={(e) => updateField('area', e.target.value)}
          placeholder="e.g. 1890"
          error={fieldErrors.area}
        />

        <SearchableSelect
          id="prop-status"
          label="Status"
          required
          options={STATUS_OPTIONS}
          value={values.status}
          onChange={(val) => updateField('status', val as PropertyStatus)}
          searchPlaceholder="Search status..."
        />

        <SearchableSelect
          id="prop-type"
          label="Property Type"
          required
          options={PROPERTY_TYPE_OPTIONS}
          value={values.propertyType}
          onChange={(val) => updateField('propertyType', val as PropertyType)}
          searchPlaceholder="Search property type..."
        />

        <SearchableSelect
          id="prop-furnishing"
          label="Furnishing"
          options={FURNISHING_OPTIONS}
          value={values.furnishing}
          onChange={(val) =>
            updateField('furnishing', val as FurnishingType | '')
          }
          searchPlaceholder="Search furnishing..."
        />

        <div className="sm:col-span-2">
          <FormInput
            id="prop-image"
            label="Image URL"
            type="url"
            required
            value={values.image}
            onChange={(e) => updateField('image', e.target.value)}
            placeholder="https://images.unsplash.com/..."
            error={fieldErrors.image}
          />
        </div>

        <div className="sm:col-span-2">
          <FormInput
            id="prop-amenities"
            label="Amenities (comma-separated)"
            type="text"
            value={values.amenitiesText}
            onChange={(e) => updateField('amenitiesText', e.target.value)}
            placeholder="Clubhouse, Swimming Pool, 24x7 Security, Covered Parking"
          />
        </div>

        <div className="sm:col-span-2">
          <FormTextarea
            id="prop-description"
            label="Description (min 20 characters)"
            rows={4}
            required
            value={values.description}
            onChange={(e) => updateField('description', e.target.value)}
            placeholder="Describe layout, location advantages, and key highlights..."
            error={fieldErrors.description}
          />
        </div>
      </div>

      <div className="space-y-4 border-t border-[#efece5] pt-5">
        <div>
          <h3 className="text-sm font-semibold text-[#1a1a18]">
            SEO Management (Optional)
          </h3>
          <p className="text-xs text-[#6e6d68]">
            Customize search engine meta title, description, slug, and social
            share OG image.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <FormInput
            id="prop-meta-title"
            label="Meta Title"
            type="text"
            value={values.metaTitle}
            onChange={(e) => updateField('metaTitle', e.target.value)}
            placeholder="Leave blank to use property title"
          />

          <FormInput
            id="prop-slug"
            label="URL Slug"
            type="text"
            value={values.slug}
            onChange={(e) => updateField('slug', e.target.value)}
            placeholder="e.g. civil-lines-3-bhk-residence"
          />

          <div className="sm:col-span-2">
            <FormInput
              id="prop-og-image"
              label="OG Image URL"
              type="text"
              value={values.ogImage}
              onChange={(e) => updateField('ogImage', e.target.value)}
              placeholder="/og-image.jpg or https://..."
            />
          </div>

          <div className="sm:col-span-2">
            <FormTextarea
              id="prop-meta-description"
              label="Meta Description"
              rows={2}
              value={values.metaDescription}
              onChange={(e) => updateField('metaDescription', e.target.value)}
              placeholder="Concise summary for Google search and link previews..."
            />
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-4 border-t border-[#efece5] pt-5">
        <label className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-[#e6e2da] bg-[#faf9f6] px-4 py-2.5 text-sm font-medium text-[#2f2e2a]">
          <input
            type="checkbox"
            checked={values.isFeatured}
            onChange={(e) => updateField('isFeatured', e.target.checked)}
            className="h-4 w-4 accent-[#b56b45]"
          />
          Mark as Featured Property
        </label>

        {mode === 'edit' && (
          <label className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-[#e6e2da] bg-[#faf9f6] px-4 py-2.5 text-sm font-medium text-[#2f2e2a]">
            <input
              type="checkbox"
              checked={values.isActive}
              onChange={(e) => updateField('isActive', e.target.checked)}
              className="h-4 w-4 accent-[#b56b45]"
            />
            Active Listing (visible publicly)
          </label>
        )}
      </div>

      <div className="flex flex-col-reverse gap-3 border-t border-[#efece5] pt-5 sm:flex-row sm:items-center sm:justify-end">
        <Link
          href="/admin/properties"
          className="w-full rounded-md border border-[#dedad0] bg-white px-4 py-2.5 text-center text-sm font-semibold text-[#4a4945] transition hover:bg-[#faf9f6] sm:w-auto"
        >
          Cancel
        </Link>
        <Button
          type="submit"
          variant="primary"
          size="lg"
          loading={submitting}
          className="w-full sm:w-auto"
        >
          {submitting
            ? mode === 'create'
              ? 'Creating Property...'
              : 'Saving Changes...'
            : mode === 'create'
              ? 'Create Property'
              : 'Save Changes'}
        </Button>
      </div>
    </form>
  );
}
