import { Film } from 'lucide-react';

export default function EmptyState({
  icon: Icon = Film,
  title = 'No results found',
  description = 'Try adjusting your search or filter criteria.',
  action,
}) {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center justify-center rounded-3xl border border-dashed border-white/12 bg-[#0f0f17]/70 px-6 py-14 text-center">
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-violet-500/25 bg-violet-500/10 text-violet-400">
        <Icon className="h-7 w-7" aria-hidden="true" />
      </div>
      <h3 className="font-display text-xl font-semibold text-white">{title}</h3>
      <p className="mt-2 text-sm text-zinc-400 leading-relaxed">{description}</p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
