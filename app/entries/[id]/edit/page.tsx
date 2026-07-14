import { notFound } from "next/navigation";
import { getEntry, getParticipants, getTags } from "@/lib/data";
import { todayISO } from "@/lib/dates";
import { EntryForm } from "@/components/EntryForm";

export const dynamic = "force-dynamic";

export default async function EditEntryPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [entry, participants, tags] = await Promise.all([
    getEntry(Number(id)),
    getParticipants(),
    getTags(),
  ]);
  if (!entry) notFound();

  return (
    <>
      <h1 className="page-title">Edit entry</h1>
      <p className="page-sub">
        {entry.participant_name} · {entry.entry_date}
      </p>
      <div className="card" style={{ maxWidth: 640 }}>
        <EntryForm participants={participants} allTags={tags} entry={entry} defaultDate={todayISO()} />
      </div>
    </>
  );
}
