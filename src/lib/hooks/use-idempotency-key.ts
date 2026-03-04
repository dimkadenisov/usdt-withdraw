"use client";

import { useCallback, useRef } from "react";
import { v4 as uuidv4 } from "uuid";

export function useIdempotencyKey() {
  const keyRef = useRef<string>(uuidv4());

  const getKey = useCallback(() => keyRef.current, []);

  const regenerate = useCallback(() => {
    keyRef.current = uuidv4();
  }, []);

  return { getKey, regenerate };
}
