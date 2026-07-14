export type ParticipantStatus = "active" | "paused" | "dropped";
export type EntryType = "morning" | "evening" | "event";

export interface Participant {
  id: number;
  name: string;
  sport: string;
  contact: string;
  start_date: string;
  status: ParticipantStatus;
}

export interface Entry {
  id: number;
  participant_id: number;
  participant_name: string;
  entry_date: string;
  entry_type: EntryType;
  response_text: string;
  mood: number | null;
  notes: string;
  tags: string[];
}

export interface Tag {
  id: number;
  name: string;
  count: number;
}

export interface Hypothesis {
  id: number;
  body: string;
  created_at: string;
}

export const ENTRY_TYPE_LABELS: Record<EntryType, string> = {
  morning: "Morning",
  evening: "Evening",
  event: "Event",
};
