import { useWatchlist } from '../context/WatchlistContext';
import MovieCard from './MovieCard';
import SkeletonCard from './SkeletonCard';

export default function MovieGrid({
  movies = [],
  loading = false,
  skeletonCount = 12,
  className = '',
}) {
  const { preferences } = useWatchlist();
  const isCompact = preferences?.density === 'compact';

  const gridCols = isCompact
    ? 'grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3.5 sm:gap-4'
    : 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-5';

  if (loading) {
    return (
      <div className={`grid ${gridCols} ${className}`} aria-label="Loading movies">
        {Array.from({ length: skeletonCount }).map((_, idx) => (
          <SkeletonCard key={idx} />
        ))}
      </div>
    );
  }

  return (
    <div className={`grid ${gridCols} ${className}`}>
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  );
}
