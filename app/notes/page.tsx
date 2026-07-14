import { getHypotheses } from "@/lib/data";
import { addHypothesis, deleteHypothesis } from "@/lib/actions";

export const dynamic = "force-dynamic";

export default async function NotesPage() {
  const notes = await getHypotheses();

  return (
    <>
      <h1 className="page-title">Notes &amp; hypotheses</h1>
      <p className="page-sub">
        Your running observation log — separate from participant entries. e.g. &ldquo;noticing
        Tuesday dips for 3 of my cricketers&rdquo;.
      </p>

      <div className="card" style={{ maxWidth: 640 }}>
        <form action={addHypothesis}>
          <label className="field">
            <span>New observation</span>
            <textarea name="body" placeholder="What are you noticing?" required />
          </label>
          <button className="btn btn-primary btn-sm">Add note</button>
        </form>
      </div>

      <div className="card" style={{ maxWidth: 640 }}>
        <h2>
          Log <span className="sub">— newest first</span>
        </h2>
        {notes.length === 0 ? (
          <p className="empty">Nothing logged yet.</p>
        ) : (
          notes.map((n) => (
            <div key={n.id} className="entry">
              <div className="entry-head">
                <span className="small muted">{n.created_at.slice(0, 16).replace("T", " ")} UTC</span>
                <form action={deleteHypothesis} style={{ marginLeft: "auto" }}>
                  <input type="hidden" name="id" value={n.id} />
                  <button
                    className="small"
                    style={{ background: "none", border: "none", color: "var(--muted)", cursor: "pointer", padding: 0, font: "inherit", fontSize: 13 }}
                  >
                    delete
                  </button>
                </form>
              </div>
              <p className="entry-text">{n.body}</p>
            </div>
          ))
        )}
      </div>
    </>
  );
}
