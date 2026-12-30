import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function Pagination({
  currentPage = 1,
  totalPages = 1,
  onPageChange,
  disabled = false,
}) {
  const safeTotal = Math.min(Math.max(1, totalPages), 500);
  if (safeTotal <= 1) return null;

  const getPageNumbers = () => {
    const pages = [];
    const delta = 1;
    const rangeStart = Math.max(2, currentPage - delta);
    const rangeEnd = Math.min(safeTotal - 1, currentPage + delta);

    pages.push(1);
    if (rangeStart > 2) pages.push('ellipsis-start');
    for (let i = rangeStart; i <= rangeEnd; i += 1) {
      pages.push(i);
    }
    if (rangeEnd < safeTotal - 1) pages.push('ellipsis-end');
    if (safeTotal > 1) pages.push(safeTotal);

    return pages;
  };

  const handleSelect = (page) => {
    if (disabled || page < 1 || page > safeTotal || page === currentPage) return;
    onPageChange(page);
  };

  return (
    <nav
      className="mt-10 flex flex-wrap items-center justify-center gap-2"
      aria-label="Pagination"
    >
      <button
        type="button"
        onClick={() => handleSelect(currentPage - 1)}
        disabled={disabled || currentPage <= 1}
        aria-label="Previous page"
        className="inline-flex h-10 items-center gap-1 rounded-xl border border-white/10 bg-[#0f0f17] px-3.5 text-sm font-medium text-zinc-200 transition hover:border-violet-500/50 hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-40 accent-ring cursor-pointer"
      >
        <ChevronLeft className="h-4 w-4" aria-hidden="true" />
        <span className="hidden sm:inline">Prev</span>
      </button>

      {getPageNumbers().map((item) => {
        if (typeof item === 'string') {
          return (
            <span
              key={item}
              className="px-2 text-sm text-zinc-500 select-none"
              aria-hidden="true"
            >
              …
            </span>
          );
        }

        const isActive = item === currentPage;
        return (
          <button
            key={item}
            type="button"
            onClick={() => handleSelect(item)}
            disabled={disabled}
            aria-label={`Page ${item}`}
            aria-current={isActive ? 'page' : undefined}
            className={`inline-flex h-10 min-w-10 items-center justify-center rounded-xl px-3 text-sm font-semibold transition accent-ring cursor-pointer ${
              isActive
                ? 'accent-btn text-white'
                : 'border border-white/10 bg-[#0f0f17] text-zinc-300 hover:border-violet-500/50 hover:text-white'
            }`}
          >
            {item}
          </button>
        );
      })}

      <button
        type="button"
        onClick={() => handleSelect(currentPage + 1)}
        disabled={disabled || currentPage >= safeTotal}
        aria-label="Next page"
        className="inline-flex h-10 items-center gap-1 rounded-xl border border-white/10 bg-[#0f0f17] px-3.5 text-sm font-medium text-zinc-200 transition hover:border-violet-500/50 hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-40 accent-ring cursor-pointer"
      >
        <span className="hidden sm:inline">Next</span>
        <ChevronRight className="h-4 w-4" aria-hidden="true" />
      </button>
    </nav>
  );
}
