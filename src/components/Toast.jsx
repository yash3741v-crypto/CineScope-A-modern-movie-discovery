import { Bookmark, CheckCircle2, Info, X } from 'lucide-react';
import { useWatchlist } from '../context/WatchlistContext';

export default function Toast() {
  const { toast, dismissToast } = useWatchlist();
  if (!toast) return null;

  const Icon =
    toast.type === 'success'
      ? CheckCircle2
      : toast.type === 'info'
        ? Info
        : Bookmark;

  const tone =
    toast.type === 'success'
      ? 'border-violet-500/45 bg-[#141225]/95 text-violet-100'
      : 'border-white/15 bg-[#12121b]/95 text-zinc-100';

  return (
    <div
      className="fixed bottom-5 right-5 z-50 max-w-sm toast-enter"
      role="status"
      aria-live="polite"
    >
      <div
        className={`flex items-center gap-3 rounded-2xl border px-4 py-3 shadow-2xl shadow-black/60 backdrop-blur-xl ${tone}`}
      >
        <Icon className="h-4 w-4 shrink-0 text-violet-400" aria-hidden="true" />
        <p className="text-sm font-medium leading-snug">{toast.message}</p>
        <button
          type="button"
          onClick={dismissToast}
          aria-label="Dismiss notification"
          className="ml-1 rounded-lg p-1 text-zinc-400 transition hover:bg-white/10 hover:text-white cursor-pointer"
        >
          <X className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
