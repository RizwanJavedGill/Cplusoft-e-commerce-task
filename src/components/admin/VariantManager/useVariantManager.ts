import { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import type { VariantType } from '@/types';

interface UseVariantManagerProps {
  variantTypes: VariantType[];
  onChange: (variantTypes: VariantType[]) => void;
}

export const useVariantManager = ({ variantTypes, onChange }: UseVariantManagerProps) => {
  const [newTypeName, setNewTypeName] = useState('');
  const [valueInputs, setValueInputs] = useState<Record<string, string>>({});

  const addType = () => {
    const name = newTypeName.trim();
    if (!name) return;
    onChange([...variantTypes, { id: uuidv4(), name, values: [] }]);
    setNewTypeName('');
  };

  const removeType = (id: string) => onChange(variantTypes.filter((vt) => vt.id !== id));

  const updateTypeName = (id: string, name: string) =>
    onChange(variantTypes.map((vt) => (vt.id === id ? { ...vt, name } : vt)));

  const addValue = (typeId: string) => {
    const val = (valueInputs[typeId] ?? '').trim();
    if (!val) return;
    onChange(
      variantTypes.map((vt) =>
        vt.id === typeId && !vt.values.includes(val)
          ? { ...vt, values: [...vt.values, val] }
          : vt
      )
    );
    setValueInputs((prev) => ({ ...prev, [typeId]: '' }));
  };

  const removeValue = (typeId: string, val: string) =>
    onChange(
      variantTypes.map((vt) =>
        vt.id === typeId ? { ...vt, values: vt.values.filter((v) => v !== val) } : vt
      )
    );

  const setValueInput = (typeId: string, value: string) =>
    setValueInputs((prev) => ({ ...prev, [typeId]: value }));

  return { newTypeName, setNewTypeName, valueInputs, setValueInput, addType, removeType, updateTypeName, addValue, removeValue };
};
