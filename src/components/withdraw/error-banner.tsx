interface ErrorBannerProps {
  message: string;
  showRetry: boolean;
  onRetry?: () => void;
}

export function ErrorBanner({ message, showRetry, onRetry }: ErrorBannerProps) {
  return (
    <div
      className="rounded-md border border-red-200 bg-red-50 p-3"
      role="alert"
    >
      <p className="text-sm text-red-700">{message}</p>
      {showRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-2 text-sm font-medium text-red-700 underline hover:text-red-900"
        >
          Retry
        </button>
      )}
    </div>
  );
}
