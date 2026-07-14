"use client";

// The Mind Atlas — worlds, not menus. docs/03-mind-atlas.md.

import Link from "next/link";
import { useAppState } from "@/lib/useAppState";

const WORLDS = [
  {
    href: "/journey",
    name: "Journey",
    place: "The world of time",
    tint: "var(--gold)",
    line: "Your life as a psychological timeline.",
  },
  {
    href: "/mind",
    name: "Mind",
    place: "The world of connections",
    tint: "var(--navy)",
    line: "A constellation of what shapes you.",
  },
  {
    href: "/memory",
    name: "Memory",
    place: "The world of moments",
    tint: "var(--sand)",
    line: "The moments that became part of you.",
  },
  {
    href: "/talk",
    name: "Companion",
    place: "The harbor",
    tint: "var(--turquoise)",
    line: "A quiet conversation, whenever you want one.",
  },
  {
    href: "/reflect",
    name: "Reflect",
    place: "The daily moment",
    tint: "var(--sage)",
    line: "Ninety seconds. Cards, not forms.",
  },
];

export default function Atlas() {
  const { state, ready } = useAppState();
  if (!ready) return <main className="page" />;

  return (
    <main className="page">
      <p className="eyebrow">The Mind Atlas</p>
      <h1 className="display" style={{ margin: "12px 0 8px" }}>
        Your inner landscape.
      </h1>
      <p className="muted" style={{ marginBottom: 34, lineHeight: 1.6 }}>
        Each world grows slowly as {state.profile?.name ?? "you"} do.
        Nothing here withers because you stayed away — this landscape reflects
        your life, not your usage.
      </p>
      <div className="stack">
        {WORLDS.map((w) => (
          <Link key={w.href} href={w.href} className="card row" style={{ gap: 20 }}>
            <div
              style={{
                width: 46,
                height: 46,
                borderRadius: "50%",
                flexShrink: 0,
                background: `radial-gradient(circle at 35% 30%, color-mix(in srgb, ${w.tint} 70%, white), ${w.tint})`,
              }}
            />
            <div>
              <p className="eyebrow" style={{ marginBottom: 3 }}>{w.place}</p>
              <h2 style={{ fontWeight: 400, fontSize: "1.35rem" }}>{w.name}</h2>
              <p className="muted" style={{ fontSize: "0.95rem" }}>{w.line}</p>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
