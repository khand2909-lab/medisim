import { previewPathPrefix } from "@/lib/preview-path-prefix";
import type { SimState } from "@/game/logic";
import type { Plan } from "@/game/phone";
import { chartFor } from "@/game/dossier";

export type TalkBrief = {
  persona: string;
  condition: string;
  turns: { mine: boolean; text: string }[];
  said: string;
};

function talkUrl() {
  const prefix = typeof window === "undefined" ? "" : (previewPathPrefix(window.location.hostname, window.location.pathname) ?? "");
  return `${prefix}/api/talk`;
}

export function warmTalk() {
  const ctrl = new AbortController();
  const timer = window.setTimeout(() => ctrl.abort(), 2000);
  return fetch(talkUrl(), {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ warm: true }),
    signal: ctrl.signal,
  })
    .catch(() => null)
    .finally(() => window.clearTimeout(timer));
}

/** Streams the reply, handing over each sentence as soon as it is complete. */
export async function tailorLine(brief: TalkBrief, onSentence: (sentence: string, soFar: string) => void) {
  const ctrl = new AbortController();
  let timer = window.setTimeout(() => ctrl.abort(), 6000);
  let full = "";
  let sent = 0;
  const flush = (end: number) => {
    const part = full.slice(sent, end).trim();
    sent = end;
    if (part) onSentence(part, full.slice(0, end).trim());
  };
  try {
    const res = await fetch(talkUrl(), {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(brief),
      signal: ctrl.signal,
    });
    if (!res.ok || !res.body) return null;
    const reader = res.body.pipeThrough(new TextDecoderStream()).getReader();
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      window.clearTimeout(timer);
      timer = window.setTimeout(() => ctrl.abort(), 6000);
      full += value;
      for (const match of full.slice(sent).matchAll(/(?<!\b(?:Mr|Mrs|Ms|Dr))[.!?…]+\s/g)) flush(full.indexOf(match[0], sent) + match[0].length);
    }
    flush(full.length);
    return full.trim() || null;
  } catch {
    flush(full.length);
    return full.trim() || null;
  } finally {
    window.clearTimeout(timer);
  }
}

export function briefFrom(state: SimState, said: string, plan: Plan): TalkBrief {
  const c = state.scenario;
  const v = state.vitals;
  const unwell = [
    (v.rr >= 24 || v.spo2 < 92) && "very breathless: a few words at a time, with pauses",
    v.sbp < 90 && "faint, weak and frightened",
    v.gcs < 15 && "muddled and slow, may lose the thread",
    v.temp >= 38.3 && "hot and shivery",
  ].filter(Boolean);
  const chart = chartFor(c);
  return {
    persona: `${c.patient}, age ${c.age}. Problem: ${c.complaint}. What you say if asked, in your own words: History: ${chart.hpcP} Past history: ${chart.pmhP} Medicines: ${chart.dhP} Allergies: ${chart.axP} Family: ${chart.fhP} Home life: ${chart.shP} What you fear: ${chart.iceP}`,
    condition: unwell.join("; ") || "able to talk normally, though worried",
    turns: state.log
      .filter((l) => (l.who === "you" || l.who === "patient") && l.text !== "…")
      .slice(-30)
      .map((l) => ({ mine: l.who === "patient", text: l.text })),
    said: `${said}\n(Possible content, only if it answers this: ${plan.speech})`,
  };
}
