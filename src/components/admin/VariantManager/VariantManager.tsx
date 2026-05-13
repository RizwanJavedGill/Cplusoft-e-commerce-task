import type { VariantType } from '../../../types';
import { useVariantManager } from './useVariantManager';

interface Props {
  variantTypes: VariantType[];
  onChange: (variantTypes: VariantType[]) => void;
}

export const VariantManager = ({ variantTypes, onChange }: Props) => {
  const {
    newTypeName,
    setNewTypeName,
    valueInputs,
    setValueInput,
    addType,
    removeType,
    updateTypeName,
    addValue,
    removeValue,
  } = useVariantManager({ variantTypes, onChange });

  return (
    <div className="space-y-4">
      {/* Add new variant type */}
      <div className="flex gap-2">
        <input
          type="text"
          value={newTypeName}
          onChange={(e) => setNewTypeName(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addType())}
          placeholder='e.g. "Size", "Color"'
          className="flex-1 rounded-lg border border-gray-300 dark:border-gray-600 px-3 py-2 text-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
        />
        <button
          type="button"
          onClick={addType}
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 transition-colors"
        >
          Add Type
        </button>
      </div>

      {variantTypes.length === 0 && (
        <p className="text-sm text-gray-400 dark:text-gray-500 italic">
          No variant types defined. Add one above to enable size/color/etc. selection.
        </p>
      )}

      {/* Existing variant types */}
      {variantTypes.map((vt) => (
        <div key={vt.id} className="rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 p-4">
          <div className="mb-3 flex items-center gap-2">
            <input
              type="text"
              value={vt.name}
              onChange={(e) => updateTypeName(vt.id, e.target.value)}
              className="flex-1 rounded-md border border-gray-300 dark:border-gray-600 px-3 py-1.5 text-sm font-medium bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
            <button
              type="button"
              onClick={() => removeType(vt.id)}
              className="rounded-md p-1.5 text-gray-400 dark:text-gray-500 hover:bg-red-50 dark:hover:bg-red-900/30 hover:text-red-600 dark:hover:text-red-400 transition-colors"
              title="Remove variant type"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
            </button>
          </div>

          {/* Values (chips) */}
          <div className="mb-3 flex flex-wrap gap-2">
            {vt.values.map((val) => (
              <span
                key={val}
                className="flex items-center gap-1 rounded-full bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 px-3 py-1 text-sm text-gray-800 dark:text-gray-200"
              >
                {val}
                <button
                  type="button"
                  onClick={() => removeValue(vt.id, val)}
                  className="ml-1 text-gray-400 dark:text-gray-500 hover:text-red-600 dark:hover:text-red-400 transition-colors"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </button>
              </span>
            ))}
            {vt.values.length === 0 && (
              <span className="text-xs text-gray-400 dark:text-gray-500 italic">No values yet</span>
            )}
          </div>

          {/* Add value input */}
          <div className="flex gap-2">
            <input
              type="text"
              value={valueInputs[vt.id] ?? ''}
              onChange={(e) => setValueInput(vt.id, e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addValue(vt.id))}
              placeholder={`Add ${vt.name} value`}
              className="flex-1 rounded-md border border-gray-300 dark:border-gray-600 px-3 py-1.5 text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
            <button
              type="button"
              onClick={() => addValue(vt.id)}
              className="rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-3 py-1.5 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors"
            >
              Add
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};
