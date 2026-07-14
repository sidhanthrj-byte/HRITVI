# 02 — Memory, Timeline & Understanding

The systems in this document are the machinery beneath the five engines: how HRITVI remembers, connects, questions, and understands.

---

## Multi-Layer Memory

Memory doesn't just store facts. Every memory is a layered object:

| Layer | Contents |
|---|---|
| Event | What happened |
| Emotion | What was felt, at what intensity |
| Importance | How much this mattered (revisable over time) |
| People | Who was involved |
| Goals | Which goals it touched |
| Values | Which values it expressed or violated |
| Psychological impact | What it did to confidence, identity, motivation |
| Confidence score | How certain the AI is about each inference |
| Later reflections | What the person said about it weeks/months/years later |
| Behavior changes | What changed afterward |
| Long-term outcome | How it played out |
| Relationships affected | Whose relationship shifted because of it |
| Identity affected | Which identity threads it pulled |
| Lessons extracted | What the person learned |

Memories are alive: layers accrete over years as the person revisits them. A memory of an injury gains a "later reflection" layer when, two years on, the person calls it the moment they learned patience.

## The Psychological Timeline

Zoom out across years and see a psychological life, not a calendar:

```
2019  Started football
  ↓
2020  Confidence exploded
  ↓
2021  ACL injury → Identity crisis → Started journaling
  ↓
      Confidence slowly rebuilt → New coach → Leadership increased
  ↓
      Won championship → Pressure tolerance improved
  ↓
      Started university → Stress increased → Sleep declined
  ↓
      Burnout risk increased → Recovered → Identity became more balanced
```

This becomes someone's life story — told through psychology, not through memories. The timeline is the data backbone of the **Journey** world (see [03 — Mind Atlas](03-mind-atlas.md)).

## Life Chapters

The AI segments the timeline into narrative chapters rather than years:

*"The Beginning" · "Finding Confidence" · "The Injury" · "Learning Leadership" · "The Difficult Coach" · "The Comeback" · "The New Identity"*

Each chapter contains its timeline slice, photos, voice notes, reflections, psychological evolution, lessons, and growth. Together they form a biography.

## The Curiosity Engine

Instead of asking random questions, the AI constantly asks itself:

> *"What is the most uncertain thing I currently believe about this person?"*

Every question posed to the user is chosen to reduce that uncertainty. The AI behaves like a scientist: hypotheses, confidence intervals, and deliberately chosen observations — never interrogation. Question frequency is bounded by the design philosophy: understanding is built mostly by noticing, not by asking.

## Noticing the Invisible

The system's signature capability is surfacing patterns humans miss:

- "I noticed your journal entries become shorter three days before important competitions."
- "You stop setting ambitious goals after criticism."
- "Your breathing exercises only help when done before training, not after."
- "You describe yourself differently after wins."
- "You become kinder to yourself when coaching younger athletes."

Every such observation ships with its evidence and confidence level, and is offered as a question to explore — never a verdict.

## The "Why" Engine

Predict motivations, not behaviors.

Not: *"They skipped training."*
Instead: *"They skipped training because criticism reduced perceived competence."*

Behavioral events are inputs; motivational models are the output. The "why" layer is what turns logging into psychology.

## The Decision Engine

Every important decision is stored as a first-class object: changing coach, switching clubs, career choice, university, relationships, retirement, injury decisions.

Later, the AI reflects with the person: *"What happened after this decision?"* Over years this becomes a personal decision-learning system — what kinds of decisions this person makes well, under what conditions, and what they systematically misjudge.

## The Inner Voice Model

The AI maps the person's internal voices:

Inner critic · Inner coach · Inner child · Future self · Current self · Fear voice · Confident voice · Compassionate voice

…and learns which voice dominates in which situations. This enables observations like *"Your inner critic tends to take over in the 48 hours before selection announcements."*

## Psychological Weather

Instead of mood tracking, a weather system — a short-horizon state model with forecast:

Sunny · Focused · Foggy · Overloaded · Storm · Burnout · High pressure · Recovery · Momentum · Growth season · Winter season

Weather drives the living orb's color on the home screen and modulates the entire UI's adaptivity (see [04 — UI & UX](04-ui-ux-specification.md)). Forecasts are probabilistic and transparent: *"The next two weeks look like high-pressure season — exams plus selection trials."*

## The Personal Philosophy

Over years, the AI accumulates a living philosophy document unique to the person: what success, happiness, purpose, winning, failure, relationships, and legacy mean *to them*. It is written in their own words, drawn from their own reflections, and revised as they change. It belongs to them.

## The Monthly Chapter (Storyteller Mode)

No monthly reports. Instead, every month the AI writes a chapter:

> **Chapter 18 — "The Month You Trusted Yourself"**

The report reads like a biography, not analytics: what happened, what it meant, how it connects to the larger story, and one thing worth carrying forward.

## The Memory Gallery

Not achievements — moments. First victory. Biggest lesson. Most difficult conversation. Kindest act. Proudest moment. Greatest comeback. Greatest fear overcome. These become emotional anchors, curated like a personal museum collection.

## Micro-Moments

Daily 15-second interactions. Not check-ins — tiny moments:

Choose today's sky · Pick today's soundtrack · Complete one sentence · Move one slider · Arrange three emotions · Pick one image · Speak for 20 seconds · Draw one line

Tiny. Beautiful. No friction. Each one silently feeds the engines.

## Passive Signals (Opt-In Only)

With explicit, granular, revocable consent (see [00 — Design Philosophy](00-design-philosophy.md)): typing speed, response delay, voice energy, language complexity, emoji use, time of day, routine changes, journal length, conversation frequency, sleep data, HRV, training load, calendar stress, travel, weather.

These are **contextual signals, not diagnoses** — interpreted cautiously and always explainable.
