# 03 — The Mind Atlas

**The Mind Atlas is the central organizing concept of the entire product.** There are no menus, tabs, or navigation bars in the traditional sense. Instead, the user moves through **worlds** — visually distinct but connected regions of their own inner landscape. Using HRITVI should feel like exploring your own mind, not operating a mobile application.

This is the defining feature that sets HRITVI apart from every existing mental health or coaching app.

---

## The Core Metaphor

Imagine Apple Maps, but the territory is you.

The Atlas is a living landscape rendered as a continuous, zoomable space. Each psychological domain is a world with its own geography, light, and atmosphere. Worlds grow, change season, and evolve over years as the person does. You literally watch your psychological world evolve — no one forgets that experience.

The landscape vocabulary (used consistently across worlds):

- **Confidence Island** — grows or erodes with evidence
- **Purpose Mountain** — visible from everywhere; the fixed point
- **Relationship Forest** — trees for people; density shows connection
- **Stress Ocean** — its tide and weather reflect current load
- **Learning River** — flow speed reflects learning velocity
- **Recovery Valley** — lush or dry depending on rest quality
- **Identity Tree** — rings for chapters, branches for roles

---

## The Seven Worlds

### 1. Journey
*The world of time.*

A horizontal, infinitely zoomable timeline — the psychological timeline from [doc 02](02-memory-timeline-understanding.md) made spatial. Major life events are glowing nodes; life chapters are regions of terrain with their own light. Pinch out to see years; pinch in to a single competition day.

Tap a node: the memory opens with its journal, photos, voice, emotions, lessons, psychological impact, how it changed you, and future reflections.

**Atmosphere:** dawn light, long horizon, editorial and cinematic.
**Powered by:** multi-layer memory, life chapters, timeline.

### 2. Mind
*The world of connections.*

A floating constellation — the digital mind map. Confidence, Purpose, Stress, Leadership, Recovery, Identity, Relationships, Pressure, Motivation, Focus, Sleep, Curiosity — each a softly floating node. Connections animate.

Tap Confidence and everything connected lights up:

```
Confidence → affected by → Coach feedback → which affects → Motivation
→ which affects → Training quality → which affects → Performance
→ which affects → Identity → which affects → Confidence
```

Drill into any node: growth over time, patterns, triggers, evidence, the AI's confidence level, related memories, related people, related habits. This is also where the knowledge graph is fully transparent — what the AI believes, its evidence, its certainty, and which interventions helped. Transparency builds trust.

**Atmosphere:** deep space, warm navy, bioluminescent nodes.
**Powered by:** all five engines; the knowledge graph.

### 3. Memory
*The world of moments.*

Inspired by Apple Photos: large cards for voice memories, journal snippets, photos, competitions, life moments, lessons, AI observations. Everything searchable. The Memory Gallery's emotional anchors (first victory, biggest lesson, greatest comeback) are displayed like a premium museum exhibit.

**Atmosphere:** gallery light, warm white, generous framing.
**Powered by:** multi-layer memory, memory gallery.

### 4. Relationships
*The world of people.*

The Relationship Forest. Each significant person is a tree; proximity, size, and health reflect the relationship's role in the person's psychology. Tap a tree: shared memories, communication patterns, how this person affects confidence and energy, conflict and repair history.

The influence map lives here: who energizes them, who drains them — shown gently, as observation, never judgment.

**Atmosphere:** forest green, dappled light, organic.
**Powered by:** Relationship Engine.

### 5. Performance
*The world of the arena.*

Flow, focus, routines, pressure response, peak conditions, blockers — the Performance Engine made visible. Contains **Competition Mode** and **Post-Competition Mode** (see [doc 04](04-ui-ux-specification.md)), the preparation timeline, and the personal performance formula with its evidence.

**Atmosphere:** slate and turquoise, focused, minimal.
**Powered by:** Performance Engine.

### 6. Recovery
*The world of restoration.*

Recovery Valley. Sleep, rest quality, emotional recovery speed, burnout risk, protective factors. The psychological weather system is most visible here — current weather, forecast, and season. When weather turns stormy, the whole Atlas dims slightly and Recovery Valley glows as the suggested destination.

**Atmosphere:** muted sage, soft rain, slow.
**Powered by:** Emotional Engine, psychological weather.

### 7. Future
*The world of becoming.*

Possible selves, goals, the future-self voice, upcoming chapters. The Decision Engine lives here: past major decisions and their outcomes, plus decisions currently being weighed. The personal philosophy document — what success, happiness, and legacy mean to this person — is kept here like a manuscript that is still being written.

**Atmosphere:** pre-dawn gradient, open horizon, quiet anticipation.
**Powered by:** Identity Engine, Decision Engine, personal philosophy.

---

## Home: The Harbor

Home is not a world — it is the harbor from which all worlds are visible. It holds the living orb, the single greeting, one insight, and one suggested action (see [doc 04](04-ui-ux-specification.md)). From Home, a slow pinch-out reveals the whole Atlas.

---

## Navigation Model

- **No tab bar.** Floating, gesture-driven navigation.
- **Pinch out** from any world → the Atlas overview (all seven worlds as a landscape).
- **Pinch in / tap** a world → enter it.
- **Horizontal drift** between adjacent worlds (Journey ↔ Memory, Mind ↔ Relationships) with continuous parallax — worlds are connected terrain, not separate screens.
- **The orb is omnipresent**: a small breathing presence in every world. Tap it anywhere to talk.
- **Search is universal**: one field finds memories, people, patterns, chapters, and insights across all worlds.
- A minimal floating affordance always shows where you are and offers one-gesture return to Home — nobody should ever feel lost in their own mind.

## Transitions

Moving between worlds is a continuous camera move through the landscape, never a screen swap. Light, color temperature, and ambient sound crossfade with the terrain. Duration ~600–900 ms, always interruptible. Nothing pops; everything travels.

## The Atlas Is Alive

- **Growth is literal.** Confidence Island gains shoreline as confidence stabilizes. The Identity Tree adds a ring when a chapter closes. The Relationship Forest thickens as support systems deepen.
- **Weather is shared.** The psychological weather system tints every world — a foggy week renders a gentle fog across the Atlas.
- **Seasons are honest.** A winter season (recovery, low motivation) is rendered as beautiful, not as failure. Winter is part of the landscape's life, and the design must make rest feel legitimate.
- **Change is slow.** The Atlas evolves at the tempo of a life, not a dashboard. Day-to-day it looks almost still; year-to-year it is unmistakably transformed. Long-time users can "replay" their Atlas across years — watching their psychological world grow is the ten-year payoff.

## Design Constraints (from the Philosophy)

- The Atlas never uses growth mechanics to drive engagement. Nothing withers because you didn't open the app; the landscape reflects your *life*, not your usage.
- Every rendered feature is backed by engine data the user can inspect (tap any terrain feature → the evidence behind it).
- Complexity is invisible: a first-time user sees a calm landscape with one obvious place to go. Depth reveals itself over months.
