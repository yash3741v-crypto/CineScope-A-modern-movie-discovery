import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import {
  getGenres,
  getPopularMovies,
  getTopRatedMovies,
  getTrendingMovies,
  getUpcomingMovies,
  isApiKeyConfigured,
} from '../services/tmdb';
import { useWatchlist } from '../context/WatchlistContext';
import { HOME_GENRE_IDS } from '../utils/helpers';
import HeroSection from '../components/HeroSection';
import MovieCarousel from '../components/MovieCarousel';
import GenreCard from '../components/GenreCard';
import ErrorMessage from '../components/ErrorMessage';
import ApiKeyNotice from '../components/ApiKeyNotice';

export default function Home() {
  const { preferences } = useWatchlist();
  const [trending, setTrending] = useState([]);
  const [popular, setPopular] = useState([]);
  const [topRated, setTopRated] = useState([]);
  const [upcoming, setUpcoming] = useState([]);
  const [genres, setGenres] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const apiConfigured = isApiKeyConfigured();

  const loadHomeData = useCallback(
    async (signal) => {
      if (!apiConfigured) {
        setLoading(false);
        return;
      }

      setLoading(true);
      setError(null);

      try {
        const lang = preferences.language || 'en-US';
        const [trendingRes, popularRes, topRatedRes, upcomingRes, genresRes] =
          await Promise.all([
            getTrendingMovies({ timeWindow: 'week', language: lang, signal }),
            getPopularMovies({ language: lang, signal }),
            getTopRatedMovies({ language: lang, signal }),
            getUpcomingMovies({ language: lang, signal }),
            getGenres({ language: lang, signal }),
          ]);

        setTrending(trendingRes?.results || []);
        setPopular(popularRes?.results || []);
        setTopRated(topRatedRes?.results || []);
        setUpcoming(upcomingRes?.results || []);
        setGenres(genresRes?.genres || []);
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
    [apiConfigured, preferences.language]
  );

  useEffect(() => {
    const controller = new AbortController();
    loadHomeData(controller.signal);
    return () => controller.abort();
  }, [loadHomeData]);

  const genreMap = useMemo(() => {
    const map = {};
    genres.forEach((g) => {
      map[g.id] = g.name;
    });
    return map;
  }, [genres]);

  const featuredGenres = useMemo(() => {
    if (genres.length === 0) return [];
    const byId = new Map(genres.map((g) => [g.id, g]));
    return HOME_GENRE_IDS.map((id) => byId.get(id)).filter(Boolean);
  }, [genres]);

  if (!apiConfigured) {
    return (
      <div className="mx-auto max-w-7xl px-4 pb-16 pt-28 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-violet-400">
            Movie Discovery Platform
          </p>
          <h1 className="mt-2 font-display text-4xl sm:text-5xl font-bold text-white">
            Welcome to Cine<span className="accent-gradient-text">Scope</span>
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-sm sm:text-base text-zinc-400">
            Discover trending films, explore curated genres, watch official trailers,
            and manage your personal watchlist with real TMDB data.
          </p>
        </div>
        <ApiKeyNotice />
      </div>
    );
  }

  return (
    <div className="pb-12">
      {/* Hero Banner */}
      {!error && (
        <HeroSection movies={trending} genreMap={genreMap} loading={loading} />
      )}

      <div className="mx-auto max-w-7xl space-y-14 px-4 sm:px-6 lg:px-8 pt-12">
        {error ? (
          <div className="pt-16">
            <ErrorMessage
              error={error}
              title="Couldn't load featured movies"
              onRetry={() => loadHomeData()}
            />
          </div>
        ) : (
          <>
            <MovieCarousel
              title="Trending Now"
              subtitle="What film lovers are watching most this week"
              movies={trending}
              loading={loading}
              viewAllTo="/movies?sort=popularity.desc"
            />

            <MovieCarousel
              title="Popular Movies"
              subtitle="Audience favorites lighting up screens worldwide"
              movies={popular}
              loading={loading}
              viewAllTo="/movies?sort=popularity.desc"
            />

            {/* Genres Spotlight */}
            {featuredGenres.length > 0 && (
              <section aria-label="Browse by genre">
                <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span
                        className="h-6 w-1 rounded-full accent-gradient"
                        aria-hidden="true"
                      />
                      <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-white">
                        Explore by Genre
                      </h2>
                    </div>
                    <p className="mt-1 pl-3.5 text-sm text-zinc-400">
                      Jump straight into your favorite style of cinema
                    </p>
                  </div>
                  <Link
                    to="/genres"
                    className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs sm:text-sm font-medium text-violet-300 transition hover:bg-violet-500/10 hover:text-violet-200 accent-ring"
                  >
                    <span>All genres</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>

                <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4 sm:gap-4">
                  {featuredGenres.map((genre) => (
                    <GenreCard key={genre.id} genre={genre} />
                  ))}
                </div>
              </section>
            )}

            <MovieCarousel
              title="Top Rated"
              subtitle="Critically acclaimed classics and modern masterpieces"
              movies={topRated}
              loading={loading}
              viewAllTo="/movies?sort=vote_average.desc"
            />

            <MovieCarousel
              title="Upcoming Releases"
              subtitle="Anticipated movies arriving in theaters soon"
              movies={upcoming}
              loading={loading}
              viewAllTo="/movies?sort=primary_release_date.desc"
            />
          </>
        )}
      </div>
    </div>
  );
}
