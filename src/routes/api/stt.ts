import { createFileRoute } from "@tanstack/react-router";

const recent: number[] = [];

function limited() {
  const now = Date.now();
  while (recent.length && now - recent[0] > 60_000) recent.shift();
  if (recent.length >= 24) return true;
  recent.push(now);
  return false;
}

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json", "cache-control": "no-store" },
  });
}

async function transcribe(request: Request) {
  const apiKey = process.env.XAI_API_KEY;
  if (!apiKey) return json({ error: "Voice transcription isn't available. Type instead." }, 503);
  if (limited()) return json({ error: "Too many voice clips. Wait a moment, or type." }, 429);

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return json({ error: "No audio received." }, 400);
  }
  const file = form.get("file");
  if (!(file instanceof File) || file.size < 800) return json({ text: "" });
  if (file.size > 1_200_000) return json({ error: "That was too long. Say it in a shorter line." }, 413);

  const outbound = new FormData();
  outbound.append("file", file, file.name || "speech.wav");
  outbound.append("language", "en");

  let res: Response;
  try {
    res = await fetch("https://api.x.ai/v1/stt", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}` },
      body: outbound,
    });
  } catch {
    return json({ error: "Couldn't reach transcription. Type instead." }, 502);
  }
  if (!res.ok) return json({ error: "Couldn't transcribe that. Type instead." }, 502);
  const body = (await res.json()) as { text?: string };
  return json({ text: (body.text ?? "").trim() });
}

export const Route = createFileRoute("/api/stt")({
  server: {
    handlers: {
      POST: ({ request }) => transcribe(request),
    },
  },
});
