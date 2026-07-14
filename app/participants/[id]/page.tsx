import Link from "next/link";
import { notFound } from "next/navigation";
import { getParticipant, getEntries } from "@/lib/data";
import { todayISO, weekStart, addDays, formatDay } from "@/lib/dates";
import { MoodChart } from "@/components/MoodChart";
import { TagBars } from "@/components/TagBars";
import { EntryCard } from "@/components/EntryCard";

export const dynamic = "force-dynamic";

export default async function ParticipantPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const pid = Number(id);
  const [participant, entries] = await Promise.all([getParticipant(pid), getEntries({ participantId: pid })]);
  if (!participant) notFound();

  const today = todayISO();
  const thisWeekStart = weekStart(today);
  const lastWeekStart = addDays(thisWeekStart, -7);

  const moodPoints = entries
    .filter((e) => e.mood != null)
    .map((e) => ({ date: e.entry_date, mood: e.mood! }));

  const avgMood = (from: string, to: string) => {
    const moods = entries
      .filter((e) => e.mood != null && e.entry_date >= from && e.entry_date <= to)
      .map((e) => e.mood!);
    return moods.length ? moods.reduce((a, b) => a + b, 0) / moods.length : null;
  };
  const countIn = (from: string, to: string) =>
    entries.filter((e) => e.entry_date >= from && e.entry_date <= to).length;

  const thisWeekAvg = avgMood(thisWeekStart, today);
  const lastWeekAvg = avgMood(lastWeekStart, addDays(thisWeekStart, -1));
  const delta = thisWeekAvg != null && lastWeekAvg != null ? thisWeekAvg - lastWeekAvg : null;

  // tag usage for this participant
  const tagCounts = new Map<string, number>();
  for (const e of entries) for (const t of e.tags) tagCounts.set(t, (tagCounts.get(t) ?? 0) + 1);
  const tags = [...tagCounts.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count);

  return (
    <>
      <div className="spread">
        <div>
          <h1 className="page-title" style={{ marginBottom: 0 }}>
            {participant.name}{" "}
            <span className={`badge badge-${participant.status}`} style={{ verticalAlign: "middle" }}>
              {participant.status}
            </span>
          </h1>
          <p className="page-sub" style={{ marginBottom: 0 }}>
            {participant.sport || "No sport/context set"}
            {participant.contact ? ` · ${participant.contact}` : ""} · started {formatDay(participant.start_date)}
          </p>
        </div>
        <div className="row">
          <Link href={`/log?participant=${participant.id}`} className="btn btn-primary btn-sm">
            + Log check-in
          </Link>
          <Link href={`/participants/${participant.id}/edit`} className="btn btn-sm">
            Edit
          </Link>
        </div>
      </div>

      <div className="stat-row" style={{ margin: "16px 0" }}>
        <div className="stat">
          <div className="k">Entries total</div>
          <div className="v num">{entries.length}</div>
        </div>
        <div className="stat">
          <div className="k">This week</div>
          <div className="v num">{countIn(thisWeekStart, today)}</div>
          <div className="d muted">last week: {countIn(lastWeekStart, addDays(thisWeekStart, -1))}</div>
        </div>
        <div className="stat">
          <div className="k">Avg mood this week</div>
          <div className="v num">{thisWeekAvg != null ? thisWeekAvg.toFixed(1) : "–"}</div>
          {delta != null && (
            <div className={`d ${delta > 0.05 ? "delta-up" : delta < -0.05 ? "delta-down" : "delta-flat"}`}>
              {delta > 0.05 ? "↑" : delta < -0.05 ? "↓" : "→"} {delta >= 0 ? "+" : ""}
              {delta.toFixed(1)} vs last week{lastWeekAvg != null ? ` (${lastWeekAvg.toFixed(1)})` : ""}
            </div>
          )}
        </div>
      </div>

      <div className="card">
        <h2>Mood / confidence over time</h2>
        <MoodChart points={moodPoints} />
      </div>

      {tags.length > 0 && (
        <div className="card">
          <h2>Tags used</h2>
          <TagBars
            tags={tags}
            linkBase={`/entries?participant=${participant.id}&tag=`}
          />
        </div>
      )}

      <div className="card">
        <h2>
          Full timeline <span className="sub">— newest first</span>
        </h2>
        {entries.length === 0 ? (
          <p className="empty">No entries yet for {participant.name}.</p>
        ) : (
          entries.map((e) => <EntryCard key={e.id} entry={e} showParticipant={false} />)
        )}
      </div>
    </>
  );
}
