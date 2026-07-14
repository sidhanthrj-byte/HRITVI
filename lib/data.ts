import { db } from "./db";
import type { Entry, Hypothesis, Participant, Tag } from "./types";
import type { Row } from "@libsql/client";

function rowToParticipant(r: Row): Participant {
  return {
    id: Number(r.id),
    name: String(r.name),
    sport: String(r.sport),
    contact: String(r.contact),
    start_date: String(r.start_date),
    status: String(r.status) as Participant["status"],
  };
}

export async function getParticipants(): Promise<Participant[]> {
  const rs = await db().execute(
    "SELECT * FROM participants ORDER BY CASE status WHEN 'active' THEN 0 WHEN 'paused' THEN 1 ELSE 2 END, name COLLATE NOCASE"
  );
  return rs.rows.map(rowToParticipant);
}

export async function getParticipant(id: number): Promise<Participant | null> {
  const rs = await db().execute({ sql: "SELECT * FROM participants WHERE id = ?", args: [id] });
  return rs.rows[0] ? rowToParticipant(rs.rows[0]) : null;
}

interface EntryFilter {
  participantId?: number;
  tag?: string;
  search?: string;
  type?: string;
  dateFrom?: string;
  dateTo?: string;
  limit?: number;
}

export async function getEntries(f: EntryFilter = {}): Promise<Entry[]> {
  const where: string[] = [];
  const args: (string | number)[] = [];
  if (f.participantId) {
    where.push("e.participant_id = ?");
    args.push(f.participantId);
  }
  if (f.tag) {
    where.push(
      "e.id IN (SELECT et.entry_id FROM entry_tags et JOIN tags t ON t.id = et.tag_id WHERE t.name = ? COLLATE NOCASE)"
    );
    args.push(f.tag);
  }
  if (f.search) {
    where.push("(e.response_text LIKE ? OR e.notes LIKE ?)");
    const pat = `%${f.search}%`;
    args.push(pat, pat);
  }
  if (f.type) {
    where.push("e.entry_type = ?");
    args.push(f.type);
  }
  if (f.dateFrom) {
    where.push("e.entry_date >= ?");
    args.push(f.dateFrom);
  }
  if (f.dateTo) {
    where.push("e.entry_date <= ?");
    args.push(f.dateTo);
  }
  const sql = `
    SELECT e.*, p.name AS participant_name,
      (SELECT group_concat(t.name, '') FROM entry_tags et JOIN tags t ON t.id = et.tag_id
        WHERE et.entry_id = e.id) AS tag_names
    FROM entries e JOIN participants p ON p.id = e.participant_id
    ${where.length ? "WHERE " + where.join(" AND ") : ""}
    ORDER BY e.entry_date DESC, e.id DESC
    ${f.limit ? "LIMIT " + f.limit : ""}`;
  const rs = await db().execute({ sql, args });
  return rs.rows.map((r) => ({
    id: Number(r.id),
    participant_id: Number(r.participant_id),
    participant_name: String(r.participant_name),
    entry_date: String(r.entry_date),
    entry_type: String(r.entry_type) as Entry["entry_type"],
    response_text: String(r.response_text),
    mood: r.mood == null ? null : Number(r.mood),
    notes: String(r.notes),
    tags: r.tag_names ? String(r.tag_names).split("") : [],
  }));
}

export async function getEntry(id: number): Promise<Entry | null> {
  const list = await getEntries({});
  return list.find((e) => e.id === id) ?? null;
}

export async function getTags(): Promise<Tag[]> {
  const rs = await db().execute(
    `SELECT t.id, t.name, COUNT(et.entry_id) AS count
     FROM tags t LEFT JOIN entry_tags et ON et.tag_id = t.id
     GROUP BY t.id ORDER BY count DESC, t.name COLLATE NOCASE`
  );
  return rs.rows.map((r) => ({ id: Number(r.id), name: String(r.name), count: Number(r.count) }));
}

export async function getHypotheses(): Promise<Hypothesis[]> {
  const rs = await db().execute("SELECT * FROM hypotheses ORDER BY id DESC");
  return rs.rows.map((r) => ({
    id: Number(r.id),
    body: String(r.body),
    created_at: String(r.created_at),
  }));
}

/** Latest entry date per participant, for missed-check-in flagging. */
export async function getLastEntryDates(): Promise<Map<number, string>> {
  const rs = await db().execute(
    "SELECT participant_id, MAX(entry_date) AS last_date FROM entries GROUP BY participant_id"
  );
  const m = new Map<number, string>();
  for (const r of rs.rows) m.set(Number(r.participant_id), String(r.last_date));
  return m;
}

/** Which entry types each participant has logged on a given date. */
export async function getTypesLoggedOn(date: string): Promise<Map<number, Set<string>>> {
  const rs = await db().execute({
    sql: "SELECT participant_id, entry_type FROM entries WHERE entry_date = ?",
    args: [date],
  });
  const m = new Map<number, Set<string>>();
  for (const r of rs.rows) {
    const pid = Number(r.participant_id);
    if (!m.has(pid)) m.set(pid, new Set());
    m.get(pid)!.add(String(r.entry_type));
  }
  return m;
}

export async function getOutreachDone(day: string): Promise<Set<number>> {
  const rs = await db().execute({
    sql: "SELECT participant_id FROM outreach WHERE day = ? AND done = 1",
    args: [day],
  });
  return new Set(rs.rows.map((r) => Number(r.participant_id)));
}
