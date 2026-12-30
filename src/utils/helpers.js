export const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p';

/**
 * Build a TMDB image URL for a given path and size.
 * Returns null when path is missing so components can render a styled fallback.
 */
export function getImageUrl(path, size = 'w500') {
  if (!path) return null;
  return `${IMAGE_BASE_URL}/${size}${path}`;
}

export function getPosterUrl(path, size = 'w500') {
  return getImageUrl(path, size);
}

export function getBackdropUrl(path, size = 'w1280') {
  return getImageUrl(path, size);
}

export function getProfileUrl(path, size = 'w185') {
  return getImageUrl(path, size);
}

/**
 * Format a YYYY-MM-DD release date to a readable string (e.g., "Nov 7, 2014").
 */
export function formatDate(dateString) {
  if (!dateString) return 'TBA';
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return 'TBA';
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

/**
 * Extract just the 4-digit release year from a date string.
 */
export function getYear(dateString) {
  if (!dateString) return '—';
  const year = dateString.slice(0, 4);
  return /^\d{4}$/.test(year) ? year : '—';
}

/**
 * Format runtime in minutes to "2h 18m".
 */
export function formatRuntime(minutes) {
  if (!minutes || minutes <= 0) return 'N/A';
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (hours === 0) return `${mins}m`;
  if (mins === 0) return `${hours}h`;
  return `${hours}h ${mins}m`;
}

/**
 * Format a numeric vote average to one decimal place.
 */
export function formatRating(rating) {
  if (typeof rating !== 'number' || Number.isNaN(rating) || rating <= 0) {
    return 'NR';
  }
  return rating.toFixed(1);
}

/**
 * Return Tailwind color classes based on TMDB rating value.
 */
export function getRatingTone(rating) {
  if (!rating || rating <= 0) {
    return 'text-zinc-300 bg-zinc-800/80 border-zinc-700/60';
  }
  if (rating >= 7.5) {
    return 'text-emerald-300 bg-emerald-500/15 border-emerald-400/30';
  }
  if (rating >= 6) {
    return 'text-amber-300 bg-amber-500/15 border-amber-400/30';
  }
  return 'text-rose-300 bg-rose-500/15 border-rose-400/30';
}

/**
 * Format USD currency figures (budget / revenue).
 */
export function formatCurrency(amount) {
  if (!amount || amount <= 0) return 'N/A';
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Expand ISO 639-1 language code to full name when possible.
 */
export function getLanguageName(code) {
  if (!code) return 'Unknown';
  try {
    const display = new Intl.DisplayNames(['en'], { type: 'language' });
    return display.of(code) || code.toUpperCase();
  } catch {
    return code.toUpperCase();
  }
}

/**
 * Pick the best YouTube trailer video from a TMDB videos array.
 */
export function pickBestTrailer(videos = []) {
  if (!Array.isArray(videos) || videos.length === 0) return null;
  const youtubeVideos = videos.filter(
    (video) => video?.site === 'YouTube' && video?.key
  );
  if (youtubeVideos.length === 0) return null;

  return (
    youtubeVideos.find((v) => v.type === 'Trailer' && v.official) ||
    youtubeVideos.find((v) => v.type === 'Trailer') ||
    youtubeVideos.find((v) => v.type === 'Teaser' && v.official) ||
    youtubeVideos.find((v) => v.type === 'Teaser') ||
    youtubeVideos[0]
  );
}

/**
 * Generate a list of release years from next year back to 1950.
 */
export function getYearOptions() {
  const currentYear = new Date().getFullYear() + 1;
  const years = [];
  for (let y = currentYear; y >= 1950; y -= 1) {
    years.push(y);
  }
  return years;
}

/**
 * Featured genre visual metadata for GenreCards (gradient accents + taglines).
 * Genre IDs match TMDB's official movie genre IDs.
 */
export const GENRE_META = {
  28: {
    gradient: 'from-rose-600/35 via-orange-600/20 to-zinc-950',
    border: 'hover:border-rose-500/50',
    iconColor: 'text-rose-400',
    tagline: 'High-octane stunts & battles',
  },
  12: {
    gradient: 'from-amber-500/35 via-emerald-600/20 to-zinc-950',
    border: 'hover:border-amber-500/50',
    iconColor: 'text-amber-400',
    tagline: 'Epic journeys across worlds',
  },
  16: {
    gradient: 'from-sky-500/35 via-indigo-600/20 to-zinc-950',
    border: 'hover:border-sky-500/50',
    iconColor: 'text-sky-400',
    tagline: 'Handcrafted & digital imagination',
  },
  35: {
    gradient: 'from-yellow-500/35 via-orange-500/20 to-zinc-950',
    border: 'hover:border-yellow-500/50',
    iconColor: 'text-yellow-400',
    tagline: 'Witty stories & pure laughs',
  },
  80: {
    gradient: 'from-slate-500/35 via-red-700/20 to-zinc-950',
    border: 'hover:border-slate-400/50',
    iconColor: 'text-slate-300',
    tagline: 'Heists, noir & underworlds',
  },
  99: {
    gradient: 'from-teal-500/35 via-cyan-600/20 to-zinc-950',
    border: 'hover:border-teal-500/50',
    iconColor: 'text-teal-400',
    tagline: 'True stories & deep dives',
  },
  18: {
    gradient: 'from-violet-600/35 via-purple-700/20 to-zinc-950',
    border: 'hover:border-violet-500/50',
    iconColor: 'text-violet-400',
    tagline: 'Powerful human storytelling',
  },
  10751: {
    gradient: 'from-emerald-500/35 via-teal-600/20 to-zinc-950',
    border: 'hover:border-emerald-500/50',
    iconColor: 'text-emerald-400',
    tagline: 'Magic for every generation',
  },
  14: {
    gradient: 'from-fuchsia-600/35 via-violet-700/20 to-zinc-950',
    border: 'hover:border-fuchsia-500/50',
    iconColor: 'text-fuchsia-400',
    tagline: 'Myths, lore & wonder',
  },
  27: {
    gradient: 'from-red-700/40 via-zinc-900/40 to-zinc-950',
    border: 'hover:border-red-500/50',
    iconColor: 'text-red-400',
    tagline: 'Tension, chills & nightmares',
  },
  9648: {
    gradient: 'from-indigo-600/35 via-slate-700/25 to-zinc-950',
    border: 'hover:border-indigo-500/50',
    iconColor: 'text-indigo-400',
    tagline: 'Twists, clues & intrigue',
  },
  10749: {
    gradient: 'from-pink-600/35 via-rose-500/20 to-zinc-950',
    border: 'hover:border-pink-500/50',
    iconColor: 'text-pink-400',
    tagline: 'Heartfelt chemistry & love',
  },
  878: {
    gradient: 'from-blue-600/40 via-cyan-600/20 to-zinc-950',
    border: 'hover:border-blue-500/50',
    iconColor: 'text-blue-400',
    tagline: 'Futures, space & technology',
  },
  53: {
    gradient: 'from-cyan-600/35 via-blue-800/25 to-zinc-950',
    border: 'hover:border-cyan-500/50',
    iconColor: 'text-cyan-400',
    tagline: 'Edge-of-your-seat suspense',
  },
};

export const HOME_GENRE_IDS = [28, 12, 35, 18, 27, 10749, 53, 878];
