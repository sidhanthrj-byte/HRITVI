import Link from "next/link";
import { getEntries, getParticipants, getTags } from "@/lib/data";
import { EntryCard } from "@/components/EntryCard";

export const dynamic = "force-dynamic";

interface Params {
  participant?: string;
  tag?: string;
  q?: string;
  type?: string;
}

export default async function EntriesPage({ searchParams }: { searchParams: Promise<Params> }) {
  const sp = await searchParams;
  const participantId = sp.participant ? Number(sp.participant) : undefined;
  const [entries, participants, tags] = await Promise.all([
    getEntries({
      participantId,
      tag: sp.tag || undefined,
      search: sp.q || undefined,
      type: sp.type || undefined,
      limit: 300,
    }),
    getParticipants(),
    getTags(),
  ]);

  const hasFilter = !!(sp.participant || sp.tag || sp.q || sp.type);

  return (
    <>
      <div className="spread">
        <h1 className="page-title">Entries</h1>
        <div className="row">
          <a href="/api/export" className="btn btn-sm" download>
            ⬇ CSV
          </a>
          <Link href="/log" className="btn btn-primary btn-sm">
            + Log check-in
          </Link>
        </div>
      </div>
      <p className="page-sub">
        Every logged response, filterable and searchable. Export:{" "}
        <a href="/api/export">entries</a> · <a href="/api/export?what=participants">participants</a> ·{" "}
        <a href="/api/export?what=notes">notes</a>
      </p>

      <form method="GET" className="filterbar">
        <input
          type="search"
          name="q"
          placeholder="Search all responses…"
          defaultValue={sp.q ?? ""}
          style={{ flex: "2 1 180px" }}
        />
        <select name="participant" defaultValue={sp.participant ?? ""}>
          <option value="">All participants</option>
          {participants.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>
        <select name="tag" defaultValue={sp.tag ?? ""}>
          <option value="">All tags</option>
          {tags.map((t) => (
            <option key={t.id} value={t.name}>
              {t.name} ({t.count})
            </option>
          ))}
        </select>
        <select name="type" defaultValue={sp.type ?? ""}>
          <option value="">All types</option>
          <option value="morning">Morning</option>
          <option value="evening">Evening</option>
          <option value="event">Event</option>
        </select>
        <button className="btn btn-sm">Apply</button>
        {hasFilter && (
          <Link href="/entries" className="small muted">
            clear
          </Link>
        )}
      </form>

      <div className="card">
        {entries.length === 0 ? (
          <p className="empty">{hasFilter ? "Nothing matches these filters." : "No entries logged yet."}</p>
        ) : (
          <>
            <p className="small muted" style={{ margin: "0 0 4px" }}>
              {entries.length} {entries.length === 1 ? "entry" : "entries"}
              {entries.length === 300 ? " (showing latest 300)" : ""}
            </p>
            {entries.map((e) => (
              <EntryCard key={e.id} entry={e} searchTerm={sp.q} />
            ))}
          </>
        )}
      </div>
    </>
  );
}
