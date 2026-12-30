import { Link } from 'react-router-dom';
import { Compass, ExternalLink, Github, Mail } from 'lucide-react';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-20 border-t border-white/8 bg-[#050508]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand & About */}
          <div className="md:col-span-5" id="about">
            <Link to="/" className="inline-flex items-center gap-2.5 accent-ring rounded-xl">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl accent-gradient">
                <Compass className="h-5 w-5 text-white" aria-hidden="true" />
              </span>
              <span className="font-display text-xl font-bold tracking-tight text-white">
                Cine<span className="accent-gradient-text">Scope</span>
              </span>
            </Link>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-zinc-400">
              A modern movie discovery platform built for exploring trending cinema,
              filtering by genre and release year, watching official trailers, and
              curating a persistent personal watchlist.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-medium text-zinc-200 transition hover:border-violet-500/45 hover:bg-white/10 accent-ring"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <a
                href="mailto:contact@cinescope.app"
                id="contact"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-medium text-zinc-200 transition hover:border-violet-500/45 hover:bg-white/10 accent-ring"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Contact</span>
              </a>
            </div>
          </div>

          {/* Explore Links */}
          <div className="md:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-zinc-400">
              <li>
                <Link to="/" className="transition hover:text-violet-300">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/movies" className="transition hover:text-violet-300">
                  Movies
                </Link>
              </li>
              <li>
                <Link to="/genres" className="transition hover:text-violet-300">
                  Genres
                </Link>
              </li>
              <li>
                <Link to="/search" className="transition hover:text-violet-300">
                  Search
                </Link>
              </li>
              <li>
                <Link to="/watchlist" className="transition hover:text-violet-300">
                  My Watchlist
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Filters */}
          <div className="md:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
              Collections
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-zinc-400">
              <li>
                <Link
                  to="/movies?sort=popularity.desc"
                  className="transition hover:text-violet-300"
                >
                  Most Popular
                </Link>
              </li>
              <li>
                <Link
                  to="/movies?sort=vote_average.desc"
                  className="transition hover:text-violet-300"
                >
                  Top Rated
                </Link>
              </li>
              <li>
                <Link
                  to="/movies?sort=primary_release_date.desc"
                  className="transition hover:text-violet-300"
                >
                  Latest Releases
                </Link>
              </li>
              <li>
                <Link
                  to="/genres/878"
                  className="transition hover:text-violet-300"
                >
                  Science Fiction
                </Link>
              </li>
              <li>
                <Link
                  to="/genres/28"
                  className="transition hover:text-violet-300"
                >
                  Action
                </Link>
              </li>
            </ul>
          </div>

          {/* TMDB Attribution */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
              Data Source
            </h3>
            <div className="mt-4 rounded-2xl border border-white/8 bg-[#0e0e16] p-4">
              <p className="text-xs font-bold tracking-widest text-cyan-300">
                THE MOVIE DATABASE
              </p>
              <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                This product uses the TMDB API but is not endorsed or certified by
                TMDB.
              </p>
              <a
                href="https://www.themoviedb.org/"
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-violet-300 transition hover:text-violet-200"
              >
                <span>Visit TMDB</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/8 pt-6 text-xs text-zinc-500 sm:flex-row">
          <p>© {year} CineScope. Built with React, Vite, Tailwind CSS & TMDB API.</p>
          <p>Portfolio & Final-Year Web Development Project</p>
        </div>
      </div>
    </footer>
  );
}
