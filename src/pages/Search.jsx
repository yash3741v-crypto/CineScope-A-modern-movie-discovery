import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search as SearchIcon, Sparkles } from 'lucide-react';
import { isApiKeyConfigured, searchMovies } from '../services/tmdb';
import { useWatchlist } from '../context/WatchlistContext';
import useDebounce from '../hooks/useDebounce';
import { getYearOptions } from '../utils/helpers';
import SearchBar from '../components/SearchBar';
import MovieGrid from '../components/MovieGrid';
import Pagination from '../components/Pagination';
import ErrorMessage from '../components/ErrorMessage';
import EmptyState from '../components/EmptyState';
import ApiKeyNotice from '../components/ApiKeyNotice';

const SUGGESTED_TERMS = [
  'Interstellar',
  'Inception',
  'Dune',
  'Spider-Man',
  'Oppenheimer',
  'The Dark Knight',
];

export default function Search() {
  const { preferences } = useWatchlist();
  const [searchParams, setSearchParams] = useSearchParams();
  const apiConfigured = isApiKeyConfigured();

  const urlQuery = searchParams.get('q') || '';
  const urlYear = searchParams.get('year') || '';
  const currentPage = Math.max(1, Number(searchParams.get('page')) || 1);

  const [inputValue, setInputValue] = useState(urlQuery);
  const debouncedQuery = useDebounce(inputValue, 400);

  const [results, setResults] = useState([]);
  const [totalResults, setTotalResults] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [hasSearched, setHasSearched] = useState(false);

  const yearOptions = useMemo(() => getYearOptions(), []);

  // Keep input synced when navigating to /search?q=... externally
  useEffect(() => {
    setInputValue(urlQuery);
  }, [urlQuery]);

  // Sync debounced input back to URL
  useEffect(() => {
    const trimmed = debouncedQuery.trim();
    if (trimmed !== urlQuery) {
      const next = new URLSearchParams(searchParams);
      if (trimmed) {
        next.set('q', trimmed);
      } else {
        next.delete('q');
      }
      next.delete('page');
      setSearchParams(next, { replace: true });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedQuery]);

  const executeSearch = useCallback(
    async (signal) => {
      const activeQuery = urlQuery.trim();
      if (!apiConfigured || !activeQuery) {
        setResults([]);
        setTotalResults(0);
        setTotalPages(1);
        setHasSearched(false);
        setError(null);
        setLoading(false);
        return;
      }

      setLoading(true);
      setError(null);
      setHasSearched(true);

      try {
        const data = await searchMovies({
          query: activeQuery,
          page: currentPage,
          year: urlYear || undefined,
          language: preferences.language,
          includeAdult: preferences.includeAdult,
          signal,
        });

        setResults(data?.results || []);
        setTotalResults(data?.total_results || 0);
        setTotalPages(Math.min(data?.total_pages || 1, 500));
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
      urlQuery,
      currentPage,
      urlYear,
      preferences.language,
      preferences.includeAdult,
    ]
  );

  useEffect(() => {
    const controller = new AbortController();
    executeSearch(controller.signal);
    return () => controller.abort();
  }, [executeSearch]);

  const handleClear = () => {
    setInputValue('');
    setSearchParams({});
  };

  const handleYearChange = (year) => {
    const next = new URLSearchParams(searchParams);
    if (year) {
      next.set('year', year);
    } else {
      next.delete('year');
    }
    next.delete('page');
    setSearchParams(next);
  };

  const handlePageChange = (page) => {
    const next = new URLSearchParams(searchParams);
    next.set('page', String(page));
    setSearchParams(next);
  };

  const handleSuggestion = (term) => {
    setInputValue(term);
    const next = new URLSearchParams();
    next.set('q', term);
    setSearchParams(next);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 pb-16 pt-24 sm:px-6 lg:px-8">
      {/* Hero Search Header */}
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-xs font-semibold uppercase tracking-widest text-violet-400">
          Instant Search
        </p>
        <h1 className="mt-1 font-display text-3xl sm:text-5xl font-bold text-white">
          Find Your Next <span className="accent-gradient-text">Favorite Film</span>
        </h1>
        <p className="mt-3 text-sm sm:text-base text-zinc-400">
          Search across millions of movies, classics, and upcoming releases in real time.
        </p>

        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <SearchBar
            value={inputValue}
            onChange={setInputValue}
            onClear={handleClear}
            onSubmit={(val) => {
              const trimmed = val.trim();
              const next = new URLSearchParams(searchParams);
              if (trimmed) next.set('q', trimmed);
              else next.delete('q');
              next.delete('page');
              setSearchParams(next);
            }}
            size="lg"
            autoFocus
            loading={loading}
            placeholder="Search by movie title (e.g., Interstellar)..."
            inputId="global-search-input"
          />
          <select
            aria-label="Filter by release year"
            value={urlYear}
            onChange={(e) => handleYearChange(e.target.value)}
            className="h-[58px] shrink-0 rounded-2xl border border-white/12 bg-[#11111b]/90 px-4 text-sm text-white focus:border-violet-500 focus:outline-none sm:w-36"
          >
            <option value="">Any Year</option>
            {yearOptions.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
        </div>

        {/* Popular Search Chips */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
          <span className="inline-flex items-center gap-1 text-xs text-zinc-500">
            <Sparkles className="h-3 w-3 text-violet-400" aria-hidden="true" />
            Try:
          </span>
          {SUGGESTED_TERMS.map((term) => (
            <button
              key={term}
              type="button"
              onClick={() => handleSuggestion(term)}
              className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-zinc-300 transition hover:border-violet-400/50 hover:bg-violet-500/15 hover:text-white cursor-pointer"
            >
              {term}
            </button>
          ))}
        </div>
      </div>

      {/* Results Section */}
      <div className="mt-12">
        {!apiConfigured ? (
          <ApiKeyNotice />
        ) : error ? (
          <ErrorMessage
            error={error}
            title="Search failed"
            onRetry={() => executeSearch()}
          />
        ) : loading ? (
          <MovieGrid loading skeletonCount={10} />
        ) : !hasSearched ? (
          <EmptyState
            icon={SearchIcon}
            title="Start typing to search"
            description="Enter a movie title above or pick one of the popular suggestions to explore live results from TMDB."
            action={
              <Link
                to="/movies"
                className="rounded-xl border border-white/15 bg-white/8 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/15"
              >
                Browse Popular Movies
              </Link>
            }
          />
        ) : results.length === 0 ? (
          <EmptyState
            icon={SearchIcon}
            title={`No results for “${urlQuery}”`}
            description="Check the spelling, remove the year filter, or try searching with a shorter keyword."
            action={
              <button
                type="button"
                onClick={handleClear}
                className="rounded-xl accent-btn px-5 py-2.5 text-sm font-semibold text-white cursor-pointer"
              >
                Clear Search
              </button>
            }
          />
        ) : (
          <>
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-zinc-300">
                Found{' '}
                <span className="font-semibold text-white">
                  {totalResults.toLocaleString()}
                </span>{' '}
                result{totalResults === 1 ? '' : 's'} for{' '}
                <span className="font-semibold text-violet-300">“{urlQuery}”</span>
                {urlYear ? ` in ${urlYear}` : ''}
              </p>
              <button
                type="button"
                onClick={handleClear}
                className="text-xs font-medium text-zinc-400 underline underline-offset-4 transition hover:text-white cursor-pointer"
              >
                Clear search
              </button>
            </div>
            <MovieGrid movies={results} />
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          </>
        )}
      </div>
    </div>
  );
}
