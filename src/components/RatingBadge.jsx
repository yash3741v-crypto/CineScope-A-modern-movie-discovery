import { Star } from 'lucide-react';
import { formatRating, getRatingTone } from '../utils/helpers';

export default function RatingBadge({ rating, size = 'sm', className = '' }) {
  const tone = getRatingTone(rating);
  const formatted = formatRating(rating);
  const sizeClasses =
    size === 'lg'
      ? 'px-3 py-1.5 text-sm gap-1.5'
      : size === 'md'
        ? 'px-2.5 py-1 text-xs gap-1'
        : 'px-2 py-0.5 text-[11px] gap-1';

  return (
    <span
      className={`inline-flex items-center rounded-full border font-semibold backdrop-blur-md ${tone} ${sizeClasses} ${className}`}
      aria-label={rating > 0 ? `Rated ${formatted} out of 10` : 'Not yet rated'}
    >
      <Star
        className={size === 'lg' ? 'h-3.5 w-3.5 fill-current' : 'h-3 w-3 fill-current'}
        aria-hidden="true"
      />
      <span>{formatted}</span>
    </span>
  );
}
