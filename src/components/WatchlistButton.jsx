import { Bookmark, Check } from 'lucide-react';
import { useWatchlist } from '../context/WatchlistContext';

export default function WatchlistButton({
  movie,
  variant = 'icon',
  className = '',
  size = 'md',
}) {
  const { isInWatchlist, toggleWatchlist } = useWatchlist();
  if (!movie?.id) return null;

  const saved = isInWatchlist(movie.id);

  const handleClick = (event) => {
    event.preventDefault();
    event.stopPropagation();
    toggleWatchlist(movie);
  };

  if (variant === 'icon') {
    const dim = size === 'sm' ? 'h-8 w-8' : 'h-9 w-9';
    return (
      <button
        type="button"
        onClick={handleClick}
        aria-label={
          saved
            ? `Remove ${movie.title || 'movie'} from watchlist`
            : `Add ${movie.title || 'movie'} to watchlist`
        }
        aria-pressed={saved}
        title={saved ? 'Remove from Watchlist' : 'Add to Watchlist'}
        className={`inline-flex ${dim} items-center justify-center rounded-full border backdrop-blur-md transition-all duration-200 accent-ring cursor-pointer ${
          saved
            ? 'border-violet-400/60 bg-violet-600/90 text-white shadow-lg shadow-violet-900/40'
            : 'border-white/15 bg-black/60 text-zinc-100 hover:border-violet-400/60 hover:bg-violet-600/80'
        } ${className}`}
      >
        {saved ? (
          <Check className="h-4 w-4" aria-hidden="true" />
        ) : (
          <Bookmark className="h-4 w-4" aria-hidden="true" />
        )}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-pressed={saved}
      className={`inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-all duration-200 accent-ring cursor-pointer ${
        saved
          ? 'border border-violet-400/50 bg-violet-600/20 text-violet-200 hover:bg-red-500/15 hover:border-red-400/50 hover:text-red-200'
          : 'border border-white/15 bg-white/8 text-white backdrop-blur-md hover:bg-white/15 hover:border-white/25'
      } ${className}`}
    >
      {saved ? (
        <>
          <Check className="h-4 w-4" aria-hidden="true" />
          <span>In Watchlist</span>
        </>
      ) : (
        <>
          <Bookmark className="h-4 w-4" aria-hidden="true" />
          <span>Add to Watchlist</span>
        </>
      )}
    </button>
  );
}
