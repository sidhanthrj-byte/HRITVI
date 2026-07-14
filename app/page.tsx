import Link from "next/link";
import {
  getParticipants,
  getLastEntryDates,
  getTypesLoggedOn,
  getOutreachDone,
} from "@/lib/data";
import { todayISO, daysBetween, formatDayLong } from "@/lib/dates";
import { toggleOutreach } from "@/lib/actions";
import { SubmitCheckbox } from "@/components/SubmitCheckbox";

export const dynamic = "force-dynamic";

export default async function TodayPage() {
  const today = todayISO();
  const [participants, lastDates, loggedToday, outreachDone] = await Promise.all([
    getParticipants(),
    getLastEntryDates(),
    getTypesLoggedOn(today),
    getOutreachDone(today),
  ]);
  const active = participants.filter((p) => p.status === "active");

  const flagged = active.filter((p) => {
    const last = lastDates.get(p.id);
    if (!last) return daysBetween(p.start_date, today) >= 2;
    return daysBetween(last, today) >= 2;
  });

  const fullyLogged = active.filter(
    (p) => loggedToday.get(p.id)?.has("morning") && loggedToday.get(p.id)?.has("evening")
  ).length;

  return (
    <>
      <h1 className="page-title">Today</h1>
      <p className="page-sub">{formatDayLong(today)}</p>

      {active.length === 0 ? (
        <div className="card">
          <p className="empty">
            No active participants yet. <Link href="/participants/new">Add your first participant</Link> to
            get started.
          </p>
        </div>
      ) : (
        <>
          <div className="stat-row" style={{ marginBottom: 16 }}>
            <div className="stat">
              <div className="k">Active participants</div>
              <div className="v num">{active.length}</div>
            </div>
            <div className="stat">
              <div className="k">Fully logged today</div>
              <div className="v num">
                {fullyLogged}
                <span className="muted" style={{ fontSize: 15, fontWeight: 500 }}> / {active.length}</span>
              </div>
            </div>
            <div className="stat">
              <div className="k">Needs follow-up</div>
              <div className="v num" style={flagged.length > 0 ? { color: "var(--crit)" } : undefined}>
                {flagged.length}
              </div>
            </div>
          </div>

          {flagged.length > 0 && (
            <div className="card" style={{ borderColor: "color-mix(in srgb, var(--crit) 35%, transparent)" }}>
              <h2>⚠ No check-in for 2+ days</h2>
              <div className="row" style={{ gap: 8 }}>
                {flagged.map((p) => {
                  const last = lastDates.get(p.id);
                  return (
                    <Link key={p.id} href={`/participants/${p.id}`} className="badge badge-flag">
                      {p.name} · {last ? `${daysBetween(last, today)}d silent` : "never logged"}
                    </Link>
                  );
                })}
              </div>
            </div>
          )}

          <div className="grid-2">
            <div className="card">
              <h2>
                Check-in status <span className="sub">— logged today</span>
              </h2>
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Participant</th>
                      <th>Morning</th>
                      <th>Evening</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    {active.map((p) => {
                      const types = loggedToday.get(p.id) ?? new Set();
                      return (
                        <tr key={p.id}>
                          <td>
                            <Link href={`/participants/${p.id}`}>{p.name}</Link>
                          </td>
                          <td>
                            {types.has("morning") ? (
                              <span className="badge badge-ok">✓ logged</span>
                            ) : (
                              <span className="badge badge-pending">pending</span>
                            )}
                          </td>
                          <td>
                            {types.has("evening") ? (
                              <span className="badge badge-ok">✓ logged</span>
                            ) : (
                              <span className="badge badge-pending">pending</span>
                            )}
                          </td>
                          <td>
                            <Link href={`/log?participant=${p.id}`} className="btn btn-sm">
                              + Log
                            </Link>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="card">
              <h2>
                Outreach checklist <span className="sub">— tick as you message on WhatsApp</span>
              </h2>
              {active.map((p) => {
                const done = outreachDone.has(p.id);
                return (
                  <form key={p.id} action={toggleOutreach} className="checkrow">
                    <input type="hidden" name="day" value={today} />
                    <input type="hidden" name="participant_id" value={p.id} />
                    <input type="hidden" name="done" value={done ? "0" : "1"} />
                    <SubmitCheckbox checked={done} />
                    <span className={done ? "name-done" : ""}>{p.name}</span>
                    {p.contact && <span className="small muted" style={{ marginLeft: "auto" }}>{p.contact}</span>}
                  </form>
                );
              })}
              <p className="small muted" style={{ margin: "10px 0 0" }}>
                Resets each day. {outreachDone.size}/{active.length} messaged today.
              </p>
            </div>
          </div>
        </>
      )}
    </>
  );
}
