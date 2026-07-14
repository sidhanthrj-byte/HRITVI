import Link from "next/link";
import { getEntries, getParticipants } from "@/lib/data";
import { todayISO, weekStart, addDays, formatRange, formatDay } from "@/lib/dates";
import { ENTRY_TYPE_LABELS } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function WeeklyPage({
  searchParams,
}: {
  searchParams: Promise<{ week?: string }>;
}) {
  const { week } = await searchParams;
  const today = todayISO();
  const start = week && /^\d{4}-\d{2}-\d{2}$/.test(week) ? weekStart(week) : weekStart(today);
  const end = addDays(start, 6);
  const prevStart = addDays(start, -7);
  const prevEnd = addDays(start, -1);
  const isCurrentWeek = start === weekStart(today);

  const [participants, weekEntries, prevEntries] = await Promise.all([
    getParticipants(),
    getEntries({ dateFrom: start, dateTo: end }),
    getEntries({ dateFrom: prevStart, dateTo: prevEnd }),
  ]);
  const visible = participants.filter(
    (p) => p.status !== "dropped" || weekEntries.some((e) => e.participant_id === p.id)
  );

  // digest per participant
  const digest = visible.map((p) => {
    const mine = weekEntries.filter((e) => e.participant_id === p.id);
    const minePrev = prevEntries.filter((e) => e.participant_id === p.id);
    const moods = mine.filter((e) => e.mood != null).map((e) => e.mood!);
    const prevMoods = minePrev.filter((e) => e.mood != null).map((e) => e.mood!);
    const avg = moods.length ? moods.reduce((a, b) => a + b, 0) / moods.length : null;
    const prevAvg = prevMoods.length ? prevMoods.reduce((a, b) => a + b, 0) / prevMoods.length : null;
    const daysLogged = new Set(mine.map((e) => e.entry_date)).size;
    return { p, count: mine.length, daysLogged, avg, delta: avg != null && prevAvg != null ? avg - prevAvg : null };
  });

  // top tags this week across the group
  const tagCounts = new Map<string, number>();
  for (const e of weekEntries) for (const t of e.tags) tagCounts.set(t, (tagCounts.get(t) ?? 0) + 1);
  const topTags = [...tagCounts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 3);

  const days = Array.from({ length: 7 }, (_, i) => addDays(start, i));

  return (
    <>
      <div className="spread">
        <h1 className="page-title">Weekly review</h1>
        <div className="row">
          <Link href={`/weekly?week=${prevStart}`} className="btn btn-sm">
            ← Prev
          </Link>
          {!isCurrentWeek && (
            <Link href="/weekly" className="btn btn-sm">
              This week
            </Link>
          )}
          {!isCurrentWeek && (
            <Link href={`/weekly?week=${addDays(start, 7)}`} className="btn btn-sm">
              Next →
            </Link>
          )}
        </div>
      </div>
      <p className="page-sub">
        {formatRange(start, end)}
        {isCurrentWeek ? " · current week" : ""}
      </p>

      <div className="card">
        <h2>Week digest</h2>
        {weekEntries.length === 0 ? (
          <p className="empty">No entries logged this week.</p>
        ) : (
          <>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Participant</th>
                    <th>Check-ins</th>
                    <th>Days logged</th>
                    <th>Avg mood</th>
                    <th>vs last week</th>
                  </tr>
                </thead>
                <tbody>
                  {digest.map(({ p, count, daysLogged, avg, delta }) => (
                    <tr key={p.id}>
                      <td>
                        <Link href={`/participants/${p.id}`}>{p.name}</Link>
                      </td>
                      <td className="num">{count}</td>
                      <td className="num">{daysLogged} / 7</td>
                      <td className="num">{avg != null ? avg.toFixed(1) : "–"}</td>
                      <td>
                        {delta == null ? (
                          <span className="muted">–</span>
                        ) : (
                          <span className={delta > 0.05 ? "delta-up" : delta < -0.05 ? "delta-down" : "delta-flat"}>
                            {delta > 0.05 ? "↑" : delta < -0.05 ? "↓" : "→"} {delta >= 0 ? "+" : ""}
                            {delta.toFixed(1)}
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {topTags.length > 0 && (
              <p className="small" style={{ margin: "12px 0 0" }}>
                <span className="muted">Top tags this week: </span>
                {topTags.map(([name, count], i) => (
                  <span key={name}>
                    {i > 0 && " · "}
                    <Link href={`/entries?tag=${encodeURIComponent(name)}`} className="chip">
                      {name} × {count}
                    </Link>
                  </span>
                ))}
              </p>
            )}
          </>
        )}
      </div>

      <h2 style={{ fontSize: 15, margin: "22px 0 10px" }}>Check-ins side by side</h2>
      {digest
        .filter((d) => d.count > 0)
        .map(({ p }) => {
          const mine = weekEntries.filter((e) => e.participant_id === p.id);
          return (
            <div className="card" key={p.id}>
              <h2>
                <Link href={`/participants/${p.id}`}>{p.name}</Link>{" "}
                <span className="sub">— {mine.length} check-ins</span>
              </h2>
              <div style={{ display: "flex", gap: 10, overflowX: "auto", paddingBottom: 4 }}>
                {days.map((day) => {
                  const dayEntries = mine
                    .filter((e) => e.entry_date === day)
                    .sort((a, b) =>
                      ["morning", "event", "evening"].indexOf(a.entry_type) -
                      ["morning", "event", "evening"].indexOf(b.entry_type)
                    );
                  return (
                    <div
                      key={day}
                      style={{
                        flex: "0 0 168px",
                        border: "1px solid var(--grid)",
                        borderRadius: 8,
                        padding: "8px 10px",
                        background: dayEntries.length ? "var(--surface)" : "var(--chip-bg)",
                        opacity: day > today ? 0.45 : 1,
                      }}
                    >
                      <div className="small" style={{ fontWeight: 650, marginBottom: 4 }}>
                        {formatDay(day)}
                      </div>
                      {dayEntries.length === 0 ? (
                        <div className="small muted">{day > today ? "" : "no entry"}</div>
                      ) : (
                        dayEntries.map((e) => (
                          <div key={e.id} style={{ marginBottom: 6 }}>
                            <div className="row" style={{ gap: 6 }}>
                              <span className="type-pill">{ENTRY_TYPE_LABELS[e.entry_type]}</span>
                              {e.mood != null && <span className="mood-pill">{e.mood}</span>}
                            </div>
                            {e.response_text && (
                              <div
                                className="small"
                                style={{
                                  color: "var(--ink-2)",
                                  display: "-webkit-box",
                                  WebkitLineClamp: 4,
                                  WebkitBoxOrient: "vertical",
                                  overflow: "hidden",
                                }}
                                title={e.response_text}
                              >
                                {e.response_text}
                              </div>
                            )}
                          </div>
                        ))
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
    </>
  );
}
