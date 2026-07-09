"use client";

import { useEffect, useState } from "react";

export function useLocalStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(initialValue);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(key);
      setValue(raw ? { ...initialValue, ...JSON.parse(raw) } : initialValue);
    } catch {
      setValue(initialValue);
    } finally {
      setReady(true);
    }
  }, [initialValue, key]);

  useEffect(() => {
    if (ready) window.localStorage.setItem(key, JSON.stringify(value));
  }, [key, ready, value]);

  const reset = () => setValue(initialValue);

  return [value, setValue, reset, ready] as const;
}
