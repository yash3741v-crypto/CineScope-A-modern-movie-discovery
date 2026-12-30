import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import {
  getMovieCredits,
  getMovieDetails,
  getMovieVideos,
  getRecommendedMovies,
  getSimilarMovies,
  isApiKeyConfigured,
} from '../services/tmdb';
import { useWatchlist } from '../context/WatchlistContext';
import { pickBestTrailer } from '../utils/helpers';
import MovieDetailsView from '../components/MovieDetails';
import CastSection from '../components/CastSection';
import MovieCarousel from '../components/MovieCarousel';
import TrailerModal from '../components/TrailerModal';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import ApiKeyNotice from '../components/ApiKeyNotice';

export default function MovieDetailsPage() {
  const { id } = useParams();
  const { preferences } = useWatchlist();
  const apiConfigured = isApiKeyConfigured();

  const [movie, setMovie] = useState(null);
  const [cast, setCast] = useState([]);
  const [crew, setCrew] = useState([]);
  const [videos, setVideos] = useState([]);
  const [similar, setSimilar] = useState([]);
  const [recommended, setRecommended] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [trailerOpen, setTrailerOpen] = useState(false);

  const loadDetails = useCallback(
    async (signal) => {
      if (!apiConfigured) {
        setLoading(false);
        return;
      }

      setLoading(true);
      setError(null);
      setTrailerOpen(false);

      try {
        const lang = preferences.language || 'en-US';
        const mainMovie = await getMovieDetails(id, { language: lang, signal });
        setMovie(mainMovie);

        const [creditsRes, videosRes, similarRes, recommendedRes] =
          await Promise.allSettled([
            getMovieCredits(id, { language: lang, signal }),
            getMovieVideos(id, { language: 'en-US', signal }),
            getSimilarMovies(id, { language: lang, signal }),
            getRecommendedMovies(id, { language: lang, signal }),
          ]);

        if (signal?.aborted) return;

        setCast(
          creditsRes.status === 'fulfilled' ? creditsRes.value?.cast || [] : []
        );
        setCrew(
          creditsRes.status === 'fulfilled' ? creditsRes.value?.crew || [] : []
        );
        setVideos(
          videosRes.status === 'fulfilled' ? videosRes.value?.results || [] : []
        );
        setSimilar(
          similarRes.status === 'fulfilled' ? similarRes.value?.results || [] : []
        );
        setRecommended(
          recommendedRes.status === 'fulfilled'
            ? recommendedRes.value?.results || []
            : []
        );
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
    [apiConfigured, id, preferences.language]
  );

  useEffect(() => {
    const controller = new AbortController();
    loadDetails(controller.signal);
    return () => controller.abort();
  }, [loadDetails]);

  useEffect(() => {
    if (movie?.title) {
      document.title = `${movie.title} — CineScope`;
    }
    return () => {
      document.title = 'CineScope — Movie Discovery Platform';
    };
  }, [movie?.title]);

  const trailer = useMemo(() => pickBestTrailer(videos), [videos]);

  if (!apiConfigured) {
    return (
      <div className="mx-auto max-w-7xl px-4 pb-16 pt-28 sm:px-6 lg:px-8">
        <ApiKeyNotice />
      </div>
    );
  }

  if (loading) {
    return (
      <div className="pt-24">
        <LoadingSpinner fullPage label="Loading movie details..." />
      </div>
    );
  }

  if (error) {
    return (
      <div className="mx-auto max-w-7xl px-4 pb-16 pt-28 sm:px-6 lg:px-8">
        <ErrorMessage
          error={error}
          title="Unable to load movie details"
          onRetry={() => loadDetails()}
        />
        <div className="mt-6 text-center">
          <Link
            to="/movies"
            className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/5 px-5 py-2.5 text-sm font-medium text-zinc-200 transition hover:bg-white/10"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Movies</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-16">
      <MovieDetailsView
        movie={movie}
        crew={crew}
        trailer={trailer}
        onWatchTrailer={() => setTrailerOpen(true)}
      />

      <div className="mx-auto mt-14 max-w-7xl space-y-14 px-4 sm:px-6 lg:px-8">
        <CastSection cast={cast} />

        {recommended.length > 0 && (
          <MovieCarousel
            title="Recommended For You"
            subtitle="Curated picks based on audience taste"
            movies={recommended}
          />
        )}

        {similar.length > 0 && (
          <MovieCarousel
            title="Similar Movies"
            subtitle="More titles sharing themes, tone, and genres"
            movies={similar}
          />
        )}
      </div>

      {trailerOpen && trailer && (
        <TrailerModal
          video={trailer}
          movieTitle={movie?.title}
          onClose={() => setTrailerOpen(false)}
        />
      )}
    </div>
  );
}
