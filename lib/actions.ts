"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "./db";

function str(fd: FormData, key: string): string {
  const v = fd.get(key);
  return typeof v === "string" ? v.trim() : "";
}

function revalidateAll() {
  // Small single-user app: after any mutation, refresh every route.
  revalidatePath("/", "layout");
}

/* ---------- participants ---------- */

export async function createParticipant(fd: FormData) {
  const name = str(fd, "name");
  if (!name) return;
  await db().execute({
    sql: "INSERT INTO participants (name, sport, contact, start_date, status) VALUES (?,?,?,?,?)",
    args: [name, str(fd, "sport"), str(fd, "contact"), str(fd, "start_date"), str(fd, "status") || "active"],
  });
  revalidateAll();
}

export async function updateParticipant(fd: FormData) {
  const id = Number(str(fd, "id"));
  const name = str(fd, "name");
  if (!id || !name) return;
  await db().execute({
    sql: "UPDATE participants SET name=?, sport=?, contact=?, start_date=?, status=? WHERE id=?",
    args: [name, str(fd, "sport"), str(fd, "contact"), str(fd, "start_date"), str(fd, "status"), id],
  });
  revalidateAll();
  redirect(`/participants/${id}`);
}

export async function deleteParticipant(fd: FormData) {
  const id = Number(str(fd, "id"));
  if (!id) return;
  // ON DELETE CASCADE needs foreign_keys pragma per connection in SQLite; delete children explicitly instead.
  await db().batch(
    [
      { sql: "DELETE FROM entry_tags WHERE entry_id IN (SELECT id FROM entries WHERE participant_id = ?)", args: [id] },
      { sql: "DELETE FROM entries WHERE participant_id = ?", args: [id] },
      { sql: "DELETE FROM outreach WHERE participant_id = ?", args: [id] },
      { sql: "DELETE FROM participants WHERE id = ?", args: [id] },
    ],
    "write"
  );
  revalidateAll();
  redirect("/participants");
}

/* ---------- entries ---------- */

function parseTags(raw: string): string[] {
  return [...new Set(raw.split(",").map((t) => t.trim()).filter(Boolean))];
}

async function setEntryTags(entryId: number, tagNames: string[]) {
  await db().execute({ sql: "DELETE FROM entry_tags WHERE entry_id = ?", args: [entryId] });
  for (const name of tagNames) {
    await db().execute({ sql: "INSERT OR IGNORE INTO tags (name) VALUES (?)", args: [name] });
    await db().execute({
      sql: "INSERT OR IGNORE INTO entry_tags (entry_id, tag_id) SELECT ?, id FROM tags WHERE name = ? COLLATE NOCASE",
      args: [entryId, name],
    });
  }
}

export async function createEntry(fd: FormData) {
  const participantId = Number(str(fd, "participant_id"));
  const date = str(fd, "entry_date");
  if (!participantId || !date) return;
  const moodRaw = str(fd, "mood");
  const rs = await db().execute({
    sql: "INSERT INTO entries (participant_id, entry_date, entry_type, response_text, mood, notes) VALUES (?,?,?,?,?,?) RETURNING id",
    args: [
      participantId,
      date,
      str(fd, "entry_type") || "morning",
      str(fd, "response_text"),
      moodRaw ? Number(moodRaw) : null,
      str(fd, "notes"),
    ],
  });
  const entryId = Number(rs.rows[0].id);
  const tags = parseTags(str(fd, "tags"));
  if (tags.length) await setEntryTags(entryId, tags);
  revalidateAll();
  const back = str(fd, "redirect_to");
  redirect(back || `/participants/${participantId}`);
}

export async function updateEntry(fd: FormData) {
  const id = Number(str(fd, "id"));
  if (!id) return;
  const moodRaw = str(fd, "mood");
  await db().execute({
    sql: "UPDATE entries SET participant_id=?, entry_date=?, entry_type=?, response_text=?, mood=?, notes=? WHERE id=?",
    args: [
      Number(str(fd, "participant_id")),
      str(fd, "entry_date"),
      str(fd, "entry_type"),
      str(fd, "response_text"),
      moodRaw ? Number(moodRaw) : null,
      str(fd, "notes"),
      id,
    ],
  });
  await setEntryTags(id, parseTags(str(fd, "tags")));
  revalidateAll();
  redirect(`/participants/${Number(str(fd, "participant_id"))}`);
}

export async function deleteEntry(fd: FormData) {
  const id = Number(str(fd, "id"));
  if (!id) return;
  await db().batch(
    [
      { sql: "DELETE FROM entry_tags WHERE entry_id = ?", args: [id] },
      { sql: "DELETE FROM entries WHERE id = ?", args: [id] },
    ],
    "write"
  );
  revalidateAll();
}

/* ---------- hypotheses / notes ---------- */

export async function addHypothesis(fd: FormData) {
  const body = str(fd, "body");
  if (!body) return;
  await db().execute({ sql: "INSERT INTO hypotheses (body) VALUES (?)", args: [body] });
  revalidatePath("/notes");
}

export async function deleteHypothesis(fd: FormData) {
  const id = Number(str(fd, "id"));
  if (!id) return;
  await db().execute({ sql: "DELETE FROM hypotheses WHERE id = ?", args: [id] });
  revalidatePath("/notes");
}

/* ---------- outreach checklist ---------- */

export async function toggleOutreach(fd: FormData) {
  const day = str(fd, "day");
  const participantId = Number(str(fd, "participant_id"));
  const done = str(fd, "done") === "1" ? 1 : 0;
  if (!day || !participantId) return;
  await db().execute({
    sql: "INSERT INTO outreach (day, participant_id, done) VALUES (?,?,?) ON CONFLICT(day, participant_id) DO UPDATE SET done = excluded.done",
    args: [day, participantId, done],
  });
  revalidatePath("/");
}
