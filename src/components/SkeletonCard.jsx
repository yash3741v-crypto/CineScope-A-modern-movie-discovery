export default function SkeletonCard() {
  return (
    <div
      className="flex flex-col overflow-hidden rounded-2xl border border-white/6 bg-[#0f0f17]"
      aria-hidden="true"
    >
      <div className="aspect-[2/3] w-full skeleton-shimmer" />
      <div className="p-3.5 space-y-2">
        <div className="h-4 w-4/5 rounded skeleton-shimmer" />
        <div className="h-3 w-2/5 rounded skeleton-shimmer" />
      </div>
    </div>
  );
}
