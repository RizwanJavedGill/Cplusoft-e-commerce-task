import * as yup from 'yup';

const variantTypeSchema = yup.object({
  id: yup.string().required(),
  name: yup.string().required('Variant type name is required'),
  values: yup
    .array()
    .of(yup.string().required('Value cannot be empty'))
    .min(1, 'At least one value is required')
    .required(),
});

const variantPermutationSchema = yup.object({
  id: yup.string().required(),
  sku: yup.string().required('SKU is required').trim(),
  options: yup.object().required(),
  stock: yup
    .number()
    .typeError('Stock must be a number')
    .min(0, 'Stock cannot be negative')
    .integer('Stock must be a whole number')
    .required('Stock is required'),
  priceOverride: yup
    .number()
    .typeError('Price must be a number')
    .min(0, 'Price cannot be negative')
    .nullable()
    .default(null),
  enabled: yup.boolean().required(),
});

export const productSchema = yup.object({
  title: yup
    .string()
    .required('Title is required')
    .min(3, 'Title must be at least 3 characters')
    .max(100, 'Title must be at most 100 characters'),
  description: yup
    .string()
    .required('Description is required')
    .min(10, 'Description must be at least 10 characters'),
  category: yup.string().required('Category is required'),
  basePrice: yup
    .number()
    .typeError('Base price must be a number')
    .required('Base price is required')
    .min(0.01, 'Price must be greater than 0'),
  status: yup.string().oneOf(['active', 'inactive']).required('Status is required'),
  images: yup.array().of(yup.string().url('Must be a valid URL').required()).required(),
  variantTypes: yup.array().of(variantTypeSchema).required(),
  variants: yup.array().of(variantPermutationSchema).required(),
});

export type ProductSchemaType = yup.InferType<typeof productSchema>;
