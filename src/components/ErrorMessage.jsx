import { AlertTriangle, RefreshCw } from 'lucide-react';
import ApiKeyNotice from './ApiKeyNotice';

export default function ErrorMessage({
  error,
  title = 'Unable to load content',
  onRetry,
}) {
  if (error?.isMissingKey) {
    return <ApiKeyNotice />;
  }

  const message =
    typeof error === 'string'
      ? error
      : error?.message || 'An unexpected error occurred. Please try again.';

  return (
    <div
      className="mx-auto max-w-xl rounded-2xl border border-rose-500/25 bg-rose-950/20 p-6 sm:p-8 text-center backdrop-blur-md"
      role="alert"
    >
      <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-rose-500/30 bg-rose-500/15 text-rose-400">
        <AlertTriangle className="h-6 w-6" aria-hidden="true" />
      </div>
      <h3 className="font-display text-lg font-semibold text-white">{title}</h3>
      <p className="mt-2 text-sm text-zinc-300 leading-relaxed">{message}</p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-6 inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/8 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/15 accent-ring cursor-pointer"
        >
          <RefreshCw className="h-4 w-4" aria-hidden="true" />
          <span>Try Again</span>
        </button>
      )}
    </div>
  );
}
