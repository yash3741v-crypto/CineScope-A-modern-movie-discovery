import { useRef } from 'react';
import { Loader2, Search, X } from 'lucide-react';

export default function SearchBar({
  value,
  onChange,
  onSubmit,
  onClear,
  placeholder = 'Search movies by title...',
  loading = false,
  autoFocus = false,
  size = 'md',
  className = '',
  inputId = 'cinescope-search',
}) {
  const inputRef = useRef(null);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (onSubmit) onSubmit(value);
  };

  const handleClear = () => {
    if (onClear) {
      onClear();
    } else if (onChange) {
      onChange('');
    }
    inputRef.current?.focus();
  };

  const padding = size === 'lg' ? 'py-4 pl-12 pr-12 text-base' : 'py-2.5 pl-10 pr-10 text-sm';

  return (
    <form
      onSubmit={handleSubmit}
      role="search"
      className={`relative w-full ${className}`}
    >
      <label htmlFor={inputId} className="sr-only">
        {placeholder}
      </label>
      <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-zinc-400">
        {loading ? (
          <Loader2
            className={`${size === 'lg' ? 'h-5 w-5' : 'h-4 w-4'} animate-spin text-violet-400`}
            aria-hidden="true"
          />
        ) : (
          <Search
            className={size === 'lg' ? 'h-5 w-5' : 'h-4 w-4'}
            aria-hidden="true"
          />
        )}
      </div>

      <input
        ref={inputRef}
        id={inputId}
        type="search"
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        placeholder={placeholder}
        autoFocus={autoFocus}
        autoComplete="off"
        className={`w-full rounded-2xl border border-white/12 bg-[#11111b]/90 text-white placeholder-zinc-500 shadow-inner transition focus:border-violet-500/70 focus:bg-[#151523] focus:outline-none focus:ring-2 focus:ring-violet-500/25 [&::-webkit-search-cancel-button]:hidden ${padding}`}
      />

      {value && (
        <button
          type="button"
          onClick={handleClear}
          aria-label="Clear search"
          className="absolute inset-y-0 right-2 flex items-center justify-center rounded-lg px-2 text-zinc-400 transition hover:text-white accent-ring cursor-pointer"
        >
          <X className={size === 'lg' ? 'h-5 w-5' : 'h-4 w-4'} aria-hidden="true" />
        </button>
      )}
    </form>
  );
}
