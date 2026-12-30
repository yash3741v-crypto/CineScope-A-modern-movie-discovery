import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import MovieCard from './MovieCard';
import SkeletonCard from './SkeletonCard';

export default function MovieCarousel({
  title,
  subtitle,
  movies = [],
  loading = false,
  viewAllTo,
  viewAllLabel = 'Explore all',
}) {
  const scrollerRef = useRef(null);

  const scrollByAmount = (direction) => {
    const container = scrollerRef.current;
    if (!container) return;
    const distance = Math.max(container.clientWidth * 0.78, 320);
    container.scrollBy({
      left: direction === 'left' ? -distance : distance,
      behavior: 'smooth',
    });
  };

  if (!loading && (!movies || movies.length === 0)) {
    return null;
  }

  return (
    <section className="relative" aria-label={title}>
      <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <span
              className="h-6 w-1 rounded-full accent-gradient"
              aria-hidden="true"
            />
            <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-white">
              {title}
            </h2>
          </div>
          {subtitle && (
            <p className="mt-1 pl-3.5 text-sm text-zinc-400">{subtitle}</p>
          )}
        </div>

        <div className="flex items-center gap-2">
          {viewAllTo && (
            <Link
              to={viewAllTo}
              className="mr-1 inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs sm:text-sm font-medium text-violet-300 transition hover:bg-violet-500/10 hover:text-violet-200 accent-ring"
            >
              <span>{viewAllLabel}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          )}
          <div className="hidden sm:flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => scrollByAmount('left')}
              aria-label={`Scroll ${title} left`}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-[#0f0f17] text-zinc-300 transition hover:border-violet-500/50 hover:text-white accent-ring cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollByAmount('right')}
              aria-label={`Scroll ${title} right`}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-[#0f0f17] text-zinc-300 transition hover:border-violet-500/50 hover:text-white accent-ring cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <div
        ref={scrollerRef}
        className="no-scrollbar flex gap-4 overflow-x-auto pb-3 pt-1 scroll-smooth snap-x snap-mandatory"
      >
        {loading
          ? Array.from({ length: 7 }).map((_, idx) => (
              <div
                key={idx}
                className="w-[162px] sm:w-[190px] md:w-[205px] shrink-0 snap-start"
              >
                <SkeletonCard />
              </div>
            ))
          : movies.map((movie) => (
              <div
                key={movie.id}
                className="w-[162px] sm:w-[190px] md:w-[205px] shrink-0 snap-start"
              >
                <MovieCard movie={movie} className="h-full" />
              </div>
            ))}
      </div>
    </section>
  );
}
