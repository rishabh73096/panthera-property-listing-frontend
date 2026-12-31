import type {
  InputHTMLAttributes,
  TextareaHTMLAttributes,
} from 'react';

interface FormInputProps extends InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: string;
  error?: string;
}

interface FormTextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  id: string;
  label: string;
  error?: string;
}

const CONTROL_BASE_CLASSES =
  'mt-1.5 w-full rounded-xl border border-[#dedad0] bg-white px-3.5 py-2.5 text-sm text-[#1a1a18] placeholder-[#8a8882] transition focus:border-[#b56b45] focus:ring-2 focus:ring-[#b56b45]/15 focus:outline-none';

export function FormInput({
  id,
  label,
  error,
  required,
  className = '',
  ...rest
}: FormInputProps) {
  return (
    <div className="min-w-0">
      <label
        htmlFor={id}
        className="block text-xs font-semibold text-[#3a3935]"
      >
        {label} {required ? '*' : ''}
      </label>
      <input
        id={id}
        required={required}
        aria-invalid={Boolean(error)}
        className={`${CONTROL_BASE_CLASSES} ${className}`}
        {...rest}
      />
      {error && <p className="mt-1 text-xs text-rose-700">{error}</p>}
    </div>
  );
}

export function FormTextarea({
  id,
  label,
  error,
  required,
  className = '',
  ...rest
}: FormTextareaProps) {
  return (
    <div className="min-w-0">
      <label
        htmlFor={id}
        className="block text-xs font-semibold text-[#3a3935]"
      >
        {label} {required ? '*' : ''}
      </label>
      <textarea
        id={id}
        required={required}
        aria-invalid={Boolean(error)}
        className={`${CONTROL_BASE_CLASSES} ${className}`}
        {...rest}
      />
      {error && <p className="mt-1 text-xs text-rose-700">{error}</p>}
    </div>
  );
}
