import clsx from 'clsx';

type Variant = 'green' | 'red' | 'blue' | 'gray' | 'yellow';

interface Props {
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
}

const styles: Record<Variant, string> = {
  green: 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400',
  red:   'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-400',
  blue:  'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-400',
  gray:  'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300',
  yellow:'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-400',
};

export const Badge = ({ children, variant = 'gray', className }: Props) => {
  return (
    <span
      className={clsx(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium',
        styles[variant],
        className
      )}
    >
      {children}
    </span>
  );
};
