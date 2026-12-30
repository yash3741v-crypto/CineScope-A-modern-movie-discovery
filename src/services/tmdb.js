import axios from 'axios';

const BASE_URL = 'https://api.themoviedb.org/3';
const API_KEY = import.meta.env.VITE_TMDB_API_KEY?.trim() || '';
const READ_TOKEN = import.meta.env.VITE_TMDB_READ_TOKEN?.trim() || '';

const isPlaceholderKey = (value) =>
  !value ||
  value === 'your_api_key_here' ||
  value === 'your_read_access_token_here';

export function isApiKeyConfigured() {
  return !isPlaceholderKey(API_KEY) || !isPlaceholderKey(READ_TOKEN);
}

const tmdbClient = axios.create({
  baseURL: BASE_URL,
  timeout: 15000,
  headers: {
    Accept: 'application/json',
  },
});

tmdbClient.interceptors.request.use((config) => {
  config.params = config.params || {};

  if (!isPlaceholderKey(READ_TOKEN)) {
    config.headers = config.headers || {};
    config.headers.Authorization = `Bearer ${READ_TOKEN}`;
  } else if (!isPlaceholderKey(API_KEY)) {
    config.params.api_key = API_KEY;
  }

  return config;
});

function createMissingKeyError() {
  const err = new Error(
    'TMDB API key is not configured. Copy .env.example to .env and add your VITE_TMDB_API_KEY.'
  );
  err.isMissingKey = true;
  err.status = 0;
  return err;
}

export function normalizeApiError(error) {
  if (error?.isMissingKey) return error;
  if (axios.isCancel(error) || error?.code === 'ERR_CANCELED') {
    const cancelErr = new Error('Request cancelled');
    cancelErr.isCancelled = true;
    return cancelErr;
  }

  const status = error?.response?.status;
  const serverMessage = error?.response?.data?.status_message;

  let message = 'Something went wrong while contacting TMDB. Please try again.';
  if (status === 401) {
    message =
      serverMessage ||
      'Invalid TMDB API credentials. Check VITE_TMDB_API_KEY in your .env file.';
  } else if (status === 404) {
    message = serverMessage || 'The requested movie or resource was not found.';
  } else if (status === 429) {
    message = 'Rate limit reached on TMDB API. Please wait a moment and retry.';
  } else if (error?.code === 'ECONNABORTED') {
    message = 'Request timed out. Check your internet connection and try again.';
  } else if (!error?.response) {
    message = 'Network error. Please verify your internet connection.';
  } else if (serverMessage) {
    message = serverMessage;
  }

  const normalized = new Error(message);
  normalized.status = status || 0;
  normalized.isMissingKey = false;
  return normalized;
}

async function request(endpoint, { params = {}, signal } = {}) {
  if (!isApiKeyConfigured()) {
    throw createMissingKeyError();
  }

  try {
    const response = await tmdbClient.get(endpoint, { params, signal });
    return response.data;
  } catch (error) {
    throw normalizeApiError(error);
  }
}

/**
 * Clamp pagination to TMDB's maximum supported page limit (500).
 */
export function clampPage(page) {
  const numeric = Number(page) || 1;
  return Math.min(Math.max(1, numeric), 500);
}

/**
 * Fetch trending movies (/trending/movie/{timeWindow}).
 */
export function getTrendingMovies({
  timeWindow = 'week',
  page = 1,
  language = 'en-US',
  signal,
} = {}) {
  return request(`/trending/movie/${timeWindow}`, {
    params: { page: clampPage(page), language },
    signal,
  });
}

/**
 * Fetch popular movies (/movie/popular).
 */
export function getPopularMovies({
  page = 1,
  language = 'en-US',
  signal,
} = {}) {
  return request('/movie/popular', {
    params: { page: clampPage(page), language },
    signal,
  });
}

/**
 * Fetch top-rated movies (/movie/top_rated).
 */
export function getTopRatedMovies({
  page = 1,
  language = 'en-US',
  signal,
} = {}) {
  return request('/movie/top_rated', {
    params: { page: clampPage(page), language },
    signal,
  });
}

/**
 * Fetch upcoming movies (/movie/upcoming).
 */
export function getUpcomingMovies({
  page = 1,
  language = 'en-US',
  signal,
} = {}) {
  return request('/movie/upcoming', {
    params: { page: clampPage(page), language },
    signal,
  });
}

/**
 * Search movies by title (/search/movie).
 */
export function searchMovies({
  query,
  page = 1,
  language = 'en-US',
  includeAdult = false,
  year,
  signal,
} = {}) {
  const params = {
    query: (query || '').trim(),
    page: clampPage(page),
    language,
    include_adult: Boolean(includeAdult),
  };
  if (year) {
    params.primary_release_year = year;
  }
  return request('/search/movie', { params, signal });
}

/**
 * Fetch all official movie genres (/genre/movie/list).
 */
export function getGenres({ language = 'en-US', signal } = {}) {
  return request('/genre/movie/list', {
    params: { language },
    signal,
  });
}

/**
 * Discover movies with flexible filters and sorting (/discover/movie).
 */
export function discoverMovies({
  page = 1,
  genreId,
  sortBy = 'popularity.desc',
  year,
  minRating,
  minVotes,
  language = 'en-US',
  includeAdult = false,
  signal,
} = {}) {
  const params = {
    page: clampPage(page),
    sort_by: sortBy,
    language,
    include_adult: Boolean(includeAdult),
  };

  if (genreId) params.with_genres = genreId;
  if (year) params.primary_release_year = year;
  if (minRating) params['vote_average.gte'] = minRating;

  // Ensure rating-sorted results aren't dominated by obscure 1-vote titles
  if (minVotes !== undefined) {
    params['vote_count.gte'] = minVotes;
  } else if (sortBy === 'vote_average.desc') {
    params['vote_count.gte'] = 250;
  }

  // Avoid future unreleased titles when sorting by release date desc unless filtered
  if (sortBy === 'primary_release_date.desc' && !year) {
    params['primary_release_date.lte'] = new Date().toISOString().split('T')[0];
  }

  return request('/discover/movie', { params, signal });
}

/**
 * Fetch detailed metadata for a single movie (/movie/{movie_id}).
 */
export function getMovieDetails(movieId, { language = 'en-US', signal } = {}) {
  return request(`/movie/${movieId}`, {
    params: { language },
    signal,
  });
}

/**
 * Fetch movie cast & crew (/movie/{movie_id}/credits).
 */
export function getMovieCredits(movieId, { language = 'en-US', signal } = {}) {
  return request(`/movie/${movieId}/credits`, {
    params: { language },
    signal,
  });
}

/**
 * Fetch movie trailers and videos (/movie/{movie_id}/videos).
 */
export function getMovieVideos(movieId, { language = 'en-US', signal } = {}) {
  return request(`/movie/${movieId}/videos`, {
    params: { language },
    signal,
  });
}

/**
 * Fetch similar movies (/movie/{movie_id}/similar).
 */
export function getSimilarMovies(
  movieId,
  { page = 1, language = 'en-US', signal } = {}
) {
  return request(`/movie/${movieId}/similar`, {
    params: { page: clampPage(page), language },
    signal,
  });
}

/**
 * Fetch recommended movies (/movie/{movie_id}/recommendations).
 */
export function getRecommendedMovies(
  movieId,
  { page = 1, language = 'en-US', signal } = {}
) {
  return request(`/movie/${movieId}/recommendations`, {
    params: { page: clampPage(page), language },
    signal,
  });
}
