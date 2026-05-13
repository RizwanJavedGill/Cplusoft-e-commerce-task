import { useToastStore } from '@store';

export const useToaster = () => {
  const { toasts, dismiss } = useToastStore();
  return { toasts, dismiss };
};
