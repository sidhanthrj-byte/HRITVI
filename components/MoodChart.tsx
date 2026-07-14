"use client";

import { useMemo, useRef, useState } from "react";
import { formatDay } from "@/lib/dates";

interface Point {
  date: string;
  mood: number;
}

/**
 * Single-series mood line (1–10) over time, with crosshair + tooltip on hover.
 * Hand-rolled SVG — one series, so no legend; the card title names it.
 */
export function MoodChart({ points, height = 180 }: { points: Point[]; height?: number }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState<number | null>(null);

  // Average mood per day (a day can have morning + evening entries)
  const daily = useMemo(() => {
    const byDay = new Map<string, number[]>();
    for (const p of points) {
      if (!byDay.has(p.date)) byDay.set(p.date, []);
      byDay.get(p.date)!.push(p.mood);
    }
    return [...byDay.entries()]
      .map(([date, moods]) => ({
        date,
        mood: moods.reduce((a, b) => a + b, 0) / moods.length,
      }))
      .sort((a, b) => (a.date < b.date ? -1 : 1));
  }, [points]);

  const W = 640;
  const H = height;
  const PAD = { l: 26, r: 10, t: 10, b: 22 };
  const iw = W - PAD.l - PAD.r;
  const ih = H - PAD.t - PAD.b;

  if (daily.length === 0) {
    return <p className="empty">No mood ratings logged yet.</p>;
  }

  const t0 = new Date(daily[0].date + "T00:00:00Z").getTime();
  const t1 = new Date(daily[daily.length - 1].date + "T00:00:00Z").getTime();
  const span = Math.max(t1 - t0, 1);

  const x = (date: string) =>
    PAD.l + ((new Date(date + "T00:00:00Z").getTime() - t0) / span) * iw;
  const y = (mood: number) => PAD.t + (1 - (mood - 1) / 9) * ih;

  const single = daily.length === 1;
  const path = daily.map((d, i) => `${i === 0 ? "M" : "L"}${x(d.date).toFixed(1)},${y(d.mood).toFixed(1)}`).join(" ");

  const onMove = (e: React.MouseEvent | React.TouchEvent) => {
    const el = wrapRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const clientX = "touches" in e ? e.touches[0]?.clientX : e.clientX;
    if (clientX == null) return;
    const px = ((clientX - rect.left) / rect.width) * W;
    let best = 0;
    let bestDist = Infinity;
    daily.forEach((d, i) => {
      const dist = Math.abs(x(d.date) - px);
      if (dist < bestDist) {
        bestDist = dist;
        best = i;
      }
    });
    setHover(best);
  };

  const h = hover != null ? daily[hover] : null;

  // x tick labels: first, last, and up to 2 between
  const tickIdx =
    daily.length <= 4
      ? daily.map((_, i) => i)
      : [0, Math.round((daily.length - 1) / 3), Math.round(((daily.length - 1) * 2) / 3), daily.length - 1];

  return (
    <div ref={wrapRef} style={{ position: "relative" }}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        style={{ width: "100%", height: "auto", display: "block", touchAction: "pan-y" }}
        onMouseMove={onMove}
        onMouseLeave={() => setHover(null)}
        onTouchStart={onMove}
        onTouchMove={onMove}
        role="img"
        aria-label="Mood over time"
      >
        {/* gridlines at 1, 4, 7, 10 */}
        {[1, 4, 7, 10].map((v) => (
          <g key={v}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(v)} y2={y(v)} stroke="#e1e0d9" strokeWidth={1} />
            <text x={PAD.l - 6} y={y(v) + 4} fontSize={11} fill="#898781" textAnchor="end">
              {v}
            </text>
          </g>
        ))}
        {/* x tick labels */}
        {tickIdx.map((i) => (
          <text
            key={daily[i].date}
            x={x(daily[i].date)}
            y={H - 6}
            fontSize={11}
            fill="#898781"
            textAnchor={i === 0 ? "start" : i === daily.length - 1 ? "end" : "middle"}
          >
            {formatDay(daily[i].date)}
          </text>
        ))}
        {/* crosshair */}
        {h && (
          <line x1={x(h.date)} x2={x(h.date)} y1={PAD.t} y2={H - PAD.b} stroke="#c3c2b7" strokeWidth={1} />
        )}
        {!single && <path d={path} fill="none" stroke="#2a78d6" strokeWidth={2} strokeLinejoin="round" />}
        {/* point markers: all points if few, otherwise only hovered */}
        {daily.map((d, i) =>
          single || daily.length <= 14 || i === hover ? (
            <circle
              key={d.date}
              cx={x(d.date)}
              cy={y(d.mood)}
              r={i === hover ? 5 : 3.5}
              fill="#2a78d6"
              stroke="#fcfcfb"
              strokeWidth={2}
            />
          ) : null
        )}
      </svg>
      {h && (
        <div
          style={{
            position: "absolute",
            top: 0,
            left: `${(x(h.date) / W) * 100}%`,
            transform: x(h.date) > W * 0.7 ? "translateX(-105%)" : "translateX(8px)",
            background: "#0b0b0b",
            color: "#fff",
            borderRadius: 7,
            padding: "4px 9px",
            fontSize: 12.5,
            pointerEvents: "none",
            whiteSpace: "nowrap",
          }}
        >
          {formatDay(h.date)} · mood {h.mood % 1 === 0 ? h.mood : h.mood.toFixed(1)}
        </div>
      )}
    </div>
  );
}
