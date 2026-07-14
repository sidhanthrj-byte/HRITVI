"use client";

import { useEffect, useRef, useState } from "react";
import { useAppState } from "@/lib/useAppState";
import { addMemory, applyEngineUpdates } from "@/lib/store";
import type { ChatMessage, CompanionResponse } from "@/lib/types";

export default function Talk() {
  const { state, update, ready } = useAppState();
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [state.chat.length, thinking]);

  async function send() {
    const text = input.trim();
    if (!text || thinking) return;
    setInput("");

    const userMsg: ChatMessage = {
      role: "user",
      text,
      ts: new Date().toISOString(),
    };
    const historyForApi = [...state.chat, userMsg];
    update((s) => ({ ...s, chat: [...s.chat, userMsg] }));
    setThinking(true);

    try {
      const res = await fetch("/api/companion", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: historyForApi, state }),
      });
      const data: CompanionResponse = await res.json();

      update((s) => {
        let next = applyEngineUpdates(s, data.engineUpdates ?? []);
        if (data.memory) {
          next = addMemory(next, {
            kind: "conversation",
            event: data.memory.event,
            emotion:
              data.memory.emotionLabel != null
                ? {
                    label: data.memory.emotionLabel,
                    intensity: data.memory.emotionIntensity ?? 0.5,
                  }
                : undefined,
            importance: data.memory.importance,
            people: data.memory.people ?? [],
            lessons: data.memory.lessons ?? undefined,
          });
        }
        return {
          ...next,
          weather: data.weather ?? next.weather,
          insight: data.insight ?? next.insight,
          chat: [
            ...next.chat,
            {
              role: "companion",
              text: data.reply,
              ts: new Date().toISOString(),
            },
          ],
        };
      });
    } catch {
      update((s) => ({
        ...s,
        chat: [
          ...s.chat,
          {
            role: "companion",
            text: "Something interrupted my thinking. Try again in a moment.",
            ts: new Date().toISOString(),
          },
        ],
      }));
    } finally {
      setThinking(false);
    }
  }

  if (!ready) return <main className="page" />;

  return (
    <main className="page" style={{ paddingTop: 40 }}>
      <p className="eyebrow" style={{ textAlign: "center", marginBottom: 26 }}>
        A quiet conversation
      </p>
      <div className="stack" style={{ gap: 14, minHeight: "50vh" }}>
        {state.chat.length === 0 && (
          <p
            className="faint"
            style={{ textAlign: "center", marginTop: 60, lineHeight: 1.7 }}
          >
            Say anything — a moment from today, something on your mind,
            <br />
            or nothing in particular.
          </p>
        )}
        {state.chat.map((m, i) => (
          <div key={i} className={`bubble ${m.role}`}>
            {m.text}
          </div>
        ))}
        {thinking && (
          <div className="bubble companion row" aria-label="thinking">
            <div className="thinking-dot" />
          </div>
        )}
        <div ref={endRef} />
      </div>
      <div
        className="row"
        style={{
          position: "sticky",
          bottom: 92,
          marginTop: 24,
          gap: 10,
        }}
      >
        <textarea
          className="text"
          rows={1}
          placeholder="…"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              send();
            }
          }}
        />
        <button className="primary" onClick={send} disabled={thinking}>
          Send
        </button>
      </div>
    </main>
  );
}
