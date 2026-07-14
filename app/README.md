# HRITVI — the app

The working implementation of the vision in [`/docs`](../docs). A performance-intelligence companion: every conversation and check-in silently updates a five-engine psychological operating system, and the UI is the Mind Atlas — worlds, not menus.

## Run it

```bash
cd app
npm install
cp .env.example .env.local   # add your ANTHROPIC_API_KEY
npm run dev                  # http://localhost:3000
```

Without an API key the UI still works fully (check-ins, atlas, journey, memory); the companion conversation will tell you it isn't connected yet.

## How the spec maps to code

| Spec | Implementation |
|---|---|
| Design philosophy & AI voice (docs 00, 05) | `lib/companion-prompt.ts` — the system prompt that governs every companion turn |
| Five engines + engine update contract (doc 01) | `lib/types.ts`, `lib/store.ts` (`applyEngineUpdates`), structured output from `app/api/companion/route.ts` |
| Multi-layer memory & timeline (doc 02) | `MemoryEntry` in `lib/types.ts`; Journey (`app/journey`) and Memory (`app/memory`) worlds |
| Psychological weather (doc 02) | `deriveWeather` in `lib/store.ts` + companion's weather estimate; drives the orb's color |
| Mind Atlas navigation (doc 03) | `app/atlas`, floating nav in `components/Nav.tsx` |
| Home screen, orb, check-in cards, constellation (doc 04) | `app/page.tsx`, `components/Orb.tsx`, `app/reflect`, `app/mind` |

## Companion architecture

`POST /api/companion` calls the Claude API (`claude-opus-4-8`, adaptive thinking, structured outputs). Each turn returns JSON: a short conversational reply, zero-or-more evidence-backed engine updates, an optional multi-layer memory, a weather estimate, and (rarely) a home-screen insight. The system prompt is frozen and cached; the per-turn state snapshot rides inside the latest user message.

All user data stays on-device in `localStorage` — nothing is stored server-side, in keeping with the design philosophy.
