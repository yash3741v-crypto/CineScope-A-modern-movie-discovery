import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, Film, Trash2 } from 'lucide-react';
import { useWatchlist } from '../context/WatchlistContext';
import { getPosterUrl, getYear } from '../utils/helpers';
import RatingBadge from '../components/RatingBadge';
import EmptyState from '../components/EmptyState';

function WatchlistCard({ movie, onRemove }) {
  const [imageFailed, setImageFailed] = useState(false);
  const posterUrl = !imageFailed ? getPosterUrl(movie.poster_path, 'w500') : null;

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/8 bg-[#0f0f17] transition-all duration-300 hover:-translate-y-1 hover:border-violet-500/45 hover:shadow-xl hover:shadow-violet-950/35">
      <Link
        to={`/movie/${movie.id}`}
        className="flex flex-1 flex-col focus:outline-none accent-ring rounded-2xl"
      >
        <div className="relative aspect-[2/3] w-full overflow-hidden bg-[#151521]">
          {posterUrl ? (
            <img
              src={posterUrl}
              alt={`${movie.title} poster`}
              loading="lazy"
              onError={() => setImageFailed(true)}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#1b1b2d] to-[#0f0f17] p-4 text-center text-zinc-500">
              <Film className="h-10 w-10" aria-hidden="true" />
              <span className="text-xs font-medium text-zinc-400">
                {movie.title}
              </span>
            </div>
          )}

          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/75 via-black/30 to-transparent"
            aria-hidden="true"
          />

          <div className="absolute inset-x-2.5 top-2.5 flex items-center justify-between">
            <RatingBadge rating={movie.vote_average} size="sm" />
            <button
              type="button"
              onClick={(event) => {
                event.preventDefault();
                event.stopPropagation();
                onRemove(movie.id, movie.title);
              }}
              aria-label={`Remove ${movie.title} from watchlist`}
              title="Remove from watchlist"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-black/65 text-zinc-200 backdrop-blur-md transition hover:border-rose-400/60 hover:bg-rose-600/85 hover:text-white cursor-pointer"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="flex flex-1 flex-col justify-between p-3.5">
          <h3 className="line-clamp-1 font-display text-sm sm:text-[15px] font-semibold text-white group-hover:text-violet-300 transition-colors">
            {movie.title}
          </h3>
          <p className="mt-1 text-xs text-zinc-400">{getYear(movie.release_date)}</p>
        </div>
      </Link>
    </article>
  );
}

export default function Watchlist() {
  const { watchlist, removeFromWatchlist, clearWatchlist } = useWatchlist();
  const [sortBy, setSortBy] = useState('added');
  const [confirmClear, setConfirmClear] = useState(false);

  const sortedWatchlist = useMemo(() => {
    const items = [...watchlist];
    switch (sortBy) {
      case 'rating':
        return items.sort((a, b) => (b.vote_average || 0) - (a.vote_average || 0));
      case 'year':
        return items.sort((a, b) =>
          (b.release_date || '').localeCompare(a.release_date || '')
        );
      case 'title':
        return items.sort((a, b) => (a.title || '').localeCompare(b.title || ''));
      case 'added':
      default:
        return items.sort((a, b) =>
          (b.addedAt || '').localeCompare(a.addedAt || '')
        );
    }
  }, [watchlist, sortBy]);

  return (
    <div className="mx-auto max-w-7xl px-4 pb-16 pt-24 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-violet-400">
            Personal Library
          </p>
          <h1 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-white">
            My Watchlist
          </h1>
          <p className="mt-1.5 text-sm text-zinc-400">
            {watchlist.length === 0
              ? 'Save movies to keep track of what you want to watch next.'
              : `${watchlist.length} saved movie${watchlist.length === 1 ? '' : 's'} • Saved locally in your browser`}
          </p>
        </div>

        {watchlist.length > 0 && (
          <div className="flex flex-wrap items-center gap-3">
            <select
              aria-label="Sort watchlist"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="rounded-xl border border-white/12 bg-[#0f0f17] px-3.5 py-2.5 text-sm text-white focus:border-violet-500 focus:outline-none"
            >
              <option value="added">Recently Added</option>
              <option value="rating">Highest Rated</option>
              <option value="year">Newest Release</option>
              <option value="title">Title (A–Z)</option>
            </select>

            {confirmClear ? (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    clearWatchlist();
                    setConfirmClear(false);
                  }}
                  className="rounded-xl bg-rose-600 px-3.5 py-2.5 text-xs font-semibold text-white transition hover:bg-rose-500 cursor-pointer"
                >
                  Confirm Clear
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmClear(false)}
                  className="rounded-xl border border-white/12 bg-white/5 px-3 py-2.5 text-xs font-medium text-zinc-300 hover:bg-white/10 cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmClear(true)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/12 bg-white/5 px-3.5 py-2.5 text-sm font-medium text-zinc-300 transition hover:border-rose-400/50 hover:bg-rose-500/15 hover:text-rose-200 cursor-pointer"
              >
                <Trash2 className="h-4 w-4" aria-hidden="true" />
                <span>Clear All</span>
              </button>
            )}
          </div>
        )}
      </div>

      {watchlist.length === 0 ? (
        <EmptyState
          icon={Bookmark}
          title="Your watchlist is empty"
          description="Tap the bookmark icon on any movie card or details page to build your personal list. Everything stays saved across refreshes."
          action={
            <Link
              to="/movies"
              className="inline-flex items-center gap-2 rounded-xl accent-btn px-6 py-3 text-sm font-semibold text-white"
            >
              Explore Movies
            </Link>
          }
        />
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 sm:gap-5">
          {sortedWatchlist.map((movie) => (
            <WatchlistCard
              key={movie.id}
              movie={movie}
              onRemove={removeFromWatchlist}
            />
          ))}
        </div>
      )}
    </div>
  );
}
