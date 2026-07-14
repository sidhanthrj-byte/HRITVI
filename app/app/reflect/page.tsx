"use client";

// Daily check-in: never forms, never questionnaires. Cards, one at a time.
// Under two minutes, always. Each answer silently feeds the engines.

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useAppState } from "@/lib/useAppState";
import { addMemory, deriveWeather } from "@/lib/store";
import type { ConstructKey } from "@/lib/types";

const SKIES = [
  { label: "Clear", emoji: "☀️", stress: -3, recovery: 2 },
  { label: "Bright spells", emoji: "🌤", stress: -1, recovery: 1 },
  { label: "Overcast", emoji: "☁️", stress: 2, recovery: -1 },
  { label: "Rain", emoji: "🌧", stress: 4, recovery: -2 },
  { label: "Storm", emoji: "⛈", stress: 7, recovery: -4 },
];

const EMOTIONS = [
  "calm", "proud", "tired", "anxious", "grateful",
  "frustrated", "hopeful", "flat", "energised", "lonely",
];

export default function Reflect() {
  const { state, update, ready } = useAppState();
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [sky, setSky] = useState<number | null>(null);
  const [emotions, setEmotions] = useState<string[]>([]);
  const [energy, setEnergy] = useState(50);
  const [sentence, setSentence] = useState("");

  if (!ready) return <main className="page" />;

  function finish() {
    update((s) => {
      const chosenSky = sky != null ? SKIES[sky] : null;
      const constructs = { ...s.constructs };
      const bump = (k: ConstructKey, d: number) => {
        const c = constructs[k];
        constructs[k] = {
          ...c,
          level: Math.min(100, Math.max(0, c.level + d)),
          certainty: Math.min(1, c.certainty + 0.03),
          updatedAt: new Date().toISOString(),
        };
      };
      if (chosenSky) {
        bump("stress", chosenSky.stress);
        bump("recovery", chosenSky.recovery);
      }
      bump("motivation", Math.round((energy - 50) / 10));
      bump("focus", Math.round((energy - 50) / 14));

      let next: typeof s = {
        ...s,
        constructs,
        lastCheckIn: new Date().toISOString(),
      };
      next = addMemory(next, {
        kind: "check-in",
        event:
          sentence.trim() ||
          `Checked in: ${chosenSky?.label ?? "no sky"}, feeling ${
            emotions.join(", ") || "unspecified"
          }.`,
        emotion: emotions[0]
          ? { label: emotions[0], intensity: 0.5 }
          : undefined,
        importance: sentence.trim() ? 0.5 : 0.25,
        people: [],
      });
      return { ...next, weather: deriveWeather(next) };
    });
    router.push("/");
  }

  const cards = [
    <div key="sky" className="stack" style={{ alignItems: "center", gap: 26 }}>
      <h1 className="display">Choose today&rsquo;s sky.</h1>
      <div className="row" style={{ flexWrap: "wrap", justifyContent: "center" }}>
        {SKIES.map((s, i) => (
          <button
            key={s.label}
            className="card"
            style={{
              cursor: "pointer",
              padding: "18px 20px",
              fontSize: "1.6rem",
              outline: sky === i ? "2px solid var(--ocean)" : "none",
            }}
            onClick={() => setSky(i)}
            aria-label={s.label}
          >
            {s.emoji}
          </button>
        ))}
      </div>
    </div>,

    <div key="emotions" className="stack" style={{ alignItems: "center", gap: 26 }}>
      <h1 className="display">Pick what&rsquo;s present.</h1>
      <p className="faint">Up to three.</p>
      <div className="row" style={{ flexWrap: "wrap", justifyContent: "center", gap: 10 }}>
        {EMOTIONS.map((e) => {
          const on = emotions.includes(e);
          return (
            <button
              key={e}
              className="ghost"
              style={{
                background: on ? "var(--ink)" : "transparent",
                color: on ? "var(--bg)" : "var(--ink-soft)",
              }}
              onClick={() =>
                setEmotions((prev) =>
                  on
                    ? prev.filter((x) => x !== e)
                    : prev.length < 3
                      ? [...prev, e]
                      : prev
                )
              }
            >
              {e}
            </button>
          );
        })}
      </div>
    </div>,

    <div key="energy" className="stack" style={{ alignItems: "center", gap: 30 }}>
      <h1 className="display">Move one slider.</h1>
      <p className="muted">How much of you is available today?</p>
      <input
        type="range"
        min={0}
        max={100}
        value={energy}
        onChange={(e) => setEnergy(Number(e.target.value))}
        style={{ maxWidth: 360 }}
      />
    </div>,

    <div key="sentence" className="stack" style={{ alignItems: "center", gap: 26 }}>
      <h1 className="display">Complete one sentence.</h1>
      <div style={{ width: "100%", maxWidth: 440 }}>
        <p className="muted" style={{ marginBottom: 10 }}>
          Today, the thing that mattered most was…
        </p>
        <textarea
          className="text"
          rows={3}
          value={sentence}
          onChange={(e) => setSentence(e.target.value)}
        />
      </div>
    </div>,
  ];

  const last = step === cards.length - 1;

  return (
    <main className="page" style={{ textAlign: "center", paddingTop: 90 }}>
      {cards[step]}
      <div
        className="row"
        style={{ justifyContent: "center", gap: 16, marginTop: 46 }}
      >
        <button
          className="ghost"
          onClick={() => (last ? finish() : setStep(step + 1))}
        >
          Skip
        </button>
        <button
          className="primary"
          onClick={() => (last ? finish() : setStep(step + 1))}
        >
          {last ? "Done" : "Next"}
        </button>
      </div>
      <p className="faint sans" style={{ marginTop: 30, fontSize: "0.8rem" }}>
        {step + 1} of {cards.length}
      </p>
    </main>
  );
}
