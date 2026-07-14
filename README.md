# HRITVI

**A Living Psychological Organism — not an app.**

HRITVI is a long-horizon AI companion that quietly observes patterns across years of a person's life and helps them understand who they've been, who they are becoming, and how their experiences have shaped them. It is designed for athletes and high performers first, but its architecture is universal.

## The Governing Principle

> **The AI must not optimize engagement. It optimizes understanding, trust, autonomy, and human flourishing.**

Every feature, every screen, every notification, and every model decision is evaluated against this single principle. It is what prevents the system from becoming manipulative while making it more useful over years. See [docs/00-design-philosophy.md](docs/00-design-philosophy.md).

## What This Is Not

- Not a chatbot.
- Not a dashboard.
- Not a mood tracker.
- Not a productivity or fitness app.
- Not therapy, and never pretending to be.

## What It Becomes

After ten years of use, opening HRITVI should feel like opening a beautifully organized museum of your own mind — a living autobiography written in psychology rather than memories. The interface disappears into the background so the relationship, not the technology, becomes the defining experience.

## Documentation Map

| Document | Contents |
|---|---|
| [00 — Design Philosophy](docs/00-design-philosophy.md) | The governing principle, ethics, consent, and anti-patterns |
| [01 — Psychological Operating System](docs/01-psychological-operating-system.md) | The five living engines every interaction updates |
| [02 — Memory, Timeline & Understanding](docs/02-memory-timeline-understanding.md) | Multi-layer memory, psychological timeline, decision engine, curiosity engine, inner voice model, "why" engine, psychological weather |
| [03 — The Mind Atlas](docs/03-mind-atlas.md) | The central navigation concept: worlds, not menus |
| [04 — UI & UX Specification](docs/04-ui-ux-specification.md) | Design principles, visual language, screens, motion, sound, accessibility |
| [05 — AI Personality & Voice](docs/05-ai-personality.md) | How the companion speaks, notices, and earns trust |

## The App

The working implementation lives in [`/app`](app/) — a Next.js application where the documents above are the operating logic, not shelf material: the design philosophy and AI voice become the companion's system prompt, the five engines become live state updated by every conversation and check-in, and the Mind Atlas becomes the navigation.

```bash
cd app && npm install
cp .env.example .env.local   # add your ANTHROPIC_API_KEY
npm run dev
```

See [app/README.md](app/README.md) for the spec-to-code map.

## Reading Order

Start with the design philosophy. Everything else is subordinate to it.
