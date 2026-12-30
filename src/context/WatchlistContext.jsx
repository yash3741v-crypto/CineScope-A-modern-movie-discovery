import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';

const WatchlistContext = createContext(null);

const WATCHLIST_KEY = 'cinescope_watchlist_v1';
const PREFERENCES_KEY = 'cinescope_preferences_v1';

const DEFAULT_PREFERENCES = {
  language: 'en-US',
  includeAdult: false,
  accent: 'purple',
  density: 'comfortable',
  autoRotateHero: true,
};

function normalizeMovieForStorage(movie) {
  return {
    id: movie.id,
    title: movie.title || movie.name || 'Untitled',
    poster_path: movie.poster_path || null,
    backdrop_path: movie.backdrop_path || null,
    vote_average: typeof movie.vote_average === 'number' ? movie.vote_average : 0,
    release_date: movie.release_date || '',
    overview: movie.overview || '',
    genre_ids: Array.isArray(movie.genre_ids)
      ? movie.genre_ids
      : Array.isArray(movie.genres)
        ? movie.genres.map((g) => g.id)
        : [],
    addedAt: new Date().toISOString(),
  };
}

export function WatchlistProvider({ children }) {
  const [watchlist, setWatchlist] = useLocalStorage(WATCHLIST_KEY, []);
  const [preferences, setPreferences] = useLocalStorage(
    PREFERENCES_KEY,
    DEFAULT_PREFERENCES
  );
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, type = 'info') => {
    setToast({ id: Date.now(), message, type });
  }, []);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(timer);
  }, [toast]);

  // Apply accent preference globally via data attribute
  useEffect(() => {
    const accent = preferences?.accent || 'purple';
    document.documentElement.setAttribute('data-accent', accent);
  }, [preferences?.accent]);

  const isInWatchlist = useCallback(
    (movieId) => watchlist.some((item) => item.id === Number(movieId)),
    [watchlist]
  );

  const addToWatchlist = useCallback(
    (movie) => {
      if (!movie?.id) return false;
      let added = false;
      setWatchlist((prev) => {
        if (prev.some((item) => item.id === movie.id)) {
          return prev;
        }
        added = true;
        return [normalizeMovieForStorage(movie), ...prev];
      });
      if (added) {
        showToast(`Added "${movie.title || 'Movie'}" to Watchlist`, 'success');
      }
      return added;
    },
    [setWatchlist, showToast]
  );

  const removeFromWatchlist = useCallback(
    (movieId, title) => {
      setWatchlist((prev) => prev.filter((item) => item.id !== Number(movieId)));
      showToast(
        title ? `Removed "${title}" from Watchlist` : 'Removed from Watchlist',
        'neutral'
      );
    },
    [setWatchlist, showToast]
  );

  const toggleWatchlist = useCallback(
    (movie) => {
      if (!movie?.id) return;
      if (isInWatchlist(movie.id)) {
        removeFromWatchlist(movie.id, movie.title);
      } else {
        addToWatchlist(movie);
      }
    },
    [isInWatchlist, addToWatchlist, removeFromWatchlist]
  );

  const clearWatchlist = useCallback(() => {
    setWatchlist([]);
    showToast('Watchlist cleared', 'neutral');
  }, [setWatchlist, showToast]);

  const updatePreferences = useCallback(
    (partial) => {
      setPreferences((prev) => ({
        ...DEFAULT_PREFERENCES,
        ...prev,
        ...partial,
      }));
    },
    [setPreferences]
  );

  const resetPreferences = useCallback(() => {
    setPreferences(DEFAULT_PREFERENCES);
    showToast('Preferences reset to defaults', 'info');
  }, [setPreferences, showToast]);

  const value = useMemo(
    () => ({
      watchlist,
      watchlistCount: watchlist.length,
      isInWatchlist,
      addToWatchlist,
      removeFromWatchlist,
      toggleWatchlist,
      clearWatchlist,
      preferences: { ...DEFAULT_PREFERENCES, ...preferences },
      updatePreferences,
      resetPreferences,
      toast,
      dismissToast: () => setToast(null),
    }),
    [
      watchlist,
      isInWatchlist,
      addToWatchlist,
      removeFromWatchlist,
      toggleWatchlist,
      clearWatchlist,
      preferences,
      updatePreferences,
      resetPreferences,
      toast,
    ]
  );

  return (
    <WatchlistContext.Provider value={value}>
      {children}
    </WatchlistContext.Provider>
  );
}

export function useWatchlist() {
  const context = useContext(WatchlistContext);
  if (!context) {
    throw new Error('useWatchlist must be used inside a WatchlistProvider');
  }
  return context;
}
