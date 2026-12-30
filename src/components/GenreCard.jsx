import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Clapperboard,
  Compass,
  Flame,
  Ghost,
  Heart,
  Laugh,
  Rocket,
  ShieldAlert,
  Sparkles,
  Swords,
  Theater,
  Wand2,
} from 'lucide-react';
import { GENRE_META } from '../utils/helpers';

const GENRE_ICONS = {
  28: Swords,
  12: Compass,
  16: Sparkles,
  35: Laugh,
  80: ShieldAlert,
  99: Clapperboard,
  18: Theater,
  14: Wand2,
  27: Ghost,
  10749: Heart,
  878: Rocket,
  53: Flame,
};

export default function GenreCard({ genre, active = false, to, onClick }) {
  if (!genre?.id) return null;

  const meta = GENRE_META[genre.id] || {
    gradient: 'from-violet-600/30 via-blue-700/15 to-zinc-950',
    border: 'hover:border-violet-500/50',
    iconColor: 'text-violet-400',
    tagline: 'Discover curated titles',
  };
  const Icon = GENRE_ICONS[genre.id] || Clapperboard;
  const target = to || `/genres/${genre.id}`;

  const classes = `group relative flex flex-col justify-between overflow-hidden rounded-2xl border p-5 transition-all duration-300 hover:-translate-y-1 accent-ring bg-gradient-to-br ${meta.gradient} ${
    active
      ? 'border-violet-400 shadow-lg shadow-violet-900/35 ring-1 ring-violet-400/50'
      : `border-white/10 ${meta.border}`
  }`;

  const inner = (
    <>
      <div
        className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-white/5 blur-2xl transition-transform duration-500 group-hover:scale-125"
        aria-hidden="true"
      />
      <div className="relative flex items-start justify-between gap-2">
        <div
          className={`flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-black/40 backdrop-blur-sm ${meta.iconColor}`}
        >
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>
        <ArrowUpRight
          className="h-4 w-4 text-zinc-400 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
          aria-hidden="true"
        />
      </div>
      <div className="relative mt-6">
        <h3 className="font-display text-base sm:text-lg font-bold text-white">
          {genre.name}
        </h3>
        <p className="mt-0.5 text-xs text-zinc-300/80 line-clamp-1">
          {meta.tagline}
        </p>
      </div>
    </>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={() => onClick(genre)}
        className={`${classes} text-left cursor-pointer`}
      >
        {inner}
      </button>
    );
  }

  return (
    <Link to={target} className={classes}>
      {inner}
    </Link>
  );
}
