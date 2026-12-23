import type { Scenario } from "@/game/scenarios";
import { chartFor } from "@/game/dossier";

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

export function wardHandover(text: string) {
  return text
    .replace(/^(Nurse|Midwife):\s*/i, "")
    .split(/(?<=\.)\s+/)
    .map((sentence) => sentence.trim())
    .filter((sentence) => sentence && !/\b(station|you may|do not|don't|this is an explanation|not a new|treat this as|until proved)\b/i.test(sentence))
    .join(" ")
    .trim();
}

export function dateOfBirth(scenario: Scenario) {
  let hash = 0;
  for (let i = 0; i < scenario.id.length; i += 1) hash = (hash * 33 + scenario.id.charCodeAt(i)) >>> 0;
  const year = 2026 - Math.max(0, Math.round(scenario.age));
  const day = (hash % 27) + 1;
  return `${day} ${MONTHS[hash % 12]} ${year}`;
}

function doctorCalled(raw: string) {
  const match = raw.match(/\bmy name(?: is|'s|’s)\s+([a-z]{2,16})\b/);
  if (!match) return "";
  if (/doctor|nurse|the|one|just|here|from|with|training/.test(match[1])) return "";
  return match[1].charAt(0).toUpperCase() + match[1].slice(1);
}

function norm(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

export function alreadySaid(spoken: string[], line: string) {
  const next = norm(line);
  if (!next) return false;
  return spoken.some((prev) => {
    const old = norm(prev);
    if (!old) return false;
    if (old === next) return true;
    const slice = next.slice(0, 42);
    return slice.length > 24 && (old.includes(slice) || next.includes(old.slice(0, 42)));
  });
}

function firstFresh(spoken: string[], lines: string[]) {
  return lines.find((line) => line && !alreadySaid(spoken, line)) ?? "";
}

function keyHit(text: string, key: string) {
  if (key.length < 4) return false;
  return new RegExp(`\\b${key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`, "i").test(text);
}

function asking(text: string) {
  const trimmed = text.trim();
  if (/\?/.test(trimmed)) return true;
  return /^(what|when|where|who|why|how|can you|could you|tell me|do you|have you|did you|any|which)\b/.test(trimmed);
}

function explaining(text: string) {
  const trimmed = text.trim();
  const words = trimmed.split(/\s+/).length;
  if (/^(what|when|where|who|why|how|can you|could you|tell me|do you|have you|did you|any|which|please tell)\b/.test(trimmed)) return false;
  if (/\?/.test(trimmed) && words < 24) return false;
  return words >= 16 || /^(so|that means|this is|these are|it means)\b/.test(trimmed);
}

function identityLine(scenario: Scenario, text: string) {
  const doc = doctorCalled(text);
  const greet = /\b(hi|hello|hey|good morning|good afternoon|my name is|i'm a doctor|i am a doctor|i'm the doctor|i am the doctor|foundation|fy1|\bf1\b)\b/.test(text);
  const wantsName = /\b(your name|who are you|check your name)\b/.test(text);
  const wantsDob = /\b(date of birth|\bdob\b|birthday|born)\b/.test(text);
  const wantsAge = /\b(how old|your age|age are you)\b/.test(text);
  if (!greet && !wantsName && !wantsDob && !wantsAge) return "";
  const parent = scenario.age < 2 && /mrs|miss|ms/i.test(scenario.patient);
  const who = parent ? `I'm ${scenario.patient}, here with him.` : `I'm ${scenario.patient}.`;
  const born = parent ? `His date of birth is ${dateOfBirth(scenario)}.` : `My date of birth is ${dateOfBirth(scenario)}.`;
  const bits = [
    doc ? `Hello ${doc}.` : greet ? "Hello." : "",
    wantsName || greet ? who : "",
    wantsDob ? born : "",
    wantsAge ? (scenario.age < 1 ? "He's only a few weeks old." : `I'm ${scenario.age}.`) : "",
  ].filter(Boolean);
  return bits.join(" ");
}

function react(scenario: Scenario, text: string, spoken: string[]) {
  const dismissed = /\b(calm down|all in your head|making it up|imaginary|nothing wrong|time waster)\b/.test(text);
  if (dismissed) {
    return firstFresh(spoken, [
      "Don't brush it off. It was physical, and I was frightened.",
      "I was in the back of an ambulance. Please don't tell me I imagined it.",
    ]);
  }
  if (scenario.id === "panic" || /panic|terror|dying/.test(scenario.complaint)) {
    if (/\bpanic|anxi|adrenaline|not (a |the )?heart|nothing to do with|chest muscle\b/.test(text)) {
      return firstFresh(spoken, [
        "So the heart trace was normal, and this feeling is the panic, not the heart muscle. It still felt like I was dying.",
        "I can work with that. What do I actually do when the next one starts?",
        "And if the pain is different, or I collapse, I still call an ambulance. That's the bit I needed.",
      ]);
    }
  }
  if (/\b(sorry|that sounds|must be|i can imagine|frighten|i hear you)\b/.test(text)) {
    return firstFresh(spoken, [
      "Thank you. Most people did the tests and left.",
      "I appreciate you saying that. I still need to know what this is.",
    ]);
  }
  return firstFresh(spoken, [
    "Say that again in ordinary words. What does it mean for me today?",
    "I'm following. What do I do if it happens again?",
    "Alright. And who do I see next?",
  ]);
}

function historyBeat(scenario: Scenario, text: string, spoken: string[]) {
  const chart = chartFor(scenario);
  const unused = (reply: string) => (reply && !alreadySaid(spoken, reply) ? reply : "");
  const fromKeys = (pattern: RegExp) => {
    const line = scenario.lines.find((item) => item.keys.some((key) => pattern.test(key)) && !alreadySaid(spoken, item.reply));
    return line?.reply ?? "";
  };
  const parts: string[] = [];
  if (/\ballerg/.test(text)) parts.push(chart.axP);
  if (/\b(drug history|dhx|medication|medicines|tablets?|what do you take|inhaler|prescription)\b/.test(text)) parts.push(chart.dhP);
  if (/\b(past medical|pmh|other conditions|medical history|any medical)\b/.test(text)) parts.push(chart.pmhP);
  if (/\b(family history|fhx|\bfh\b)\b/.test(text)) parts.push(chart.fhP);
  if (/\b(social|smok|alcohol|drink|job|work|who is at home|live with)\b/.test(text)) parts.push(chart.shP);
  if (/\b(worried|concern|frighten|scare|what do you think|idea|hoping|expect)\b/.test(text)) parts.push(chart.iceP);
  const fresh = parts.filter((part) => !alreadySaid(spoken, part));
  if (fresh.length) return fresh.join(" ");
  if (/\b(when|how long|started|began|first time|come on)\b/.test(text)) return unused(chart.hpcP) || unused(fromKeys(/when|start|began|ago/));
  if (/\b(what happened|what's wrong|whats wrong|what is wrong|brought you|come in|in your own words|tell me about|the story|what are they|what is it like)\b/.test(text)) {
    return unused(chart.hpcP);
  }
  return "";
}

export function patientTurn(scenario: Scenario, said: string, spoken: string[]) {
  const text = said.toLowerCase();
  const intro = identityLine(scenario, text);
  if (intro) {
    if (!alreadySaid(spoken, intro)) return intro;
    if (/\b(date of birth|\bdob\b|birthday)\b/.test(text)) return `The date of birth is ${dateOfBirth(scenario)}.`;
    if (/\b(your name|who are you)\b/.test(text)) return `Yes. ${scenario.patient}.`;
    return firstFresh(spoken, ["We've done the name. Ask me about what's been happening.", "I'm still here. What do you want to know next?"]);
  }

  if (explaining(text)) {
    const reaction = react(scenario, text, spoken);
    if (reaction) return reaction;
  }

  const beat = historyBeat(scenario, text, spoken);
  if (beat) return beat;

  if (asking(text)) {
    for (const line of scenario.lines) {
      if (!line.keys.some((key) => keyHit(text, key))) continue;
      if (alreadySaid(spoken, line.reply)) continue;
      return line.reply;
    }
    const opening = `It started as this: ${scenario.complaint.charAt(0).toLowerCase()}${scenario.complaint.slice(1)}.`;
    const fresh = firstFresh(spoken, [opening, ...scenario.lines.map((line) => line.reply)]);
    if (fresh) return fresh;
  }

  return firstFresh(spoken, [
    "Ask me that as a question and I'll answer it. I'm not going to jump ahead.",
    "One thing at a time. The name, what happened, or what you're worried I've got.",
    "I'm listening. I haven't said that bit yet.",
  ]) || "I'm still here.";
}
