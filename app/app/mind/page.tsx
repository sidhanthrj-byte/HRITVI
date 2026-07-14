"use client";

// The Mind world — not charts, a living constellation. Tap a node to see
// growth, evidence, and how certain the AI is. Transparency builds trust.

import { useState } from "react";
import { useAppState } from "@/lib/useAppState";
import type { Construct, ConstructKey } from "@/lib/types";

const POSITIONS: Record<ConstructKey, { x: number; y: number }> = {
  confidence: { x: 50, y: 18 },
  identity: { x: 78, y: 30 },
  purpose: { x: 24, y: 30 },
  motivation: { x: 65, y: 50 },
  focus: { x: 35, y: 50 },
  pressure: { x: 85, y: 65 },
  stress: { x: 15, y: 65 },
  recovery: { x: 30, y: 84 },
  relationships: { x: 70, y: 84 },
  growth: { x: 50, y: 68 },
};

const ENGINE_TINT: Record<string, string> = {
  identity: "var(--navy)",
  emotional: "var(--sage)",
  performance: "var(--slate)",
  relationship: "var(--forest)",
  growth: "var(--gold)",
};

export default function Mind() {
  const { state, ready } = useAppState();
  const [open, setOpen] = useState<ConstructKey | null>(null);
  if (!ready) return <main className="page" />;

  const selected: Construct | null = open ? state.constructs[open] : null;

  return (
    <main className="page">
      <p className="eyebrow">The Mind</p>
      <h1 className="display" style={{ margin: "12px 0 8px" }}>
        A living constellation.
      </h1>
      <p className="muted" style={{ marginBottom: 26 }}>
        Node size is where each part of you stands; touch one to see what the
        companion believes, and how certain it is.
      </p>

      <div
        style={{
          position: "relative",
          height: 420,
          borderRadius: "var(--radius)",
          background:
            "radial-gradient(ellipse at 50% 30%, color-mix(in srgb, var(--navy) 22%, var(--bg-soft)), var(--bg-soft))",
          border: "1px solid var(--line)",
          overflow: "hidden",
        }}
      >
        {Object.values(state.constructs).map((c, i) => {
          const pos = POSITIONS[c.key];
          const size = 40 + (c.level / 100) * 44;
          return (
            <button
              key={c.key}
              className="node"
              onClick={() => setOpen(open === c.key ? null : c.key)}
              style={{
                left: `${pos.x}%`,
                top: `${pos.y}%`,
                width: size,
                height: size,
                background: ENGINE_TINT[c.engine],
                opacity: 0.55 + c.certainty * 0.45,
                animationDelay: `${i * 0.6}s`,
                boxShadow:
                  open === c.key
                    ? `0 0 0 3px var(--bg), 0 0 0 5px ${ENGINE_TINT[c.engine]}`
                    : "none",
              }}
            >
              {c.label}
            </button>
          );
        })}
      </div>

      {selected && (
        <div className="card" style={{ marginTop: 22 }}>
          <p className="eyebrow" style={{ marginBottom: 6 }}>
            {selected.engine} engine
          </p>
          <h2 style={{ fontWeight: 400, fontSize: "1.5rem" }}>
            {selected.label}
          </h2>
          <p className="muted" style={{ margin: "10px 0" }}>
            Level {Math.round(selected.level)} / 100 · the companion is{" "}
            {selected.certainty < 0.3
              ? "still quite uncertain"
              : selected.certainty < 0.65
                ? "moderately confident"
                : "fairly confident"}{" "}
            about this ({Math.round(selected.certainty * 100)}%).
          </p>
          {selected.evidence.length > 0 ? (
            <>
              <p className="eyebrow" style={{ margin: "16px 0 8px" }}>
                Evidence
              </p>
              <ul style={{ listStyle: "none" }} className="stack">
                {selected.evidence.slice(0, 5).map((e, i) => (
                  <li key={i} className="muted" style={{ fontSize: "0.95rem" }}>
                    — {e}
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <p className="faint" style={{ fontSize: "0.95rem" }}>
              No evidence gathered yet — reflections and conversations will
              slowly build this.
            </p>
          )}
        </div>
      )}
    </main>
  );
}
