import { Loader2 } from 'lucide-react';

export default function LoadingSpinner({
  label = 'Loading movies...',
  fullPage = false,
  size = 'md',
}) {
  const iconSize = size === 'sm' ? 'h-5 w-5' : size === 'lg' ? 'h-10 w-10' : 'h-7 w-7';

  return (
    <div
      className={`flex flex-col items-center justify-center gap-3 text-zinc-400 ${
        fullPage ? 'min-h-[60vh]' : 'py-14'
      }`}
      role="status"
      aria-live="polite"
    >
      <div className="relative flex items-center justify-center">
        <div
          className="absolute inset-0 rounded-full blur-xl opacity-40 accent-gradient"
          aria-hidden="true"
        />
        <Loader2
          className={`${iconSize} animate-spin text-violet-400 relative`}
          aria-hidden="true"
        />
      </div>
      {label && <p className="text-sm font-medium tracking-wide">{label}</p>}
    </div>
  );
}
