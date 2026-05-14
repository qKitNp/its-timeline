"use client";

import { useEffect, useState } from "react";

export function useLocalStorage(key: string, initialValue: number) {
  const [value, setValue] = useState(initialValue);

  useEffect(() => {
    const stored = window.localStorage.getItem(key);
    if (stored) {
      setValue(Number(stored));
    }
  }, [key]);

  const updateValue = (nextValue: number) => {
    setValue(nextValue);
    window.localStorage.setItem(key, String(nextValue));
  };

  return [value, updateValue] as const;
}
