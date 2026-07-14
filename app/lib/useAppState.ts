"use client";

import { useCallback, useEffect, useState } from "react";
import { AppState } from "./types";
import { defaultState, loadState, saveState } from "./store";

/** Load state after mount (localStorage is client-only) and persist on change. */
export function useAppState() {
  const [state, setState] = useState<AppState>(defaultState);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setState(loadState());
    setReady(true);
  }, []);

  const update = useCallback((fn: (s: AppState) => AppState) => {
    setState((prev) => {
      const next = fn(prev);
      saveState(next);
      return next;
    });
  }, []);

  return { state, update, ready };
}
