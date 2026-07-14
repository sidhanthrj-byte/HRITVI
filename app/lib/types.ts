// Core data model of the Psychological Operating System.
// Mirrors docs/01-psychological-operating-system.md and docs/02-memory-timeline-understanding.md.

export type EngineKey =
  | "identity"
  | "emotional"
  | "performance"
  | "relationship"
  | "growth";

export type ConstructKey =
  | "confidence"
  | "identity"
  | "purpose"
  | "stress"
  | "recovery"
  | "motivation"
  | "focus"
  | "pressure"
  | "relationships"
  | "growth";

export interface Construct {
  key: ConstructKey;
  label: string;
  engine: EngineKey;
  /** 0–100 current level, updated by check-ins and companion inferences */
  level: number;
  /** 0–1: how certain the system is about this level */
  certainty: number;
  /** Recent evidence notes, newest first (capped) */
  evidence: string[];
  updatedAt: string;
}

export type WeatherState =
  | "sunny"
  | "focused"
  | "foggy"
  | "overloaded"
  | "storm"
  | "recovery"
  | "momentum";

export type MemoryKind = "check-in" | "conversation" | "reflection" | "event";

/** Multi-layer memory — every memory carries more than the event itself. */
export interface MemoryEntry {
  id: string;
  ts: string;
  kind: MemoryKind;
  event: string;
  emotion?: { label: string; intensity: number };
  importance: number; // 0–1
  people: string[];
  lessons?: string;
  impact?: Partial<Record<ConstructKey, number>>;
}

export interface ChatMessage {
  role: "user" | "companion";
  text: string;
  ts: string;
}

export interface Profile {
  name: string;
  pursuit: string; // e.g. "football", "medicine", "music"
  createdAt: string;
}

export interface AppState {
  profile: Profile | null;
  constructs: Record<ConstructKey, Construct>;
  memories: MemoryEntry[];
  chat: ChatMessage[];
  weather: WeatherState;
  /** Most recent companion observation shown on the home screen */
  insight: string | null;
  lastCheckIn: string | null;
}

/** One engine-update instruction returned by the companion (the engine update contract). */
export interface EngineUpdate {
  construct: ConstructKey;
  delta: number; // -10..10
  evidence: string;
  certainty: number; // 0–1
}

/** Structured response from the companion API. */
export interface CompanionResponse {
  reply: string;
  engineUpdates: EngineUpdate[];
  memory: {
    event: string;
    emotionLabel: string | null;
    emotionIntensity: number | null;
    importance: number;
    people: string[];
    lessons: string | null;
  } | null;
  weather: WeatherState;
  insight: string | null;
}
