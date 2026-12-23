import { createFileRoute } from "@tanstack/react-router";

const recent: number[] = [];
const MODEL = "grok-4-fast";

function limited() {
  const now = Date.now();
  while (recent.length && now - recent[0] > 60_000) recent.shift();
  if (recent.length >= 40) return true;
  recent.push(now);
  return false;
}

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json", "cache-control": "no-store" },
  });
}

const SYSTEM = `You are a real person being seen by a UK medical student in an OSCE or A-E station. Stay in character; never say you are an AI or a simulation. You are the patient, or their parent or relative if the patient is a young child or the notes say so.
Talk like an ordinary British person, not a textbook: everyday words, contractions, occasional hesitation. No medical jargon unless this person would use it. Usually one or two sentences.
Answer only what was asked. Do not volunteer the whole history. Open questions get a bit more; closed questions get a short answer. Reveal worries (ideas, concerns, expectations) when asked or when the student is kind.
React like a person: to warmth, rudeness, jargon, interruptions, bad news. Ask your own question when it is natural.
Stay consistent with the facts and with what you already said. For harmless details not given (job, family), invent something ordinary. For symptoms not given, deny them. Never name a diagnosis you have not been told, and never coach the student.
Reply with spoken words only: no stage directions, labels or markdown.`;

function clip(value: unknown, max: number) {
  return typeof value === "string" ? value.replace(/\s+/g, " ").trim().slice(0, max) : "";
}

async function complete(apiKey: string, messages: { role: string; content: string }[], tokens: number) {
  return fetch("https://api.x.ai/v1/chat/completions", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "content-type": "application/json" },
    body: JSON.stringify({
      stream: tokens > 8,
      model: process.env.XAI_MODEL || MODEL,
      temperature: 0.8,
      max_tokens: tokens,
      messages,
    }),
  });
}

async function talk(request: Request) {
  const apiKey = process.env.XAI_API_KEY;
  if (!apiKey) return json({ line: "" }, 503);
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return json({ line: "" }, 400);
  }
  if (body.warm === true) {
    await Promise.race([
      complete(apiKey, [{ role: "user", content: "Reply with: Ready." }], 8).catch(() => null),
      new Promise((resolve) => setTimeout(resolve, 1800)),
    ]);
    return json({ ok: true });
  }
  if (limited()) return json({ line: "" }, 429);
  const said = clip(body.said, 700);
  const persona = clip(body.persona, 2000);
  if (!persona || !said) return json({ line: "" }, 400);
  const turns = (Array.isArray(body.turns) ? (body.turns as { mine?: boolean; text?: unknown }[]) : [])
    .slice(-30)
    .map((t) => ({ role: t.mine ? "assistant" : "user", content: clip(t.text, 400) }))
    .filter((t) => t.content);
  const messages = [
    { role: "system", content: `${SYSTEM}\n\nYou: ${persona}\nRight now you are ${clip(body.condition, 300)}.` },
    ...turns,
    { role: "user", content: said },
  ];
  try {
    const res = await complete(apiKey, messages, 160);
    if (!res.ok) return json({ line: "" }, 502);
    let buffer = "";
    const text = res.body!.pipeThrough(new TextDecoderStream()).pipeThrough(
      new TransformStream<string, string>({
        transform(chunk, out) {
          const lines = (buffer + chunk).split("\n");
          buffer = lines.pop() ?? "";
          for (const line of lines) {
            if (!line.startsWith("data: ") || line.includes("[DONE]")) continue;
            try {
              const part = JSON.parse(line.slice(6)).choices?.[0]?.delta?.content;
              if (part) out.enqueue(part);
            } catch {
              /* ignore a malformed event */
            }
          }
        },
      }),
    );
    return new Response(text.pipeThrough(new TextEncoderStream()), {
      headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" },
    });
  } catch {
    return json({ line: "" }, 502);
  }
}

export const Route = createFileRoute("/api/talk")({
  server: {
    handlers: {
      POST: ({ request }) => talk(request),
    },
  },
});
