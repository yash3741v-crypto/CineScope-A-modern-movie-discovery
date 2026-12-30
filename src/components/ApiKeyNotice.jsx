import { ExternalLink, KeyRound, ShieldAlert, Terminal } from 'lucide-react';

export default function ApiKeyNotice({ compact = false }) {
  return (
    <div
      className={`mx-auto rounded-3xl border border-violet-500/30 bg-gradient-to-br from-[#141424] via-[#0f0f17] to-[#0b0b12] shadow-2xl shadow-violet-950/30 ${
        compact ? 'max-w-3xl p-5 sm:p-6' : 'max-w-2xl p-6 sm:p-10'
      }`}
      role="status"
    >
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl accent-gradient text-white shadow-lg shadow-violet-900/40">
          <KeyRound className="h-6 w-6" aria-hidden="true" />
        </div>
        <div className="flex-1 min-w-0">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
            Connect Your TMDB API Key
          </h2>
          <p className="mt-2 text-sm text-zinc-300 leading-relaxed">
            CineScope fetches live movies, trailers, cast details, and genres directly
            from The Movie Database (TMDB). No placeholder or fake movie data is shown.
          </p>

          <div className="mt-5 space-y-3 rounded-2xl border border-white/8 bg-black/40 p-4 text-sm">
            <div className="flex items-start gap-2.5 text-zinc-300">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-violet-500/20 text-[11px] font-bold text-violet-300">
                1
              </span>
              <span>
                Create a free account and request a v3 API Key at{' '}
                <a
                  href="https://www.themoviedb.org/settings/api"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-violet-300 underline decoration-violet-500/40 underline-offset-4 hover:text-violet-200"
                >
                  themoviedb.org/settings/api
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </span>
            </div>

            <div className="flex items-start gap-2.5 text-zinc-300">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-violet-500/20 text-[11px] font-bold text-violet-300">
                2
              </span>
              <div className="min-w-0 flex-1">
                <span>
                  Copy <code className="rounded bg-white/10 px-1.5 py-0.5 text-xs text-violet-200">.env.example</code> to{' '}
                  <code className="rounded bg-white/10 px-1.5 py-0.5 text-xs text-violet-200">.env</code> in the project root and set:
                </span>
                <div className="mt-2 flex items-center gap-2 overflow-x-auto rounded-xl border border-white/8 bg-[#07070b] px-3 py-2 font-mono text-xs text-emerald-300">
                  <Terminal className="h-3.5 w-3.5 shrink-0 text-zinc-500" aria-hidden="true" />
                  <span>VITE_TMDB_API_KEY=your_real_tmdb_v3_api_key</span>
                </div>
              </div>
            </div>

            <div className="flex items-start gap-2.5 text-zinc-300">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-violet-500/20 text-[11px] font-bold text-violet-300">
                3
              </span>
              <span>
                Restart the dev server (<code className="rounded bg-white/10 px-1.5 py-0.5 text-xs text-violet-200">npm run dev</code>) so Vite loads the environment variable.
              </span>
            </div>
          </div>

          <p className="mt-4 flex items-start gap-2 text-xs text-zinc-400 leading-relaxed">
            <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400" aria-hidden="true" />
            <span>
              Note: Vite embeds <code className="text-zinc-300">VITE_*</code> variables in the client bundle. For production deployments requiring strict key hiding, route requests through a backend proxy.
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
