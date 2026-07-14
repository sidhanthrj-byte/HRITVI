import { ParticipantForm } from "@/components/ParticipantForm";
import { todayISO } from "@/lib/dates";

export default function NewParticipantPage() {
  return (
    <>
      <h1 className="page-title">Add participant</h1>
      <p className="page-sub">A new person joining the pilot.</p>
      <div className="card" style={{ maxWidth: 640 }}>
        <ParticipantForm defaultDate={todayISO()} />
      </div>
    </>
  );
}
