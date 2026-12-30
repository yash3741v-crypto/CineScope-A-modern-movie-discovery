import { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { LayoutGrid } from 'lucide-react';
import {
  discoverMovies,
  getGenres,
  isApiKeyConfigured,
} from '../services/tmdb';
import { useWatchlist } from '../context/WatchlistContext';
import { getYearOptions } from '../utils/helpers';
import GenreCard from '../components/GenreCard';
import MovieGrid from '../components/MovieGrid';
import Pagination from '../components/Pagination';
import ErrorMessage from '../components/ErrorMessage';
import EmptyState from '../components/EmptyState';
import ApiKeyNotice from '../components/ApiKeyNotice';

const SORT_OPTIONS = [
  { value: 'popularity.desc', label: 'Most Popular' },
  { value: 'vote_average.desc', label: 'Highest Rated' },
  { value: 'primary_release_date.desc', label: 'Newest First' },
  { value: 'revenue.desc', label: 'Highest Grossing' },
];

export default function Genres() {
  const { genreId } = useParams();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { preferences } = useWatchlist();
  const apiConfigured = isApiKeyConfigured();

  const [genres, setGenres] = useState([]);
  const [genresLoading, setGenresLoading] = useState(true);
  const [genresError, setGenresError] = useState(null);

  const [movies, setMovies] = useState([]);
  const [moviesLoading, setMoviesLoading] = useState(false);
  const [moviesError, setMoviesError] = useState(null);
  const [totalPages, setTotalPages] = useState(1);
  const [totalResults, setTotalResults] = useState(0);

  const sortBy = searchParams.get('sort') || 'popularity.desc';
  const year = searchParams.get('year') || '';
  const minRating = searchParams.get('rating') || '';
  const currentPage = Math.max(1, Number(searchParams.get('page')) || 1);

  const yearOptions = useMemo(() => getYearOptions(), []);

  const loadGenres = useCallback(
    async (signal) => {
      if (!apiConfigured) {
        setGenresLoading(false);
        return;
      }
      setGenresLoading(true);
      setGenresError(null);
      try {
        const res = await getGenres({ language: preferences.language, signal });
        setGenres(res?.genres || []);
      } catch (err) {
        if (!err?.isCancelled) {
          setGenresError(err);
        }
      } finally {
        if (!signal?.aborted) {
          setGenresLoading(false);
        }
      }
    },
    [apiConfigured, preferences.language]
  );

  useEffect(() => {
    const controller = new AbortController();
    loadGenres(controller.signal);
    return () => controller.abort();
  }, [loadGenres]);

  const activeGenre = useMemo(
    () => genres.find((g) => String(g.id) === String(genreId)) || null,
    [genres, genreId]
  );

  const loadGenreMovies = useCallback(
    async (signal) => {
      if (!apiConfigured || !genreId) {
        setMovies([]);
        return;
      }
      setMoviesLoading(true);
      setMoviesError(null);
      try {
        const data = await discoverMovies({
          genreId,
          page: currentPage,
          sortBy,
          year: year || undefined,
          minRating: minRating || undefined,
          language: preferences.language,
          includeAdult: preferences.includeAdult,
          signal,
        });
        setMovies(data?.results || []);
        setTotalPages(Math.min(data?.total_pages || 1, 500));
        setTotalResults(data?.total_results || 0);
      } catch (err) {
        if (!err?.isCancelled) {
          setMoviesError(err);
        }
      } finally {
        if (!signal?.aborted) {
          setMoviesLoading(false);
        }
      }
    },
    [
      apiConfigured,
      genreId,
      currentPage,
      sortBy,
      year,
      minRating,
      preferences.language,
      preferences.includeAdult,
    ]
  );

  useEffect(() => {
    const controller = new AbortController();
    loadGenreMovies(controller.signal);
    return () => controller.abort();
  }, [loadGenreMovies]);

  const updateParam = (updates) => {
    const next = new URLSearchParams(searchParams);
    Object.entries(updates).forEach(([k, v]) => {
      if (v === '' || v === null || v === undefined) next.delete(k);
      else next.set(k, String(v));
    });
    setSearchParams(next);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 pb-16 pt-24 sm:px-6 lg:px-8">
      <div className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-violet-400">
          Curated Categories
        </p>
        <h1 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-white">
          {activeGenre ? `${activeGenre.name} Movies` : 'Browse by Genre'}
        </h1>
        <p className="mt-1.5 text-sm text-zinc-400">
          {activeGenre
            ? `Explore ${totalResults.toLocaleString()} ${activeGenre.name.toLowerCase()} titles sorted and filtered to your taste.`
            : 'Select any genre below to explore movies, sort by rating or popularity, and discover hidden gems.'}
        </p>
      </div>

      {!apiConfigured ? (
        <ApiKeyNotice />
      ) : genresError ? (
        <ErrorMessage
          error={genresError}
          title="Could not load genres"
          onRetry={() => loadGenres()}
        />
      ) : (
        <>
          {/* Genre Selector Grid (compact pill strip when a genre is selected, full cards otherwise) */}
          {genreId ? (
            <div className="no-scrollbar mb-8 flex gap-2 overflow-x-auto pb-2">
              <button
                type="button"
                onClick={() => navigate('/genres')}
                className="shrink-0 rounded-full border border-white/12 bg-white/5 px-4 py-2 text-xs font-semibold text-zinc-300 transition hover:bg-white/10 hover:text-white cursor-pointer"
              >
                All Genres
              </button>
              {genres.map((g) => {
                const isActive = String(g.id) === String(genreId);
                return (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => navigate(`/genres/${g.id}`)}
                    className={`shrink-0 rounded-full border px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                      isActive
                        ? 'accent-btn border-transparent text-white'
                        : 'border-white/10 bg-[#0f0f17] text-zinc-300 hover:border-violet-500/45 hover:text-white'
                    }`}
                  >
                    {g.name}
                  </button>
                );
              })}
            </div>
          ) : genresLoading ? (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
              {Array.from({ length: 12 }).map((_, i) => (
                <div
                  key={i}
                  className="h-36 rounded-2xl border border-white/8 skeleton-shimmer"
                />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4 sm:gap-4">
              {genres.map((g) => (
                <GenreCard key={g.id} genre={g} />
              ))}
            </div>
          )}

          {/* Selected Genre Movie Results */}
          {genreId && (
            <div>
              {/* Filter Bar */}
              <div className="mb-7 grid grid-cols-1 gap-3 rounded-2xl border border-white/10 bg-[#0f0f17]/85 p-4 sm:grid-cols-3">
                <div>
                  <label
                    htmlFor="genre-sort"
                    className="mb-1 block text-[11px] font-medium text-zinc-400"
                  >
                    Sort By
                  </label>
                  <select
                    id="genre-sort"
                    value={sortBy}
                    onChange={(e) => updateParam({ sort: e.target.value, page: 1 })}
                    className="w-full rounded-xl border border-white/12 bg-[#08080f] px-3 py-2.5 text-sm text-white focus:border-violet-500 focus:outline-none"
                  >
                    {SORT_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="genre-year"
                    className="mb-1 block text-[11px] font-medium text-zinc-400"
                  >
                    Release Year
                  </label>
                  <select
                    id="genre-year"
                    value={year}
                    onChange={(e) => updateParam({ year: e.target.value, page: 1 })}
                    className="w-full rounded-xl border border-white/12 bg-[#08080f] px-3 py-2.5 text-sm text-white focus:border-violet-500 focus:outline-none"
                  >
                    <option value="">Any Year</option>
                    {yearOptions.map((y) => (
                      <option key={y} value={y}>
                        {y}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="genre-rating"
                    className="mb-1 block text-[11px] font-medium text-zinc-400"
                  >
                    Minimum Rating
                  </label>
                  <select
                    id="genre-rating"
                    value={minRating}
                    onChange={(e) => updateParam({ rating: e.target.value, page: 1 })}
                    className="w-full rounded-xl border border-white/12 bg-[#08080f] px-3 py-2.5 text-sm text-white focus:border-violet-500 focus:outline-none"
                  >
                    <option value="">Any Rating</option>
                    <option value="8">8.0+</option>
                    <option value="7">7.0+</option>
                    <option value="6">6.0+</option>
                  </select>
                </div>
              </div>

              {moviesError ? (
                <ErrorMessage
                  error={moviesError}
                  title="Could not load genre movies"
                  onRetry={() => loadGenreMovies()}
                />
              ) : moviesLoading ? (
                <MovieGrid loading skeletonCount={15} />
              ) : movies.length === 0 ? (
                <EmptyState
                  icon={LayoutGrid}
                  title="No movies match these filters"
                  description="Try clearing the year or rating filters to see more titles in this genre."
                  action={
                    <button
                      type="button"
                      onClick={() => setSearchParams({})}
                      className="rounded-xl accent-btn px-5 py-2.5 text-sm font-semibold text-white cursor-pointer"
                    >
                      Clear Filters
                    </button>
                  }
                />
              ) : (
                <>
                  <MovieGrid movies={movies} />
                  <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={(page) => updateParam({ page })}
                  />
                </>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
}
