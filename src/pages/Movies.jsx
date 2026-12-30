import { useCallback, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { RotateCcw, SlidersHorizontal } from 'lucide-react';
import {
  discoverMovies,
  getGenres,
  isApiKeyConfigured,
  searchMovies,
} from '../services/tmdb';
import { useWatchlist } from '../context/WatchlistContext';
import useDebounce from '../hooks/useDebounce';
import { getYearOptions } from '../utils/helpers';
import MovieGrid from '../components/MovieGrid';
import SearchBar from '../components/SearchBar';
import Pagination from '../components/Pagination';
import ErrorMessage from '../components/ErrorMessage';
import EmptyState from '../components/EmptyState';
import ApiKeyNotice from '../components/ApiKeyNotice';

const SORT_OPTIONS = [
  { value: 'popularity.desc', label: 'Most Popular' },
  { value: 'vote_average.desc', label: 'Highest Rated' },
  { value: 'primary_release_date.desc', label: 'Newest First' },
  { value: 'primary_release_date.asc', label: 'Oldest First' },
  { value: 'revenue.desc', label: 'Box Office Revenue' },
];

const RATING_OPTIONS = [
  { value: '', label: 'Any Rating' },
  { value: '8', label: '8.0+ Masterpiece' },
  { value: '7', label: '7.0+ Great' },
  { value: '6', label: '6.0+ Good' },
  { value: '5', label: '5.0+ Decent' },
];

export default function Movies() {
  const { preferences } = useWatchlist();
  const [searchParams, setSearchParams] = useSearchParams();
  const apiConfigured = isApiKeyConfigured();

  const initialQuery = searchParams.get('q') || '';
  const [queryInput, setQueryInput] = useState(initialQuery);
  const debouncedQuery = useDebounce(queryInput, 400);

  const selectedGenre = searchParams.get('genre') || '';
  const selectedSort = searchParams.get('sort') || 'popularity.desc';
  const selectedYear = searchParams.get('year') || '';
  const selectedRating = searchParams.get('rating') || '';
  const currentPage = Math.max(1, Number(searchParams.get('page')) || 1);

  const [genres, setGenres] = useState([]);
  const [movies, setMovies] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const yearOptions = useMemo(() => getYearOptions(), []);

  // Load genres list for filter dropdown
  useEffect(() => {
    if (!apiConfigured) return undefined;
    const controller = new AbortController();
    getGenres({ language: preferences.language, signal: controller.signal })
      .then((res) => setGenres(res?.genres || []))
      .catch(() => {});
    return () => controller.abort();
  }, [apiConfigured, preferences.language]);

  const updateParam = useCallback(
    (updates) => {
      const next = new URLSearchParams(searchParams);
      Object.entries(updates).forEach(([key, value]) => {
        if (value === '' || value === null || value === undefined) {
          next.delete(key);
        } else {
          next.set(key, String(value));
        }
      });
      setSearchParams(next, { replace: false });
    },
    [searchParams, setSearchParams]
  );

  // Sync URL `q` changes back to input when user clicks Reset or navigates externally
  useEffect(() => {
    const urlQ = searchParams.get('q') || '';
    if (urlQ === '' && debouncedQuery === '' && queryInput !== '') {
      return;
    }
    if (urlQ !== debouncedQuery.trim()) {
      setQueryInput(urlQ);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  // Sync debounced input to URL param `q`
  useEffect(() => {
    const currentQ = searchParams.get('q') || '';
    if (debouncedQuery.trim() !== currentQ) {
      updateParam({ q: debouncedQuery.trim(), page: 1 });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedQuery]);

  const fetchMoviesList = useCallback(
    async (signal) => {
      if (!apiConfigured) {
        setLoading(false);
        return;
      }

      setLoading(true);
      setError(null);

      try {
        const activeQuery = (searchParams.get('q') || '').trim();
        let data;

        if (activeQuery) {
          data = await searchMovies({
            query: activeQuery,
            page: currentPage,
            year: selectedYear || undefined,
            language: preferences.language,
            includeAdult: preferences.includeAdult,
            signal,
          });
        } else {
          data = await discoverMovies({
            page: currentPage,
            genreId: selectedGenre || undefined,
            sortBy: selectedSort,
            year: selectedYear || undefined,
            minRating: selectedRating || undefined,
            language: preferences.language,
            includeAdult: preferences.includeAdult,
            signal,
          });
        }

        let results = data?.results || [];
        // Apply client-side genre/rating refinements when searching by title
        if (activeQuery && selectedGenre) {
          results = results.filter((m) =>
            m.genre_ids?.includes(Number(selectedGenre))
          );
        }
        if (activeQuery && selectedRating) {
          results = results.filter(
            (m) => (m.vote_average || 0) >= Number(selectedRating)
          );
        }

        setMovies(results);
        setTotalPages(Math.min(data?.total_pages || 1, 500));
        setTotalResults(data?.total_results || 0);
      } catch (err) {
        if (!err?.isCancelled) {
          setError(err);
        }
      } finally {
        if (!signal?.aborted) {
          setLoading(false);
        }
      }
    },
    [
      apiConfigured,
      searchParams,
      currentPage,
      selectedGenre,
      selectedSort,
      selectedYear,
      selectedRating,
      preferences.language,
      preferences.includeAdult,
    ]
  );

  useEffect(() => {
    const controller = new AbortController();
    fetchMoviesList(controller.signal);
    return () => controller.abort();
  }, [fetchMoviesList]);

  const hasFilters = Boolean(
    queryInput || selectedGenre || selectedYear || selectedRating || selectedSort !== 'popularity.desc'
  );

  const resetFilters = () => {
    setQueryInput('');
    setSearchParams({});
  };

  const activeQuery = (searchParams.get('q') || '').trim();

  return (
    <div className="mx-auto max-w-7xl px-4 pb-16 pt-24 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-violet-400">
            Browse Catalog
          </p>
          <h1 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-white">
            {activeQuery ? `Results for “${activeQuery}”` : 'Discover Movies'}
          </h1>
          {!loading && !error && apiConfigured && (
            <p className="mt-1.5 text-sm text-zinc-400">
              {totalResults.toLocaleString()} titles available
              {totalPages > 1 ? ` • Page ${currentPage} of ${totalPages}` : ''}
            </p>
          )}
        </div>

        <div className="w-full lg:max-w-sm">
          <SearchBar
            value={queryInput}
            onChange={setQueryInput}
            onClear={() => {
              setQueryInput('');
              updateParam({ q: '', page: 1 });
            }}
            placeholder="Filter by movie title..."
            loading={loading && Boolean(queryInput)}
            inputId="movies-page-search"
          />
        </div>
      </div>

      {/* Filters Toolbar */}
      {apiConfigured && (
        <div className="mb-8 rounded-2xl border border-white/10 bg-[#0f0f17]/85 p-4 backdrop-blur-md">
          <div className="mb-3 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-300">
              <SlidersHorizontal className="h-3.5 w-3.5 text-violet-400" aria-hidden="true" />
              <span>Filters & Sorting</span>
            </div>
            {hasFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium text-violet-300 transition hover:bg-violet-500/15 hover:text-violet-200 cursor-pointer"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                Reset all
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {/* Genre */}
            <div>
              <label
                htmlFor="filter-genre"
                className="mb-1 block text-[11px] font-medium text-zinc-400"
              >
                Genre
              </label>
              <select
                id="filter-genre"
                value={selectedGenre}
                onChange={(e) => updateParam({ genre: e.target.value, page: 1 })}
                className="w-full rounded-xl border border-white/12 bg-[#08080f] px-3 py-2.5 text-sm text-white focus:border-violet-500 focus:outline-none"
              >
                <option value="">All Genres</option>
                {genres.map((g) => (
                  <option key={g.id} value={g.id}>
                    {g.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort By */}
            <div>
              <label
                htmlFor="filter-sort"
                className="mb-1 block text-[11px] font-medium text-zinc-400"
              >
                Sort By
              </label>
              <select
                id="filter-sort"
                value={selectedSort}
                disabled={Boolean(activeQuery)}
                onChange={(e) => updateParam({ sort: e.target.value, page: 1 })}
                className="w-full rounded-xl border border-white/12 bg-[#08080f] px-3 py-2.5 text-sm text-white focus:border-violet-500 focus:outline-none disabled:opacity-50"
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Release Year */}
            <div>
              <label
                htmlFor="filter-year"
                className="mb-1 block text-[11px] font-medium text-zinc-400"
              >
                Release Year
              </label>
              <select
                id="filter-year"
                value={selectedYear}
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

            {/* Rating */}
            <div>
              <label
                htmlFor="filter-rating"
                className="mb-1 block text-[11px] font-medium text-zinc-400"
              >
                Minimum Rating
              </label>
              <select
                id="filter-rating"
                value={selectedRating}
                onChange={(e) => updateParam({ rating: e.target.value, page: 1 })}
                className="w-full rounded-xl border border-white/12 bg-[#08080f] px-3 py-2.5 text-sm text-white focus:border-violet-500 focus:outline-none"
              >
                {RATING_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      )}

      {/* Results Area */}
      {!apiConfigured ? (
        <ApiKeyNotice />
      ) : error ? (
        <ErrorMessage
          error={error}
          title="Could not load movies"
          onRetry={() => fetchMoviesList()}
        />
      ) : loading ? (
        <MovieGrid loading skeletonCount={15} />
      ) : movies.length === 0 ? (
        <EmptyState
          title="No matching movies found"
          description="Try loosening your genre, rating, or release year filters, or search for a different title."
          action={
            hasFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="rounded-xl accent-btn px-5 py-2.5 text-sm font-semibold text-white cursor-pointer"
              >
                Reset Filters
              </button>
            )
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
  );
}
