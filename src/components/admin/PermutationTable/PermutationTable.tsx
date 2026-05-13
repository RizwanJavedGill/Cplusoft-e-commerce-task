import type { VariantPermutation } from '../../../types';
import { formatOptions } from '../../../utils/variants';
import { usePermutationTable } from './usePermutationTable';

interface Props {
  variants: VariantPermutation[];
  basePrice: number;
  onChange: (variants: VariantPermutation[]) => void;
}

export const PermutationTable = ({ variants, basePrice, onChange }: Props) => {
  const { updateSku, updateStock, updatePriceOverride, clearPriceOverride, toggleEnabled } =
    usePermutationTable({ variants, onChange });

  if (variants.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-gray-300 dark:border-gray-600 p-8 text-center">
        <p className="text-sm text-gray-400 dark:text-gray-500">
          Variant combinations will appear here once you define variant types and values above.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-gray-200 dark:border-gray-700">
      <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700 text-sm">
        <thead className="bg-gray-50 dark:bg-gray-800">
          <tr>
            <th className="px-4 py-3 text-left font-semibold text-gray-600 dark:text-gray-300">Combination</th>
            <th className="px-4 py-3 text-left font-semibold text-gray-600 dark:text-gray-300">SKU</th>
            <th className="px-4 py-3 text-left font-semibold text-gray-600 dark:text-gray-300">Stock</th>
            <th className="px-4 py-3 text-left font-semibold text-gray-600 dark:text-gray-300">
              Price Override
              <span className="ml-1 text-xs font-normal text-gray-400 dark:text-gray-500">(base: ${basePrice})</span>
            </th>
            <th className="px-4 py-3 text-center font-semibold text-gray-600 dark:text-gray-300">Enabled</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100 dark:divide-gray-700 bg-white dark:bg-gray-900">
          {variants.map((v) => (
            <tr key={v.id} className={v.enabled ? '' : 'opacity-50 bg-gray-50 dark:bg-gray-800'}>
              <td className="px-4 py-3">
                <div className="flex flex-wrap gap-1">
                  {Object.entries(v.options).map(([k, val]) => (
                    <span
                      key={k}
                      className="rounded-full bg-blue-50 px-2 py-0.5 text-xs font-medium text-blue-700"
                    >
                      {k}: {val}
                    </span>
                  ))}
                </div>
                <p className="mt-1 text-xs text-gray-400 dark:text-gray-500">{formatOptions(v.options)}</p>
              </td>

              <td className="px-4 py-3">
                <input
                  type="text"
                  value={v.sku}
                  onChange={(e) => updateSku(v.id, e.target.value)}
                  className="w-36 rounded-md border border-gray-300 dark:border-gray-600 px-2 py-1 text-xs bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </td>

              <td className="px-4 py-3">
                <input
                  type="number"
                  min={0}
                  value={v.stock}
                  onChange={(e) => updateStock(v.id, e.target.value)}
                  className="w-20 rounded-md border border-gray-300 dark:border-gray-600 px-2 py-1 text-xs bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </td>

              <td className="px-4 py-3">
                <div className="flex items-center gap-1">
                  <span className="text-gray-400 dark:text-gray-500 text-xs">$</span>
                  <input
                    type="number"
                    min={0}
                    step="0.01"
                    value={v.priceOverride ?? ''}
                    placeholder={String(basePrice)}
                    onChange={(e) => updatePriceOverride(v.id, e.target.value)}
                    className="w-24 rounded-md border border-gray-300 dark:border-gray-600 px-2 py-1 text-xs bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                  {v.priceOverride !== null && (
                    <button
                      type="button"
                      onClick={() => clearPriceOverride(v.id)}
                      className="text-gray-400 dark:text-gray-500 hover:text-red-500 dark:hover:text-red-400 transition-colors"
                      title="Clear price override"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    </button>
                  )}
                </div>
              </td>

              <td className="px-4 py-3 text-center">
                <button
                  type="button"
                  role="switch"
                  aria-checked={v.enabled}
                  onClick={() => toggleEnabled(v.id, v.enabled)}
                  className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1 ${
                    v.enabled ? 'bg-blue-600' : 'bg-gray-300'
                  }`}
                >
                  <span
                    className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow transition-transform ${
                      v.enabled ? 'translate-x-4' : 'translate-x-1'
                    }`}
                  />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
