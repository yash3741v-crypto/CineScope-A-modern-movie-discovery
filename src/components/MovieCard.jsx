import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Film } from 'lucide-react';
import { getPosterUrl, getYear } from '../utils/helpers';
import RatingBadge from './RatingBadge';
import WatchlistButton from './WatchlistButton';

export default function MovieCard({ movie, className = '' }) {
  const [imageFailed, setImageFailed] = useState(false);

  if (!movie?.id) return null;

  const posterUrl = !imageFailed ? getPosterUrl(movie.poster_path, 'w500') : null;
  const year = getYear(movie.release_date);

  return (
    <article
      className={`group relative flex flex-col overflow-hidden rounded-2xl border border-white/8 bg-[#0f0f17] transition-all duration-300 hover:-translate-y-1.5 hover:border-violet-500/45 hover:shadow-2xl hover:shadow-violet-950/40 ${className}`}
    >
      <Link
        to={`/movie/${movie.id}`}
        className="flex flex-1 flex-col focus:outline-none accent-ring rounded-2xl"
        aria-label={`View details for ${movie.title || 'movie'} (${year})`}
      >
        {/* Poster Container */}
        <div className="relative aspect-[2/3] w-full overflow-hidden bg-[#151521]">
          {posterUrl ? (
            <img
              src={posterUrl}
              alt={`${movie.title || 'Movie'} poster`}
              loading="lazy"
              decoding="async"
              onError={() => setImageFailed(true)}
              className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#1b1b2d] to-[#0f0f17] p-4 text-center text-zinc-500">
              <Film className="h-10 w-10 text-zinc-600" aria-hidden="true" />
              <span className="text-xs font-medium text-zinc-400 line-clamp-2">
                {movie.title || 'No Poster'}
              </span>
            </div>
          )}

          {/* Subtle gradient overlay for badge legibility & hover lift */}
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/70 via-black/25 to-transparent"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0f0f17] via-[#0f0f17]/40 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95"
            aria-hidden="true"
          />

          {/* Top badges */}
          <div className="absolute inset-x-2.5 top-2.5 flex items-center justify-between gap-2">
            <RatingBadge rating={movie.vote_average} size="sm" />
            <WatchlistButton movie={movie} variant="icon" size="sm" />
          </div>

          {/* Hover CTA hint */}
          <div className="pointer-events-none absolute inset-x-3 bottom-3 translate-y-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            <span className="inline-flex items-center rounded-lg bg-black/75 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-violet-300 backdrop-blur-md border border-violet-500/30">
              View Details
            </span>
          </div>
        </div>

        {/* Info */}
        <div className="flex flex-1 flex-col justify-between p-3.5">
          <h3 className="line-clamp-1 font-display text-sm sm:text-[15px] font-semibold text-white transition-colors group-hover:text-violet-300">
            {movie.title || 'Untitled Movie'}
          </h3>
          <div className="mt-1.5 flex items-center justify-between text-xs text-zinc-400">
            <span>{year}</span>
            {movie.original_language && (
              <span className="rounded bg-white/6 px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-zinc-300">
                {movie.original_language}
              </span>
            )}
          </div>
        </div>
      </Link>
    </article>
  );
}
