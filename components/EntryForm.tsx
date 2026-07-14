"use client";

import { useState } from "react";
import type { Entry, Participant, Tag } from "@/lib/types";
import { createEntry, updateEntry } from "@/lib/actions";

/**
 * Mobile-first quick-add / edit form for check-in entries.
 * Tags: free-text comma-separated input + tap-to-toggle chips of existing tags.
 */
export function EntryForm({
  participants,
  allTags,
  entry,
  defaultDate,
  defaultParticipantId,
  redirectTo,
}: {
  participants: Participant[];
  allTags: Tag[];
  entry?: Entry;
  defaultDate: string;
  defaultParticipantId?: number;
  redirectTo?: string;
}) {
  const [tagText, setTagText] = useState(entry ? entry.tags.join(", ") : "");
  const [mood, setMood] = useState<string>(entry?.mood != null ? String(entry.mood) : "");

  const currentTags = new Set(
    tagText.split(",").map((t) => t.trim().toLowerCase()).filter(Boolean)
  );

  const toggleTag = (name: string) => {
    const list = tagText.split(",").map((t) => t.trim()).filter(Boolean);
    const idx = list.findIndex((t) => t.toLowerCase() === name.toLowerCase());
    if (idx >= 0) list.splice(idx, 1);
    else list.push(name);
    setTagText(list.join(", "));
  };

  return (
    <form action={entry ? updateEntry : createEntry}>
      {entry && <input type="hidden" name="id" value={entry.id} />}
      {redirectTo && <input type="hidden" name="redirect_to" value={redirectTo} />}

      <div className="form-grid">
        <label className="field">
          <span>Participant</span>
          <select name="participant_id" defaultValue={entry?.participant_id ?? defaultParticipantId ?? ""} required>
            <option value="" disabled>
              Select…
            </option>
            {participants.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
                {p.status !== "active" ? ` (${p.status})` : ""}
              </option>
            ))}
          </select>
        </label>
        <label className="field">
          <span>Date</span>
          <input type="date" name="entry_date" defaultValue={entry?.entry_date ?? defaultDate} required />
        </label>
        <label className="field">
          <span>Type</span>
          <select name="entry_type" defaultValue={entry?.entry_type ?? "morning"}>
            <option value="morning">Morning check-in</option>
            <option value="evening">Evening reflection</option>
            <option value="event">Event / voice note</option>
          </select>
        </label>
        <label className="field">
          <span>Mood / confidence (1–10)</span>
          <div className="row" style={{ gap: 8, flexWrap: "nowrap" }}>
            <input
              type="range"
              min={1}
              max={10}
              step={1}
              value={mood === "" ? 5 : Number(mood)}
              onChange={(e) => setMood(e.target.value)}
              style={{ flex: 1, accentColor: "var(--accent)" }}
              aria-label="Mood rating"
            />
            <span className="mood-pill" style={{ minWidth: 36 }}>
              {mood === "" ? "–" : mood}
            </span>
            {mood !== "" && (
              <button type="button" className="btn btn-sm" onClick={() => setMood("")}>
                clear
              </button>
            )}
          </div>
          <input type="hidden" name="mood" value={mood} />
        </label>
      </div>

      <label className="field">
        <span>Response text (what they said)</span>
        <textarea name="response_text" defaultValue={entry?.response_text ?? ""} placeholder="Paste or type their WhatsApp response…" />
      </label>

      <label className="field">
        <span>Tags (comma-separated)</span>
        <input
          type="text"
          name="tags"
          value={tagText}
          onChange={(e) => setTagText(e.target.value)}
          placeholder="poor sleep, pre-competition"
          autoComplete="off"
        />
      </label>
      {allTags.length > 0 && (
        <div className="row" style={{ gap: 6, marginTop: -6, marginBottom: 14 }}>
          {allTags.slice(0, 18).map((t) => (
            <button
              key={t.id}
              type="button"
              className="chip"
              data-on={currentTags.has(t.name.toLowerCase())}
              onClick={() => toggleTag(t.name)}
              style={{ border: "none", cursor: "pointer", font: "inherit", fontSize: 12.5 }}
            >
              {t.name}
            </button>
          ))}
        </div>
      )}

      <label className="field">
        <span>Your notes (private observations)</span>
        <textarea name="notes" defaultValue={entry?.notes ?? ""} placeholder="Anything you noticed…" style={{ minHeight: 60 }} />
      </label>

      <button className="btn btn-primary" style={{ width: "100%", justifyContent: "center", padding: "12px" }}>
        {entry ? "Save changes" : "Log entry"}
      </button>
    </form>
  );
}
