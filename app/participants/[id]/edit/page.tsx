import { notFound } from "next/navigation";
import { getParticipant } from "@/lib/data";
import { todayISO } from "@/lib/dates";
import { ParticipantForm } from "@/components/ParticipantForm";
import { deleteParticipant } from "@/lib/actions";

export const dynamic = "force-dynamic";

export default async function EditParticipantPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const participant = await getParticipant(Number(id));
  if (!participant) notFound();

  return (
    <>
      <h1 className="page-title">Edit {participant.name}</h1>
      <p className="page-sub">Update details or change status.</p>
      <div className="card" style={{ maxWidth: 640 }}>
        <ParticipantForm participant={participant} defaultDate={todayISO()} />
      </div>
      <div className="card" style={{ maxWidth: 640, borderColor: "color-mix(in srgb, var(--crit) 35%, transparent)" }}>
        <h2>Danger zone</h2>
        <p className="small muted" style={{ marginTop: 0 }}>
          Deleting removes this participant and all of their entries permanently. Prefer setting
          status to &ldquo;dropped&rdquo; to keep the data.
        </p>
        <form action={deleteParticipant}>
          <input type="hidden" name="id" value={participant.id} />
          <button className="btn btn-danger btn-sm">Delete participant &amp; all data</button>
        </form>
      </div>
    </>
  );
}
