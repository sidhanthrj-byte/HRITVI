import Link from "next/link";
import { getParticipants, getLastEntryDates } from "@/lib/data";
import { todayISO, daysBetween, formatDay } from "@/lib/dates";

export const dynamic = "force-dynamic";

export default async function ParticipantsPage() {
  const [participants, lastDates] = await Promise.all([getParticipants(), getLastEntryDates()]);
  const today = todayISO();

  return (
    <>
      <div className="spread">
        <h1 className="page-title">Participants</h1>
        <Link href="/participants/new" className="btn btn-primary btn-sm">
          + Add participant
        </Link>
      </div>
      <p className="page-sub">
        {participants.filter((p) => p.status === "active").length} active ·{" "}
        {participants.length} total
      </p>

      <div className="card">
        {participants.length === 0 ? (
          <p className="empty">No participants yet.</p>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Sport / context</th>
                  <th>Contact</th>
                  <th>Started</th>
                  <th>Status</th>
                  <th>Last entry</th>
                </tr>
              </thead>
              <tbody>
                {participants.map((p) => {
                  const last = lastDates.get(p.id);
                  const silentDays = last ? daysBetween(last, today) : null;
                  return (
                    <tr key={p.id}>
                      <td>
                        <Link href={`/participants/${p.id}`} style={{ fontWeight: 650 }}>
                          {p.name}
                        </Link>
                      </td>
                      <td>{p.sport || <span className="muted">—</span>}</td>
                      <td className="small">{p.contact || <span className="muted">—</span>}</td>
                      <td className="small num">{p.start_date ? formatDay(p.start_date) : "—"}</td>
                      <td>
                        <span className={`badge badge-${p.status}`}>{p.status}</span>
                      </td>
                      <td className="small">
                        {last ? (
                          <span style={p.status === "active" && silentDays! >= 2 ? { color: "var(--crit)", fontWeight: 600 } : undefined}>
                            {formatDay(last)}
                            {silentDays! >= 2 && p.status === "active" ? ` (${silentDays}d ago)` : ""}
                          </span>
                        ) : (
                          <span className="muted">never</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}
