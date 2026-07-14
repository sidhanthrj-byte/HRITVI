"use client";

// The Journey world — the psychological timeline. Life events as glowing
// nodes; a life story told through psychology, not through a calendar.

import { useState } from "react";
import { useAppState } from "@/lib/useAppState";
import { addMemory } from "@/lib/store";

export default function Journey() {
  const { state, update, ready } = useAppState();
  const [adding, setAdding] = useState(false);
  const [event, setEvent] = useState("");
  const [lesson, setLesson] = useState("");
  if (!ready) return <main className="page" />;

  const events = state.memories.filter(
    (m) => m.kind === "event" || m.importance >= 0.55
  );

  return (
    <main className="page">
      <p className="eyebrow">The Journey</p>
      <h1 className="display" style={{ margin: "12px 0 8px" }}>
        Your life, in psychology.
      </h1>
      <p className="muted" style={{ marginBottom: 30 }}>
        The moments that shaped you, in the order they arrived.
      </p>

      {events.length === 0 && !adding && (
        <p className="faint" style={{ marginBottom: 26, lineHeight: 1.7 }}>
          Nothing here yet. Important reflections and conversations will
          appear as glowing nodes — or add a chapter of your story yourself.
        </p>
      )}

      <div className="stack" style={{ gap: 26 }}>
        {events.map((m) => (
          <div key={m.id} className="timeline" style={{ position: "relative" }}>
            <span className="tnode" />
            <div className="card">
              <p className="eyebrow" style={{ marginBottom: 6 }}>
                {new Date(m.ts).toLocaleDateString(undefined, {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
                {m.emotion ? ` · ${m.emotion.label}` : ""}
              </p>
              <p style={{ fontSize: "1.1rem", lineHeight: 1.55 }}>{m.event}</p>
              {m.lessons && (
                <p className="muted" style={{ marginTop: 10, fontStyle: "italic" }}>
                  Lesson: {m.lessons}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>

      {adding ? (
        <div className="card stack" style={{ marginTop: 30 }}>
          <p className="eyebrow">A moment that mattered</p>
          <textarea
            className="text"
            rows={3}
            placeholder="What happened?"
            value={event}
            onChange={(e) => setEvent(e.target.value)}
          />
          <input
            className="text"
            placeholder="What did it teach you? (optional)"
            value={lesson}
            onChange={(e) => setLesson(e.target.value)}
          />
          <div className="row">
            <button
              className="primary"
              disabled={!event.trim()}
              onClick={() => {
                update((s) =>
                  addMemory(s, {
                    kind: "event",
                    event: event.trim(),
                    importance: 0.8,
                    people: [],
                    lessons: lesson.trim() || undefined,
                  })
                );
                setEvent("");
                setLesson("");
                setAdding(false);
              }}
            >
              Keep it
            </button>
            <button className="ghost" onClick={() => setAdding(false)}>
              Not now
            </button>
          </div>
        </div>
      ) : (
        <button
          className="ghost"
          style={{ marginTop: 30 }}
          onClick={() => setAdding(true)}
        >
          Add a moment
        </button>
      )}
    </main>
  );
}
