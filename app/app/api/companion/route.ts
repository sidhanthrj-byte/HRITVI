import Anthropic from "@anthropic-ai/sdk";
import { NextRequest, NextResponse } from "next/server";
import { COMPANION_SYSTEM_PROMPT } from "@/lib/companion-prompt";
import type { CompanionResponse } from "@/lib/types";

export const runtime = "nodejs";
export const maxDuration = 120;

const RESPONSE_SCHEMA = {
  type: "object",
  properties: {
    reply: {
      type: "string",
      description: "What you say to the user. Short, warm, specific.",
    },
    engineUpdates: {
      type: "array",
      description:
        "Construct updates justified by THIS turn. Usually 0-2 entries.",
      items: {
        type: "object",
        properties: {
          construct: {
            type: "string",
            enum: [
              "confidence",
              "identity",
              "purpose",
              "stress",
              "recovery",
              "motivation",
              "focus",
              "pressure",
              "relationships",
              "growth",
            ],
          },
          delta: { type: "integer" },
          evidence: { type: "string" },
          certainty: { type: "number" },
        },
        required: ["construct", "delta", "evidence", "certainty"],
        additionalProperties: false,
      },
    },
    memory: {
      anyOf: [
        {
          type: "object",
          properties: {
            event: { type: "string" },
            emotionLabel: { anyOf: [{ type: "string" }, { type: "null" }] },
            emotionIntensity: {
              anyOf: [{ type: "number" }, { type: "null" }],
            },
            importance: { type: "number" },
            people: { type: "array", items: { type: "string" } },
            lessons: { anyOf: [{ type: "string" }, { type: "null" }] },
          },
          required: [
            "event",
            "emotionLabel",
            "emotionIntensity",
            "importance",
            "people",
            "lessons",
          ],
          additionalProperties: false,
        },
        { type: "null" },
      ],
      description:
        "A multi-layer memory if this turn contained a meaningful event, else null.",
    },
    weather: {
      type: "string",
      enum: [
        "sunny",
        "focused",
        "foggy",
        "overloaded",
        "storm",
        "recovery",
        "momentum",
      ],
    },
    insight: {
      anyOf: [{ type: "string" }, { type: "null" }],
      description:
        "A short evidence-backed observation for the home screen, or null. Null most of the time.",
    },
  },
  required: ["reply", "engineUpdates", "memory", "weather", "insight"],
  additionalProperties: false,
} as const;

export async function POST(req: NextRequest) {
  const { messages, state } = await req.json();

  if (!process.env.ANTHROPIC_API_KEY) {
    const offline: CompanionResponse = {
      reply:
        "I'm not connected yet — the app needs an ANTHROPIC_API_KEY in .env.local before I can think alongside you.",
      engineUpdates: [],
      memory: null,
      weather: state?.weather ?? "sunny",
      insight: null,
    };
    return NextResponse.json(offline);
  }

  const client = new Anthropic();

  // Compact snapshot of the psychological operating system for this turn.
  const snapshot = {
    profile: state?.profile ?? null,
    weather: state?.weather ?? "sunny",
    constructs: Object.values(state?.constructs ?? {}).map((c: any) => ({
      key: c.key,
      engine: c.engine,
      level: c.level,
      certainty: c.certainty,
      recentEvidence: (c.evidence ?? []).slice(0, 4),
    })),
    recentMemories: (state?.memories ?? []).slice(0, 20).map((m: any) => ({
      ts: m.ts,
      kind: m.kind,
      event: m.event,
      emotion: m.emotion ?? null,
      importance: m.importance,
      people: m.people,
      lessons: m.lessons ?? null,
    })),
  };

  const history: Anthropic.MessageParam[] = (messages ?? [])
    .slice(-24)
    .map((m: { role: string; text: string }) => ({
      role: m.role === "user" ? ("user" as const) : ("assistant" as const),
      content: m.text,
    }));

  // Prepend the state snapshot to the latest user turn so the frozen system
  // prompt stays byte-identical across requests (prompt-cache friendly).
  const last = history[history.length - 1];
  if (last && last.role === "user") {
    last.content = `<psychological_state>\n${JSON.stringify(snapshot)}\n</psychological_state>\n\n${last.content}`;
  }

  try {
    const response = await client.messages.create({
      model: "claude-opus-4-8",
      max_tokens: 4096,
      thinking: { type: "adaptive" },
      system: [
        {
          type: "text",
          text: COMPANION_SYSTEM_PROMPT,
          cache_control: { type: "ephemeral" },
        },
      ],
      output_config: {
        format: { type: "json_schema", schema: RESPONSE_SCHEMA },
      },
      messages: history,
    });

    if (response.stop_reason === "refusal") {
      return NextResponse.json({
        reply:
          "I don't think I'm the right one to help with that. Is there something else on your mind?",
        engineUpdates: [],
        memory: null,
        weather: snapshot.weather,
        insight: null,
      } satisfies CompanionResponse);
    }

    const text = response.content.find((b) => b.type === "text");
    const parsed: CompanionResponse = JSON.parse(
      text && text.type === "text" ? text.text : "{}"
    );
    return NextResponse.json(parsed);
  } catch (err) {
    console.error("companion error", err);
    return NextResponse.json(
      {
        reply:
          "Something interrupted my thinking just now. Give me a moment and try again.",
        engineUpdates: [],
        memory: null,
        weather: snapshot.weather,
        insight: null,
      } satisfies CompanionResponse,
      { status: 200 }
    );
  }
}
