import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, ChevronLeft, ChevronRight, Info, Sparkles } from 'lucide-react';
import { useWatchlist } from '../context/WatchlistContext';
import { getBackdropUrl, getYear } from '../utils/helpers';
import RatingBadge from './RatingBadge';
import WatchlistButton from './WatchlistButton';

export default function HeroSection({ movies = [], genreMap = {}, loading = false }) {
  const { preferences } = useWatchlist();
  const featuredList = movies.filter((m) => m?.backdrop_path).slice(0, 5);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
  }, [featuredList.length]);

  useEffect(() => {
    if (!preferences?.autoRotateHero || featuredList.length <= 1) return undefined;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % featuredList.length);
    }, 8000);
    return () => clearInterval(timer);
  }, [featuredList.length, preferences?.autoRotateHero]);

  if (loading) {
    return (
      <section
        className="relative h-[70vh] min-h-[520px] max-h-[760px] w-full overflow-hidden bg-[#0c0c14]"
        aria-label="Loading featured movie"
      >
        <div className="h-full w-full skeleton-shimmer" />
      </section>
    );
  }

  if (featuredList.length === 0) {
    return null;
  }

  const movie = featuredList[activeIndex] || featuredList[0];
  const backdropUrl = getBackdropUrl(movie.backdrop_path, 'original');
  const movieGenres = (movie.genre_ids || [])
    .map((id) => genreMap[id])
    .filter(Boolean)
    .slice(0, 3);

  const goPrev = () =>
    setActiveIndex((prev) => (prev - 1 + featuredList.length) % featuredList.length);
  const goNext = () =>
    setActiveIndex((prev) => (prev + 1) % featuredList.length);

  return (
    <section
      className="relative min-h-[540px] h-[78vh] max-h-[780px] w-full overflow-hidden"
      aria-label="Featured movies"
    >
      {/* Backdrop Image */}
      {backdropUrl && (
        <img
          key={movie.id}
          src={backdropUrl}
          alt={movie.title}
          className="absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-700"
        />
      )}

      {/* Layered Cinematic Gradients */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#07070b] via-[#07070b]/82 to-[#07070b]/25"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#07070b] via-transparent to-[#07070b]/60"
        aria-hidden="true"
      />
      <div
        className="absolute -left-24 bottom-0 h-96 w-96 rounded-full opacity-20 blur-3xl accent-gradient"
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-end px-4 pb-16 pt-24 sm:px-6 lg:px-8 lg:pb-20">
        <div className="max-w-2xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-violet-400/35 bg-violet-500/15 px-3 py-1 text-xs font-semibold tracking-wide text-violet-200 backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Featured This Week</span>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white drop-shadow-sm leading-[1.08]">
            {movie.title}
          </h1>

          {/* Meta row */}
          <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-zinc-200">
            <RatingBadge rating={movie.vote_average} size="md" />
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-black/40 px-3 py-1 text-xs font-medium backdrop-blur-md">
              <Calendar className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
              {getYear(movie.release_date)}
            </span>
            {movieGenres.map((genreName) => (
              <span
                key={genreName}
                className="rounded-full border border-white/12 bg-white/8 px-3 py-1 text-xs font-medium text-zinc-200 backdrop-blur-md"
              >
                {genreName}
              </span>
            ))}
          </div>

          {/* Overview */}
          <p className="mt-5 line-clamp-3 text-sm sm:text-base leading-relaxed text-zinc-300/95 max-w-xl">
            {movie.overview || 'Explore full movie details, cast, and trailers on CineScope.'}
          </p>

          {/* CTAs */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              to={`/movie/${movie.id}`}
              className="inline-flex items-center gap-2 rounded-xl accent-btn px-6 py-3 text-sm font-semibold text-white accent-ring"
            >
              <Info className="h-4 w-4" aria-hidden="true" />
              <span>View Details</span>
            </Link>
            <WatchlistButton movie={movie} variant="full" />
          </div>
        </div>

        {/* Slide Controls */}
        {featuredList.length > 1 && (
          <div className="mt-8 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2" role="tablist" aria-label="Featured slides">
              {featuredList.map((item, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Show featured movie ${index + 1}: ${item.title}`}
                    onClick={() => setActiveIndex(index)}
                    className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer accent-ring ${
                      isActive
                        ? 'w-10 accent-gradient'
                        : 'w-4 bg-white/30 hover:bg-white/55'
                    }`}
                  />
                );
              })}
            </div>

            <div className="hidden sm:flex items-center gap-2">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous featured movie"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/45 text-white backdrop-blur-md transition hover:border-violet-400/60 hover:bg-violet-600/30 accent-ring cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next featured movie"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/45 text-white backdrop-blur-md transition hover:border-violet-400/60 hover:bg-violet-600/30 accent-ring cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
