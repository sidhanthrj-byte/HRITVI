"use client";

// Local persistence layer for the Psychological Operating System.
// Single-user, on-device: state lives in localStorage, in keeping with the
// design philosophy — the user's psychology stays with the user.

import {
  AppState,
  Construct,
  ConstructKey,
  EngineUpdate,
  MemoryEntry,
  WeatherState,
} from "./types";

const KEY = "hritvi-state-v1";

const CONSTRUCT_DEFS: Array<
  Pick<Construct, "key" | "label" | "engine">
> = [
  { key: "confidence", label: "Confidence", engine: "identity" },
  { key: "identity", label: "Identity", engine: "identity" },
  { key: "purpose", label: "Purpose", engine: "identity" },
  { key: "stress", label: "Stress", engine: "emotional" },
  { key: "recovery", label: "Recovery", engine: "emotional" },
  { key: "motivation", label: "Motivation", engine: "performance" },
  { key: "focus", label: "Focus", engine: "performance" },
  { key: "pressure", label: "Pressure response", engine: "performance" },
  { key: "relationships", label: "Relationships", engine: "relationship" },
  { key: "growth", label: "Growth", engine: "growth" },
];

export function defaultState(): AppState {
  const now = new Date().toISOString();
  const constructs = {} as AppState["constructs"];
  for (const def of CONSTRUCT_DEFS) {
    constructs[def.key] = {
      ...def,
      level: 50,
      certainty: 0.1,
      evidence: [],
      updatedAt: now,
    };
  }
  return {
    profile: null,
    constructs,
    memories: [],
    chat: [],
    weather: "sunny",
    insight: null,
    lastCheckIn: null,
  };
}

export function loadState(): AppState {
  if (typeof window === "undefined") return defaultState();
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw) as AppState;
    // Merge over defaults so new constructs added in later versions appear.
    const base = defaultState();
    return {
      ...base,
      ...parsed,
      constructs: { ...base.constructs, ...parsed.constructs },
    };
  } catch {
    return defaultState();
  }
}

export function saveState(state: AppState) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(KEY, JSON.stringify(state));
}

const clamp = (n: number, lo: number, hi: number) =>
  Math.min(hi, Math.max(lo, n));

export function applyEngineUpdates(
  state: AppState,
  updates: EngineUpdate[]
): AppState {
  const constructs = { ...state.constructs };
  for (const u of updates) {
    const c = constructs[u.construct];
    if (!c) continue;
    constructs[u.construct] = {
      ...c,
      level: clamp(c.level + clamp(u.delta, -10, 10), 0, 100),
      certainty: clamp(c.certainty * 0.8 + clamp(u.certainty, 0, 1) * 0.2 + 0.02, 0, 1),
      evidence: [u.evidence, ...c.evidence].slice(0, 12),
      updatedAt: new Date().toISOString(),
    };
  }
  return { ...state, constructs };
}

export function addMemory(
  state: AppState,
  entry: Omit<MemoryEntry, "id" | "ts">
): AppState {
  const memory: MemoryEntry = {
    ...entry,
    id: Math.random().toString(36).slice(2, 10),
    ts: new Date().toISOString(),
  };
  return { ...state, memories: [memory, ...state.memories].slice(0, 500) };
}

/** Derive weather locally from check-in signals when the companion hasn't spoken. */
export function deriveWeather(state: AppState): WeatherState {
  const c = state.constructs;
  if (c.stress.level > 75 && c.recovery.level < 35) return "storm";
  if (c.stress.level > 65) return "overloaded";
  if (c.recovery.level > 65 && c.stress.level < 40 && c.motivation.level > 60)
    return "momentum";
  if (c.focus.level > 65 && c.stress.level < 55) return "focused";
  if (c.recovery.level > 60 && c.motivation.level < 45) return "recovery";
  if (c.confidence.level < 40 || c.focus.level < 40) return "foggy";
  return "sunny";
}

export const WEATHER_META: Record<
  WeatherState,
  { label: string; color: string; line: string }
> = {
  sunny: { label: "Sunny", color: "var(--gold)", line: "A clear, open day." },
  focused: { label: "Focused", color: "var(--slate)", line: "Attention is gathered." },
  foggy: { label: "Foggy", color: "var(--lavender)", line: "A little unclear right now — that's okay." },
  overloaded: { label: "Overloaded", color: "var(--dust-blue)", line: "A lot is being carried." },
  storm: { label: "Storm", color: "var(--navy)", line: "Heavy weather. Recovery matters most today." },
  recovery: { label: "Recovery", color: "var(--sage)", line: "A season for restoring." },
  momentum: { label: "Momentum", color: "var(--turquoise)", line: "Things are moving with you." },
};
