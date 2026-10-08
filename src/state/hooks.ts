import { useEffect, useState } from 'react';

// Persists source state to localStorage via the given load/save functions.
// Lazy-initialized once; writes back on every change. Derived data
// (scored lists, readiness, gaps) must never go through here —
// only source state: profile, applications, saved ids.
export function usePersistentState<T>(
  load: () => T,
  save: (value: T) => void,
): [T, React.Dispatch<React.SetStateAction<T>>] {
  const [value, setValue] = useState<T>(load);

  useEffect(() => {
    save(value);
  }, [value, save]);

  return [value, setValue];
}
