import { memo } from 'react';
import clsx from 'clsx';

// ── Types ─────────────────────────────────────────────────────────────────────

interface Props {
  /** Matches the `id` of the child input / select / textarea */
  htmlFor: string;
  label: string;
  required?: boolean;
  error?: string;
  /** 'full' = sm:col-span-2, 'half' = default single column */
  colSpan?: 'full' | 'half';
  className?: string;
  children: React.ReactNode;
}

// ── Component ─────────────────────────────────────────────────────────────────

export const FormField = memo(({
  htmlFor,
  label,
  required = false,
  error,
  colSpan = 'half',
  className,
  children,
}: Props) => (
  <div className={clsx(colSpan === 'full' && 'sm:col-span-2', className)}>
    <label
      htmlFor={htmlFor}
      className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300"
    >
      {label}
      {required && (
        <span className="ml-0.5 text-red-500" aria-hidden="true">*</span>
      )}
    </label>

    {children}

    {error && (
      <p role="alert" className="mt-1 text-xs text-red-600 dark:text-red-400">
        {error}
      </p>
    )}
  </div>
));

FormField.displayName = 'FormField';
