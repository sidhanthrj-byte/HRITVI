import Link from "next/link";
import type { Entry } from "@/lib/types";
import { ENTRY_TYPE_LABELS } from "@/lib/types";
import { formatDay } from "@/lib/dates";
import { deleteEntry } from "@/lib/actions";

function highlight(text: string, q?: string): React.ReactNode {
  if (!q) return text;
  const idx = text.toLowerCase().indexOf(q.toLowerCase());
  if (idx === -1) return text;
  return (
    <>
      {text.slice(0, idx)}
      <mark>{text.slice(idx, idx + q.length)}</mark>
      {highlight(text.slice(idx + q.length), q)}
    </>
  );
}

export function EntryCard({
  entry,
  showParticipant = true,
  searchTerm,
}: {
  entry: Entry;
  showParticipant?: boolean;
  searchTerm?: string;
}) {
  return (
    <div className="entry">
      <div className="entry-head">
        {showParticipant && (
          <Link href={`/participants/${entry.participant_id}`} style={{ fontWeight: 650 }}>
            {entry.participant_name}
          </Link>
        )}
        <span className="small muted">{formatDay(entry.entry_date)}</span>
        <span className="type-pill">{ENTRY_TYPE_LABELS[entry.entry_type]}</span>
        {entry.mood != null && <span className="mood-pill">{entry.mood}</span>}
        <span style={{ marginLeft: "auto" }} className="row">
          <Link href={`/entries/${entry.id}/edit`} className="small muted">
            edit
          </Link>
          <form action={deleteEntry} style={{ display: "inline" }}>
            <input type="hidden" name="id" value={entry.id} />
            <button
              className="small"
              style={{ background: "none", border: "none", color: "var(--muted)", cursor: "pointer", padding: 0, font: "inherit", fontSize: 13 }}
            >
              delete
            </button>
          </form>
        </span>
      </div>
      {entry.response_text && <p className="entry-text">{highlight(entry.response_text, searchTerm)}</p>}
      {entry.tags.length > 0 && (
        <div className="row" style={{ gap: 6, margin: "6px 0 0" }}>
          {entry.tags.map((t) => (
            <Link key={t} href={`/entries?tag=${encodeURIComponent(t)}`} className="chip">
              {t}
            </Link>
          ))}
        </div>
      )}
      {entry.notes && <p className="entry-notes">{highlight(entry.notes, searchTerm)}</p>}
    </div>
  );
}
