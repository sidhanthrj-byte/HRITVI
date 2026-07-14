import { getParticipants, getTags } from "@/lib/data";
import { todayISO } from "@/lib/dates";
import { EntryForm } from "@/components/EntryForm";

export const dynamic = "force-dynamic";

export default async function LogPage({
  searchParams,
}: {
  searchParams: Promise<{ participant?: string }>;
}) {
  const { participant } = await searchParams;
  const [participants, tags] = await Promise.all([getParticipants(), getTags()]);
  const usable = participants.filter((p) => p.status !== "dropped");

  return (
    <>
      <h1 className="page-title">Log a check-in</h1>
      <p className="page-sub">Type in what came through on WhatsApp.</p>
      <div className="card" style={{ maxWidth: 640 }}>
        <EntryForm
          participants={usable}
          allTags={tags}
          defaultDate={todayISO()}
          defaultParticipantId={participant ? Number(participant) : undefined}
          redirectTo="/"
        />
      </div>
    </>
  );
}
