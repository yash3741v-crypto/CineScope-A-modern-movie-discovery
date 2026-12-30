import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Building2,
  Calendar,
  Clock,
  Film,
  Globe,
  Play,
  Users,
} from 'lucide-react';
import {
  formatCurrency,
  formatDate,
  formatRuntime,
  getBackdropUrl,
  getLanguageName,
  getPosterUrl,
} from '../utils/helpers';
import RatingBadge from './RatingBadge';
import WatchlistButton from './WatchlistButton';

export default function MovieDetails({
  movie,
  crew = [],
  trailer,
  onWatchTrailer,
}) {
  const [posterFailed, setPosterFailed] = useState(false);

  if (!movie) return null;

  const backdropUrl = getBackdropUrl(movie.backdrop_path, 'original');
  const posterUrl = !posterFailed ? getPosterUrl(movie.poster_path, 'w500') : null;
  const directors = crew.filter((c) => c.job === 'Director').slice(0, 3);
  const writers = crew
    .filter((c) => c.department === 'Writing')
    .filter((v, i, arr) => arr.findIndex((x) => x.id === v.id) === i)
    .slice(0, 3);

  return (
    <div className="relative">
      {/* Backdrop Hero */}
      <div className="relative h-[44vh] min-h-[300px] max-h-[520px] w-full overflow-hidden bg-[#0a0a12]">
        {backdropUrl && (
          <img
            src={backdropUrl}
            alt=""
            aria-hidden="true"
            className="h-full w-full object-cover object-center opacity-70"
          />
        )}
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#07070b] via-[#07070b]/65 to-[#07070b]/55"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#07070b]/90 via-transparent to-[#07070b]/60"
          aria-hidden="true"
        />
      </div>

      {/* Foreground Content */}
      <div className="relative mx-auto -mt-52 max-w-7xl px-4 sm:-mt-60 sm:px-6 lg:px-8">
        <Link
          to="/movies"
          className="mb-6 inline-flex items-center gap-2 rounded-xl border border-white/12 bg-black/50 px-3.5 py-2 text-xs sm:text-sm font-medium text-zinc-200 backdrop-blur-md transition hover:border-violet-400/50 hover:text-white accent-ring"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Movies</span>
        </Link>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-10">
          {/* Poster Column */}
          <div className="md:col-span-4 lg:col-span-3">
            <div className="mx-auto w-56 sm:w-64 md:w-full overflow-hidden rounded-3xl border border-white/15 bg-[#12121d] shadow-2xl shadow-black/70">
              {posterUrl ? (
                <img
                  src={posterUrl}
                  alt={`${movie.title} poster`}
                  onError={() => setPosterFailed(true)}
                  className="aspect-[2/3] w-full object-cover"
                />
              ) : (
                <div className="flex aspect-[2/3] w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#1b1b2d] to-[#0f0f17] p-6 text-center text-zinc-500">
                  <Film className="h-12 w-12" aria-hidden="true" />
                  <span className="text-sm font-medium text-zinc-400">
                    No Poster Available
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Info Column */}
          <div className="md:col-span-8 lg:col-span-9 flex flex-col justify-end">
            <div className="flex flex-wrap items-center gap-2.5">
              <RatingBadge rating={movie.vote_average} size="lg" />
              {movie.vote_count > 0 && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-black/45 px-3 py-1.5 text-xs font-medium text-zinc-300 backdrop-blur-md">
                  <Users className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
                  {movie.vote_count.toLocaleString()} votes
                </span>
              )}
              {movie.status && (
                <span className="rounded-full border border-violet-500/30 bg-violet-500/15 px-3 py-1.5 text-xs font-semibold text-violet-200 backdrop-blur-md">
                  {movie.status}
                </span>
              )}
            </div>

            <h1 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
              {movie.title}
            </h1>

            {movie.tagline && (
              <p className="mt-2.5 text-base sm:text-lg italic text-violet-300/90">
                “{movie.tagline}”
              </p>
            )}

            {/* Quick Facts */}
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-zinc-300">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-violet-400" aria-hidden="true" />
                {formatDate(movie.release_date)}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-blue-400" aria-hidden="true" />
                {formatRuntime(movie.runtime)}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Globe className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                {getLanguageName(movie.original_language)}
              </span>
            </div>

            {/* Genres */}
            {movie.genres?.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-2">
                {movie.genres.map((genre) => (
                  <Link
                    key={genre.id}
                    to={`/genres/${genre.id}`}
                    className="rounded-full border border-white/12 bg-white/6 px-3.5 py-1.5 text-xs font-medium text-zinc-200 transition hover:border-violet-400/55 hover:bg-violet-500/15 hover:text-white accent-ring"
                  >
                    {genre.name}
                  </Link>
                ))}
              </div>
            )}

            {/* Action Buttons */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              {trailer ? (
                <button
                  type="button"
                  onClick={onWatchTrailer}
                  className="inline-flex items-center gap-2 rounded-xl accent-btn px-6 py-3 text-sm font-semibold text-white accent-ring cursor-pointer"
                >
                  <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                  <span>Watch Trailer</span>
                </button>
              ) : (
                <span className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-medium text-zinc-500 cursor-not-allowed">
                  <Play className="h-4 w-4" aria-hidden="true" />
                  <span>No Trailer Available</span>
                </span>
              )}
              <WatchlistButton movie={movie} variant="full" />
            </div>

            {/* Overview */}
            <div className="mt-8">
              <h2 className="font-display text-lg font-semibold text-white">
                Overview
              </h2>
              <p className="mt-2 max-w-3xl text-sm sm:text-base leading-relaxed text-zinc-300">
                {movie.overview || 'No synopsis available for this movie.'}
              </p>
            </div>

            {/* Crew Highlights */}
            {(directors.length > 0 || writers.length > 0) && (
              <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 max-w-2xl">
                {directors.length > 0 && (
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                      Director{directors.length > 1 ? 's' : ''}
                    </p>
                    <p className="mt-1 text-sm font-medium text-zinc-100">
                      {directors.map((d) => d.name).join(', ')}
                    </p>
                  </div>
                )}
                {writers.length > 0 && (
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                      Writing
                    </p>
                    <p className="mt-1 text-sm font-medium text-zinc-100">
                      {writers.map((w) => w.name).join(', ')}
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Metadata Strip */}
        <div className="mt-10 grid grid-cols-2 gap-4 rounded-3xl border border-white/8 bg-[#0f0f17]/80 p-5 sm:grid-cols-4 sm:p-6">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
              Original Language
            </p>
            <p className="mt-1 text-sm font-semibold text-white">
              {getLanguageName(movie.original_language)}
            </p>
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
              Budget
            </p>
            <p className="mt-1 text-sm font-semibold text-white">
              {formatCurrency(movie.budget)}
            </p>
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
              Revenue
            </p>
            <p className="mt-1 text-sm font-semibold text-white">
              {formatCurrency(movie.revenue)}
            </p>
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
              Release Date
            </p>
            <p className="mt-1 text-sm font-semibold text-white">
              {formatDate(movie.release_date)}
            </p>
          </div>
        </div>

        {/* Production Companies */}
        {movie.production_companies?.length > 0 && (
          <div className="mt-6 rounded-3xl border border-white/8 bg-[#0f0f17]/60 p-5 sm:p-6">
            <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-400">
              <Building2 className="h-4 w-4 text-violet-400" aria-hidden="true" />
              <span>Production Companies</span>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {movie.production_companies.map((company) => (
                <div
                  key={company.id}
                  className="inline-flex items-center gap-2.5 rounded-xl border border-white/8 bg-black/35 px-3.5 py-2 text-xs font-medium text-zinc-200"
                >
                  {company.logo_path && (
                    <img
                      src={`https://image.tmdb.org/t/p/w92${company.logo_path}`}
                      alt=""
                      className="h-4 max-w-16 object-contain brightness-0 invert opacity-80"
                      loading="lazy"
                    />
                  )}
                  <span>{company.name}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
