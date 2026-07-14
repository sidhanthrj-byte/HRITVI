import type { Participant } from "@/lib/types";
import { createParticipant, updateParticipant } from "@/lib/actions";

export function ParticipantForm({ participant, defaultDate }: { participant?: Participant; defaultDate: string }) {
  return (
    <form action={participant ? updateParticipant : createParticipant}>
      {participant && <input type="hidden" name="id" value={participant.id} />}
      <div className="form-grid">
        <label className="field">
          <span>Name</span>
          <input type="text" name="name" defaultValue={participant?.name ?? ""} required autoFocus={!participant} />
        </label>
        <label className="field">
          <span>Sport / context</span>
          <input type="text" name="sport" defaultValue={participant?.sport ?? ""} placeholder="e.g. Cricket — state U19" />
        </label>
        <label className="field">
          <span>Contact (phone / WhatsApp)</span>
          <input type="text" name="contact" defaultValue={participant?.contact ?? ""} placeholder="+91 …" />
        </label>
        <label className="field">
          <span>Start date</span>
          <input type="date" name="start_date" defaultValue={participant?.start_date ?? defaultDate} required />
        </label>
        <label className="field">
          <span>Status</span>
          <select name="status" defaultValue={participant?.status ?? "active"}>
            <option value="active">Active</option>
            <option value="paused">Paused</option>
            <option value="dropped">Dropped</option>
          </select>
        </label>
      </div>
      <button className="btn btn-primary">{participant ? "Save changes" : "Add participant"}</button>
    </form>
  );
}
