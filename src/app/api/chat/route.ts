import {
  streamText,
  convertToModelMessages,
  createUIMessageStream,
  createUIMessageStreamResponse,
  toUIMessageStream,
  type UIMessage,
} from "ai";
import { detectCrisis, CRISIS_REPLY } from "@/lib/crisis";
import { SYSTEM_PROMPT } from "@/lib/prompt";

export const maxDuration = 60;

// Modèle modifiable sans toucher au code (variable HALTE_MODEL sur Vercel).
const MODEL = process.env.HALTE_MODEL ?? "anthropic/claude-haiku-5.5";
const MAX_MESSAGES = 40;
const MAX_CHARS = 4000;

function lastUserText(messages: UIMessage[]): string {
  const last = [...messages].reverse().find((m) => m.role === "user");
  if (!last) return "";
  return last.parts.map((p) => (p.type === "text" ? p.text : "")).join(" ");
}

export async function POST(req: Request) {
  let messages: UIMessage[];
  try {
    ({ messages } = await req.json());
  } catch {
    return new Response("Requête invalide", { status: 400 });
  }
  if (!Array.isArray(messages) || messages.length === 0) {
    return new Response("Requête invalide", { status: 400 });
  }

  const text = lastUserText(messages);
  if (text.length > MAX_CHARS) {
    return new Response("Message trop long", { status: 413 });
  }

  if (detectCrisis(text)) {
    console.log(JSON.stringify({ event: "crisis_detected", at: new Date().toISOString() }));
    const stream = createUIMessageStream({
      execute: ({ writer }) => {
        writer.write({ type: "start" });
        writer.write({ type: "text-start", id: "crisis" });
        writer.write({ type: "text-delta", id: "crisis", delta: CRISIS_REPLY });
        writer.write({ type: "text-end", id: "crisis" });
        writer.write({ type: "finish" });
      },
    });
    return createUIMessageStreamResponse({ stream });
  }

  const recent = messages.slice(-MAX_MESSAGES);

  const result = streamText({
    model: MODEL,
    instructions: SYSTEM_PROMPT,
    messages: await convertToModelMessages(recent),
    maxOutputTokens: 900,
    temperature: 0.6,
    onError: ({ error }) => {
      const message = error instanceof Error ? error.message : String(error);
      console.error(JSON.stringify({ event: "model_error", message: message.slice(0, 500) }));
    },
  });

  return createUIMessageStreamResponse({
    stream: toUIMessageStream({ stream: result.stream }),
  });
}
