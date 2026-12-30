import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Bookmark,
  Compass,
  Film,
  Home,
  LayoutGrid,
  Menu,
  RotateCcw,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { useWatchlist } from '../context/WatchlistContext';

const NAV_ITEMS = [
  { to: '/', label: 'Home', icon: Home, end: true },
  { to: '/movies', label: 'Movies', icon: Film },
  { to: '/genres', label: 'Genres', icon: LayoutGrid },
  { to: '/watchlist', label: 'My Watchlist', icon: Bookmark, showBadge: true },
];

const ACCENT_OPTIONS = [
  { id: 'purple', label: 'Electric Purple', swatch: 'from-violet-500 to-blue-500' },
  { id: 'blue', label: 'Ocean Blue', swatch: 'from-blue-500 to-cyan-400' },
  { id: 'rose', label: 'Neon Rose', swatch: 'from-pink-500 to-violet-500' },
];

const LANGUAGE_OPTIONS = [
  { code: 'en-US', label: 'English (US)' },
  { code: 'hi-IN', label: 'Hindi (IN)' },
  { code: 'es-ES', label: 'Spanish (ES)' },
  { code: 'fr-FR', label: 'French (FR)' },
  { code: 'ja-JP', label: 'Japanese (JP)' },
];

export default function Navbar() {
  const { watchlistCount, preferences, updatePreferences, resetPreferences } =
    useWatchlist();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [prefsOpen, setPrefsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [quickQuery, setQuickQuery] = useState('');
  const prefsRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!prefsOpen) return undefined;
    const handleClickOutside = (event) => {
      if (prefsRef.current && !prefsRef.current.contains(event.target)) {
        setPrefsOpen(false);
      }
    };
    const handleEscape = (event) => {
      if (event.key === 'Escape') setPrefsOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [prefsOpen]);

  const handleQuickSearch = (event) => {
    event.preventDefault();
    const trimmed = quickQuery.trim();
    setMobileOpen(false);
    if (trimmed) {
      navigate(`/search?q=${encodeURIComponent(trimmed)}`);
    } else {
      navigate('/search');
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled || mobileOpen
          ? 'border-b border-white/10 bg-[#07070b]/90 backdrop-blur-xl shadow-lg shadow-black/30'
          : 'border-b border-transparent bg-gradient-to-b from-[#07070b]/90 via-[#07070b]/55 to-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="flex shrink-0 items-center gap-2.5 accent-ring rounded-xl"
          aria-label="CineScope Home"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl accent-gradient shadow-lg shadow-violet-900/40">
            <Compass className="h-5 w-5 text-white" aria-hidden="true" />
          </span>
          <span className="font-display text-xl font-bold tracking-tight text-white">
            Cine<span className="accent-gradient-text">Scope</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
          {NAV_ITEMS.map(({ to, label, end, showBadge }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `relative inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-medium transition accent-ring ${
                  isActive
                    ? 'bg-white/10 text-white'
                    : 'text-zinc-300 hover:bg-white/6 hover:text-white'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{label}</span>
                  {showBadge && watchlistCount > 0 && (
                    <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full accent-gradient px-1.5 text-[11px] font-bold text-white">
                      {watchlistCount > 99 ? '99+' : watchlistCount}
                    </span>
                  )}
                  {isActive && (
                    <span
                      className="absolute inset-x-3 -bottom-[1px] h-0.5 rounded-full accent-gradient"
                      aria-hidden="true"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          {/* Desktop Search Link */}
          <Link
            to="/search"
            aria-label="Search movies"
            className="hidden lg:inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 text-sm text-zinc-300 transition hover:border-violet-500/45 hover:bg-white/10 hover:text-white accent-ring"
          >
            <Search className="h-4 w-4 text-zinc-400" aria-hidden="true" />
            <span>Search...</span>
          </Link>

          <Link
            to="/search"
            aria-label="Search movies"
            className="inline-flex lg:hidden h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-zinc-200 transition hover:border-violet-500/45 hover:text-white accent-ring"
          >
            <Search className="h-4 w-4" aria-hidden="true" />
          </Link>

          {/* Preferences Menu */}
          <div className="relative" ref={prefsRef}>
            <button
              type="button"
              onClick={() => setPrefsOpen((prev) => !prev)}
              aria-label="User preferences"
              aria-expanded={prefsOpen}
              aria-haspopup="true"
              className={`inline-flex h-9 w-9 items-center justify-center rounded-xl border transition accent-ring cursor-pointer ${
                prefsOpen
                  ? 'border-violet-500/60 bg-violet-500/20 text-white'
                  : 'border-white/10 bg-white/5 text-zinc-200 hover:border-violet-500/45 hover:text-white'
              }`}
            >
              <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
            </button>

            {prefsOpen && (
              <div
                className="absolute right-0 mt-2.5 w-80 overflow-hidden rounded-2xl border border-white/12 bg-[#0f0f18]/98 p-4 shadow-2xl shadow-black/70 backdrop-blur-xl"
                role="menu"
                aria-label="Preferences"
              >
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <div>
                    <h3 className="font-display text-sm font-semibold text-white">
                      Preferences
                    </h3>
                    <p className="text-[11px] text-zinc-400">
                      Saved automatically in your browser
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={resetPreferences}
                    className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-medium text-zinc-400 transition hover:bg-white/8 hover:text-white cursor-pointer"
                  >
                    <RotateCcw className="h-3 w-3" aria-hidden="true" />
                    Reset
                  </button>
                </div>

                <div className="mt-3.5 space-y-4 text-xs">
                  {/* Accent Theme */}
                  <div>
                    <p className="mb-2 font-medium text-zinc-300">Accent Theme</p>
                    <div className="grid grid-cols-3 gap-2">
                      {ACCENT_OPTIONS.map((opt) => {
                        const active = preferences.accent === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => updatePreferences({ accent: opt.id })}
                            className={`flex flex-col items-center gap-1.5 rounded-xl border px-2 py-2 transition cursor-pointer ${
                              active
                                ? 'border-white/40 bg-white/10 text-white'
                                : 'border-white/8 bg-white/3 text-zinc-400 hover:border-white/20 hover:text-zinc-200'
                            }`}
                          >
                            <span
                              className={`h-4 w-8 rounded-full bg-gradient-to-r ${opt.swatch}`}
                              aria-hidden="true"
                            />
                            <span className="truncate text-[10px] font-medium">
                              {opt.label.split(' ')[1]}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Grid Density */}
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-zinc-300">Card Density</span>
                    <div className="flex rounded-lg border border-white/10 bg-black/40 p-0.5">
                      {['comfortable', 'compact'].map((mode) => (
                        <button
                          key={mode}
                          type="button"
                          onClick={() => updatePreferences({ density: mode })}
                          className={`rounded-md px-2.5 py-1 text-[11px] font-medium capitalize transition cursor-pointer ${
                            preferences.density === mode
                              ? 'bg-white/15 text-white'
                              : 'text-zinc-400 hover:text-white'
                          }`}
                        >
                          {mode}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Language */}
                  <div>
                    <label
                      htmlFor="pref-language"
                      className="mb-1.5 block font-medium text-zinc-300"
                    >
                      TMDB Language
                    </label>
                    <select
                      id="pref-language"
                      value={preferences.language}
                      onChange={(e) =>
                        updatePreferences({ language: e.target.value })
                      }
                      className="w-full rounded-xl border border-white/12 bg-[#090910] px-3 py-2 text-xs text-white focus:border-violet-500/70 focus:outline-none"
                    >
                      {LANGUAGE_OPTIONS.map((lang) => (
                        <option key={lang.code} value={lang.code}>
                          {lang.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Toggles */}
                  <label className="flex cursor-pointer items-center justify-between">
                    <span className="font-medium text-zinc-300">
                      Auto-rotate Hero Banner
                    </span>
                    <input
                      type="checkbox"
                      checked={Boolean(preferences.autoRotateHero)}
                      onChange={(e) =>
                        updatePreferences({ autoRotateHero: e.target.checked })
                      }
                      className="h-4 w-4 accent-violet-500 cursor-pointer"
                    />
                  </label>

                  <label className="flex cursor-pointer items-center justify-between">
                    <span className="font-medium text-zinc-300">
                      Include Adult Results
                    </span>
                    <input
                      type="checkbox"
                      checked={Boolean(preferences.includeAdult)}
                      onChange={(e) =>
                        updatePreferences({ includeAdult: e.target.checked })
                      }
                      className="h-4 w-4 accent-violet-500 cursor-pointer"
                    />
                  </label>
                </div>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex md:hidden h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-zinc-200 transition hover:text-white accent-ring cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#090910]/98 px-4 pb-5 pt-4 md:hidden">
          <form onSubmit={handleQuickSearch} className="mb-4 flex gap-2">
            <input
              type="search"
              value={quickQuery}
              onChange={(e) => setQuickQuery(e.target.value)}
              placeholder="Search movies..."
              className="flex-1 rounded-xl border border-white/12 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-violet-500 focus:outline-none"
            />
            <button
              type="submit"
              className="rounded-xl accent-btn px-4 py-2.5 text-sm font-semibold text-white cursor-pointer"
            >
              Go
            </button>
          </form>

          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_ITEMS.map(({ to, label, icon: Icon, end, showBadge }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                    isActive
                      ? 'bg-violet-600/20 text-white border border-violet-500/35'
                      : 'text-zinc-300 hover:bg-white/6 hover:text-white border border-transparent'
                  }`
                }
              >
                <span className="flex items-center gap-3">
                  <Icon className="h-4 w-4 text-violet-400" aria-hidden="true" />
                  {label}
                </span>
                {showBadge && watchlistCount > 0 && (
                  <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full accent-gradient px-1.5 text-[11px] font-bold text-white">
                    {watchlistCount}
                  </span>
                )}
              </NavLink>
            ))}
            <Link
              to="/search"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-zinc-300 hover:bg-white/6 hover:text-white"
            >
              <Search className="h-4 w-4 text-violet-400" aria-hidden="true" />
              Search Movies
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
