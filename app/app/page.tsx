"use client";

import Link from "next/link";
import { useState } from "react";
import Orb from "@/components/Orb";
import { useAppState } from "@/lib/useAppState";
import { WEATHER_META } from "@/lib/store";

function greeting() {
  const h = new Date().getHours();
  if (h < 5) return "Hello";
  if (h < 12) return "Good morning";
  if (h < 18) return "Good afternoon";
  return "Good evening";
}

export default function Home() {
  const { state, update, ready } = useAppState();
  const [name, setName] = useState("");
  const [pursuit, setPursuit] = useState("");

  if (!ready) return <main className="page" />;

  // First arrival: one quiet question, nothing else.
  if (!state.profile) {
    return (
      <main className="page" style={{ textAlign: "center", paddingTop: 90 }}>
        <div className="stack" style={{ gap: 30, alignItems: "center" }}>
          <Orb weather="sunny" />
          <h1 className="display">Welcome.</h1>
          <p className="muted" style={{ maxWidth: 420 }}>
            This is a quiet place that will slowly come to understand you.
            Two small things, and we begin.
          </p>
          <div className="stack" style={{ width: "100%", maxWidth: 380 }}>
            <input
              className="text"
              placeholder="What should I call you?"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <input
              className="text"
              placeholder="What do you pursue? (a sport, a craft…)"
              value={pursuit}
              onChange={(e) => setPursuit(e.target.value)}
            />
            <button
              className="primary"
              disabled={!name.trim()}
              onClick={() =>
                update((s) => ({
                  ...s,
                  profile: {
                    name: name.trim(),
                    pursuit: pursuit.trim() || "your pursuit",
                    createdAt: new Date().toISOString(),
                  },
                }))
              }
            >
              Begin
            </button>
          </div>
        </div>
      </main>
    );
  }

  const meta = WEATHER_META[state.weather];
  const insight =
    state.insight ??
    (state.memories.length === 0
      ? "I don't know you yet. A first reflection would help me begin to."
      : meta.line);

  return (
    <main className="page" style={{ textAlign: "center", paddingTop: 70 }}>
      <div className="stack" style={{ gap: 34, alignItems: "center" }}>
        <p className="eyebrow">{meta.label}</p>
        <Orb weather={state.weather} />
        <h1 className="display">
          {greeting()}, {state.profile.name}.
        </h1>
        <p className="muted" style={{ maxWidth: 440, lineHeight: 1.6 }}>
          {insight}
        </p>
        <div className="row" style={{ justifyContent: "center", gap: 16 }}>
          <Link href="/reflect">
            <button className="primary">Reflect</button>
          </Link>
          <Link href="/talk">
            <button className="ghost">Talk</button>
          </Link>
        </div>
      </div>
    </main>
  );
}
