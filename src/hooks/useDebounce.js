import { useEffect, useState } from 'react';

/**
 * Debounce a changing value so expensive side effects (like search API calls)
 * only execute after the user stops typing for `delay` ms.
 */
export default function useDebounce(value, delay = 400) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}
