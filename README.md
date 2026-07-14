# HRITVI Pilot Dashboard

A single-user internal dashboard for running a manual performance-psychology pilot:
log WhatsApp check-ins by hand, tag patterns, and watch mood trends across 10–15
participants over 3–4 weeks.

## Stack

- **Next.js 15** (App Router, server actions) — deployed on Vercel
- **Turso (libSQL)** — hosted SQLite database
- No AI, no automated messaging, no multi-user anything.

## Pages

| Route | What it does |
|---|---|
| `/` | Today: who's logged (morning/evening), 2+ day silence flags, WhatsApp outreach checklist |
| `/log` | Mobile-first quick-add form for check-ins (text, mood 1–10, tags, private notes) |
| `/entries` | All entries — free-text search, filter by participant / tag / type; CSV export links |
| `/participants` | Participant table with status + last-entry recency |
| `/participants/[id]` | Full timeline, mood chart, week-over-week delta, tags used |
| `/weekly` | Week digest (check-in counts, avg mood, delta, top 3 tags) + side-by-side day cards |
| `/tags` | Tag frequency across the whole group |
| `/notes` | Personal hypothesis / observation log |
| `/api/export` | CSV: `?what=entries` (default), `participants`, or `notes` |

## Environment variables

| Var | Purpose |
|---|---|
| `TURSO_DATABASE_URL` | libSQL database URL |
| `TURSO_AUTH_TOKEN` | Turso auth token |
| `DASHBOARD_PASSWORD` | The single shared password for the login gate |

## Local development

```bash
npm install
cp .env.example .env.local   # fill in values
npm run db:init              # creates tables (idempotent)
npm run dev
```

## Data model

`participants` → `entries` (date, type morning/evening/event, response text, mood 1–10,
private notes) → `entry_tags` → `tags`. Plus `hypotheses` (personal notes) and
`outreach` (per-day WhatsApp checklist ticks).
