import { useState } from 'react';
import { User } from 'lucide-react';
import { getProfileUrl } from '../utils/helpers';

function CastCard({ person }) {
  const [imgError, setImgError] = useState(false);
  const profileUrl = !imgError ? getProfileUrl(person.profile_path, 'w185') : null;

  return (
    <div className="w-[132px] sm:w-[148px] shrink-0 snap-start overflow-hidden rounded-2xl border border-white/8 bg-[#0f0f17] transition hover:border-violet-500/35">
      <div className="aspect-[2/3] w-full overflow-hidden bg-[#151521]">
        {profileUrl ? (
          <img
            src={profileUrl}
            alt={person.name}
            loading="lazy"
            decoding="async"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover object-top"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#1b1b2d] to-[#0f0f17] text-zinc-600">
            <User className="h-10 w-10" aria-hidden="true" />
          </div>
        )}
      </div>
      <div className="p-3">
        <p className="truncate text-sm font-semibold text-white">{person.name}</p>
        <p className="mt-0.5 truncate text-xs text-zinc-400">
          {person.character || 'Cast Member'}
        </p>
      </div>
    </div>
  );
}

export default function CastSection({ cast = [] }) {
  if (!Array.isArray(cast) || cast.length === 0) {
    return null;
  }

  const topCast = cast.slice(0, 18);

  return (
    <section aria-label="Top Billed Cast">
      <div className="mb-5 flex items-center gap-2.5">
        <span className="h-6 w-1 rounded-full accent-gradient" aria-hidden="true" />
        <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
          Top Cast
        </h2>
        <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-xs font-medium text-zinc-400">
          {topCast.length}
        </span>
      </div>
      <div className="no-scrollbar flex gap-3.5 overflow-x-auto pb-3 snap-x snap-mandatory">
        {topCast.map((person) => (
          <CastCard key={person.cast_id || `${person.id}-${person.character}`} person={person} />
        ))}
      </div>
    </section>
  );
}
