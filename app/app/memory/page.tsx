"use client";

// The Memory world — large cards, everything searchable, every memory
// treated as valuable. Multi-layer memories, displayed gently.

import { useState } from "react";
import { useAppState } from "@/lib/useAppState";

const KIND_LABEL: Record<string, string> = {
  "check-in": "Check-in",
  conversation: "Conversation",
  reflection: "Reflection",
  event: "Life moment",
};

export default function Memory() {
  const { state, ready } = useAppState();
  const [q, setQ] = useState("");
  if (!ready) return <main className="page" />;

  const needle = q.trim().toLowerCase();
  const memories = state.memories.filter(
    (m) =>
      !needle ||
      m.event.toLowerCase().includes(needle) ||
      (m.lessons ?? "").toLowerCase().includes(needle) ||
      m.people.some((p) => p.toLowerCase().includes(needle))
  );

  return (
    <main className="page">
      <p className="eyebrow">Memory</p>
      <h1 className="display" style={{ margin: "12px 0 8px" }}>
        The moments kept.
      </h1>
      <input
        className="text"
        placeholder="Search memories…"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        style={{ margin: "18px 0 26px" }}
      />

      {memories.length === 0 && (
        <p className="faint" style={{ lineHeight: 1.7 }}>
          {state.memories.length === 0
            ? "No memories yet. Reflections, conversations, and life moments will gather here."
            : "Nothing matches that search."}
        </p>
      )}

      <div className="stack">
        {memories.map((m) => (
          <div key={m.id} className="card">
            <div className="row" style={{ justifyContent: "space-between" }}>
              <p className="eyebrow">{KIND_LABEL[m.kind] ?? m.kind}</p>
              <p className="faint sans" style={{ fontSize: "0.78rem" }}>
                {new Date(m.ts).toLocaleDateString()}
              </p>
            </div>
            <p style={{ margin: "10px 0 0", lineHeight: 1.55 }}>{m.event}</p>
            {(m.emotion || m.people.length > 0 || m.lessons) && (
              <p className="muted" style={{ marginTop: 10, fontSize: "0.92rem" }}>
                {m.emotion && <>Felt: {m.emotion.label}. </>}
                {m.people.length > 0 && <>With: {m.people.join(", ")}. </>}
                {m.lessons && <>Lesson: {m.lessons}</>}
              </p>
            )}
          </div>
        ))}
      </div>
    </main>
  );
}
