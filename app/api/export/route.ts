import { NextResponse, type NextRequest } from "next/server";
import { getEntries, getParticipants, getHypotheses } from "@/lib/data";
import { todayISO } from "@/lib/dates";

export const dynamic = "force-dynamic";

function csv(rows: (string | number | null)[][]): string {
  return rows
    .map((r) =>
      r
        .map((v) => {
          const s = v == null ? "" : String(v);
          return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
        })
        .join(",")
    )
    .join("\r\n");
}

export async function GET(req: NextRequest) {
  const what = req.nextUrl.searchParams.get("what") ?? "entries";
  let body: string;
  let name: string;

  if (what === "participants") {
    const rows = await getParticipants();
    body = csv([
      ["id", "name", "sport", "contact", "start_date", "status"],
      ...rows.map((p) => [p.id, p.name, p.sport, p.contact, p.start_date, p.status]),
    ]);
    name = "participants";
  } else if (what === "notes") {
    const rows = await getHypotheses();
    body = csv([["id", "created_at", "note"], ...rows.map((n) => [n.id, n.created_at, n.body])]);
    name = "notes";
  } else {
    const rows = await getEntries({});
    body = csv([
      ["id", "participant_id", "participant", "date", "type", "mood", "response_text", "notes", "tags"],
      ...rows.map((e) => [
        e.id,
        e.participant_id,
        e.participant_name,
        e.entry_date,
        e.entry_type,
        e.mood,
        e.response_text,
        e.notes,
        e.tags.join("; "),
      ]),
    ]);
    name = "entries";
  }

  return new NextResponse("﻿" + body, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="hritvi-${name}-${todayISO()}.csv"`,
    },
  });
}
