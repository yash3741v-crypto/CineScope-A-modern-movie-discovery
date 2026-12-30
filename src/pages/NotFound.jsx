import { Link } from 'react-router-dom';
import { Compass, Film, Home } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[75vh] max-w-2xl flex-col items-center justify-center px-4 pt-20 text-center">
      <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl accent-gradient shadow-xl shadow-violet-900/40">
        <Compass className="h-8 w-8 text-white" aria-hidden="true" />
      </div>
      <p className="text-sm font-bold tracking-widest text-violet-400">ERROR 404</p>
      <h1 className="mt-2 font-display text-4xl sm:text-5xl font-bold text-white">
        Scene Not Found
      </h1>
      <p className="mt-3 max-w-md text-sm sm:text-base text-zinc-400">
        The page you’re looking for doesn’t exist or may have moved. Head back to
        discover great movies on CineScope.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-xl accent-btn px-6 py-3 text-sm font-semibold text-white"
        >
          <Home className="h-4 w-4" aria-hidden="true" />
          <span>Back to Home</span>
        </Link>
        <Link
          to="/movies"
          className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/6 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/12"
        >
          <Film className="h-4 w-4" aria-hidden="true" />
          <span>Browse Movies</span>
        </Link>
      </div>
    </div>
  );
}
