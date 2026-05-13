interface Props {
  message?: string;
  onRetry?: () => void;
}

export const ErrorMessage = ({ message = 'Something went wrong.', onRetry }: Props) => {
  return (
    <div
      role="alert"
      className="rounded-lg border border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-900/20 p-6 text-center"
    >
      <p className="text-sm font-medium text-red-700 dark:text-red-400">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="mt-3 rounded-md bg-red-600 px-4 py-2 text-sm text-white hover:bg-red-700 transition-colors active:scale-95"
        >
          Try Again
        </button>
      )}
    </div>
  );
};
