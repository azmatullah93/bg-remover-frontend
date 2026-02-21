"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export function useObjectUrl(): [
  string | null,
  (source: Blob | File | null) => void,
  () => void
] {
  const [url, setUrl] = useState<string | null>(null);
  const currentUrlRef = useRef<string | null>(null);

  const set = useCallback((source: Blob | File | null) => {
    if (currentUrlRef.current) {
      URL.revokeObjectURL(currentUrlRef.current);
      currentUrlRef.current = null;
    }
    if (source) {
      const newUrl = URL.createObjectURL(source);
      currentUrlRef.current = newUrl;
      setUrl(newUrl);
    } else {
      setUrl(null);
    }
  }, []);

  const clear = useCallback(() => {
    set(null);
  }, [set]);

  useEffect(() => {
    return () => {
      if (currentUrlRef.current) {
        URL.revokeObjectURL(currentUrlRef.current);
        currentUrlRef.current = null;
      }
    };
  }, []);

  return [url, set, clear];
}
