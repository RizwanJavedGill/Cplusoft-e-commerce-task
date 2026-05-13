import { CATEGORIES } from '../../../types';
import type { Product } from '../../../types';
import type { ProductSchemaType } from '../../../validation/productSchema';
import { VariantManager } from '../VariantManager';
import { PermutationTable } from '../PermutationTable';
import { FormField, Button } from '@components';
import { useProductForm } from './useProductForm';

// ── Shared input className ────────────────────────────────────────────────────

const inputCls =
  'w-full rounded-lg border border-gray-300 dark:border-gray-600 px-3 py-2.5 text-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:border-violet-500 focus:outline-none focus:ring-1 focus:ring-violet-500 transition-colors';

// ── Section wrapper ───────────────────────────────────────────────────────────

const FormSection = ({
  title,
  hint,
  action,
  children,
}: {
  title: string;
  hint?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
}) => (
  <section
    aria-labelledby={`section-${title.toLowerCase().replace(/\s+/g, '-')}`}
    className="rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 p-6 shadow-sm"
  >
    <div className="mb-5 flex items-center justify-between">
      <div>
        <h2
          id={`section-${title.toLowerCase().replace(/\s+/g, '-')}`}
          className="text-base font-semibold text-gray-900 dark:text-gray-100"
        >
          {title}
        </h2>
        {hint && <p className="mt-0.5 text-xs text-gray-500 dark:text-gray-400">{hint}</p>}
      </div>
      {action}
    </div>
    {children}
  </section>
);

// ── Props ─────────────────────────────────────────────────────────────────────

interface Props {
  initialData?: Product;
  onSubmit: (data: ProductSchemaType) => Promise<void>;
  isSubmitting: boolean;
}

// ── Component ─────────────────────────────────────────────────────────────────

export const ProductForm = ({ initialData, onSubmit, isSubmitting }: Props) => {
  const {
    register,
    errors,
    watchedBasePrice,
    variantTypes,
    variants,
    setVariants,
    imageInputs,
    handleVariantTypesChange,
    handleFormSubmit,
    addImage,
    removeImage,
    updateImage,
  } = useProductForm({ initialData, onSubmit });

  return (
    <form onSubmit={handleFormSubmit} noValidate className="space-y-8">

      {/* ── Basic Information ── */}
      <FormSection title="Basic Information">
        <div className="grid gap-5 sm:grid-cols-2">

          <FormField htmlFor="field-title" label="Title" required error={errors.title?.message} colSpan="full">
            <input
              id="field-title"
              {...register('title')}
              type="text"
              placeholder="Product title"
              className={inputCls}
              autoComplete="off"
            />
          </FormField>

          <FormField htmlFor="field-description" label="Description" required error={errors.description?.message} colSpan="full">
            <textarea
              id="field-description"
              {...register('description')}
              rows={4}
              placeholder="Product description"
              className={`${inputCls} resize-none`}
            />
          </FormField>

          <FormField htmlFor="field-category" label="Category" required error={errors.category?.message}>
            <select id="field-category" {...register('category')} className={inputCls}>
              <option value="">Select a category</option>
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </FormField>

          <FormField htmlFor="field-base-price" label="Base Price" required error={errors.basePrice?.message}>
            <div className="relative">
              <span className="absolute inset-y-0 left-3 flex items-center text-sm text-gray-500 dark:text-gray-400" aria-hidden="true">
                $
              </span>
              <input
                id="field-base-price"
                {...register('basePrice')}
                type="number"
                min={0}
                step="0.01"
                placeholder="0.00"
                className={`${inputCls} pl-7`}
              />
            </div>
          </FormField>

          <FormField htmlFor="field-status" label="Status">
            <div id="field-status" role="radiogroup" aria-label="Product status" className="flex gap-4 pt-1">
              {(['active', 'inactive'] as const).map((s) => (
                <label key={s} className="flex cursor-pointer items-center gap-2">
                  <input
                    {...register('status')}
                    type="radio"
                    value={s}
                    className="h-4 w-4 border-gray-300 text-violet-600 focus:ring-violet-500 dark:border-gray-600"
                  />
                  <span className="text-sm capitalize text-gray-700 dark:text-gray-300">{s}</span>
                </label>
              ))}
            </div>
          </FormField>

        </div>
      </FormSection>

      {/* ── Images ── */}
      <FormSection
        title="Images"
        action={
          <button
            type="button"
            onClick={addImage}
            className="text-sm font-medium text-violet-600 dark:text-violet-400 hover:text-violet-800 dark:hover:text-violet-300 transition-colors"
          >
            + Add Image URL
          </button>
        }
      >
        <ul role="list" className="space-y-3">
          {imageInputs.map((url, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <div className="flex-1">
                <label htmlFor={`field-image-${idx}`} className="sr-only">
                  Image URL {idx + 1}
                </label>
                <input
                  id={`field-image-${idx}`}
                  type="url"
                  value={url}
                  onChange={(e) => updateImage(idx, e.target.value)}
                  placeholder="https://example.com/image.jpg"
                  className={inputCls}
                />
              </div>
              {url && (
                <img
                  src={url}
                  alt=""
                  aria-hidden="true"
                  className="h-10 w-10 rounded-md object-cover border border-gray-200 dark:border-gray-700"
                  onError={(e) => ((e.target as HTMLImageElement).style.display = 'none')}
                />
              )}
              {imageInputs.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeImage(idx)}
                  aria-label={`Remove image ${idx + 1}`}
                  className="rounded-md p-2 text-gray-400 dark:text-gray-500 hover:text-red-500 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30 transition-colors"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                    <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </button>
              )}
            </li>
          ))}
        </ul>
      </FormSection>

      {/* ── Variant Types ── */}
      <FormSection
        title="Variant Types"
        hint="Define options like Size, Color. Combinations are auto-generated below."
      >
        <VariantManager variantTypes={variantTypes} onChange={handleVariantTypesChange} />
      </FormSection>

      {/* ── Variant Combinations ── */}
      {variantTypes.length > 0 && (
        <FormSection
          title="Variant Combinations"
          hint="Edit SKU, stock, and optional price override for each combination."
          action={
            <span className="text-sm text-gray-500 dark:text-gray-400">
              {variants.length} generated
            </span>
          }
        >
          <PermutationTable
            variants={variants}
            basePrice={watchedBasePrice || 0}
            onChange={setVariants}
          />
        </FormSection>
      )}

      {/* ── Actions ── */}
      <div className="flex items-center justify-end gap-3 border-t border-gray-200 dark:border-gray-700 pt-6">
        <Button type="submit" loading={isSubmitting} size="md">
          {isSubmitting ? 'Saving…' : initialData ? 'Update Product' : 'Create Product'}
        </Button>
      </div>

    </form>
  );
};
