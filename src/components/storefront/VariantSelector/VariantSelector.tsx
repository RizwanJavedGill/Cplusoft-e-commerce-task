import clsx from 'clsx';
import type { VariantType, VariantPermutation } from '../../../types';
import { useVariantSelector } from './useVariantSelector';

interface Props {
  variantTypes: VariantType[];
  variants: VariantPermutation[];
  selected: Record<string, string>;
  onSelect: (typeName: string, value: string) => void;
}

export const VariantSelector = ({ variantTypes, variants, selected, onSelect }: Props) => {
  const { isValueAvailable } = useVariantSelector({ variants, selected });

  return (
    <div className="space-y-4">
      {variantTypes.map((vt) => (
        <fieldset key={vt.id}>
          <legend className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
            {vt.name}
            {selected[vt.name] && (
              <span className="ml-2 font-normal text-gray-500 dark:text-gray-400">
                — {selected[vt.name]}
              </span>
            )}
          </legend>
          <div className="flex flex-wrap gap-2" role="group" aria-label={`Select ${vt.name}`}>
            {vt.values.map((val) => {
              const available = isValueAvailable(vt.name, val);
              const isSelected = selected[vt.name] === val;
              return (
                <button
                  key={val}
                  type="button"
                  disabled={!available}
                  aria-pressed={isSelected}
                  aria-label={`${vt.name}: ${val}${!available ? ' (unavailable)' : ''}`}
                  onClick={() => onSelect(vt.name, val)}
                  className={clsx(
                    'rounded-lg border px-3.5 py-1.5 text-sm font-medium transition-all duration-150 active:scale-95',
                    isSelected
                      ? 'border-blue-600 bg-blue-600 text-white shadow-sm'
                      : available
                      ? 'border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:border-blue-400 dark:hover:border-blue-500 hover:text-blue-600 dark:hover:text-blue-400'
                      : 'border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50 text-gray-300 dark:text-gray-600 cursor-not-allowed line-through'
                  )}
                >
                  {val}
                </button>
              );
            })}
          </div>
        </fieldset>
      ))}
    </div>
  );
};
