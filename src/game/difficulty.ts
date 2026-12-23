import type { CaseId } from "@/game/scenarios";

export type Mode = "easy" | "medium" | "hard" | "intense";

export const MODES: { id: Mode; title: string; detail: string }[] = [
  { id: "easy", title: "Easy", detail: "Plain words. Slow deterioration. The nurse points at the abnormal finding." },
  { id: "medium", title: "Medium", detail: "A normal take. She answers what you ask. The patient does not improve on their own." },
  { id: "hard", title: "Hard", detail: "Proper terminology. Faster physiology. Less is volunteered." },
  { id: "intense", title: "Intense", detail: "Trauma, crisis, and infection. They deteriorate. If you are late, they can die." },
];

const EASY = new Set<CaseId>(["news", "diabetes", "inhaler", "panic", "capacity", "anger", "aki", "af", "delirium", "moves", "glaucoma", "pyelo"]);
const HARD = new Set<CaseId>([
  "sepsis", "anaphylaxis", "meningitis", "seizure", "hypo", "perforation", "opioid", "cord", "ectopic", "pph", "preeclampsia", "croup", "fasciitis", "torsion", "bleed", "ischaemia", "addison", "rash", "risk",
]);
const INTENSE = new Set<CaseId>(["rtc", "gsw", "phaeo", "malaria", "seizure"]);

export function bandOf(id: CaseId): Mode {
  if (INTENSE.has(id) && id !== "seizure") return "intense";
  if (EASY.has(id)) return "easy";
  if (HARD.has(id)) return "hard";
  return "medium";
}

export function listedIn(id: CaseId, mode: Mode) {
  if (mode === "intense") return INTENSE.has(id);
  if (mode === "hard") return HARD.has(id);
  if (mode === "easy") return EASY.has(id);
  return !EASY.has(id) && !HARD.has(id) && !INTENSE.has(id);
}

export function paceOf(mode: Mode) {
  if (mode === "easy") return 0.35;
  if (mode === "hard") return 1.7;
  if (mode === "intense") return 2.6;
  return 1;
}

export function crisisOf(id: CaseId): "seize" | "scream" | "none" {
  if (id === "seizure") return "seize";
  if (id === "rtc" || id === "gsw" || id === "pph") return "scream";
  return "none";
}

const TERMS: [RegExp, string][] = [
  [/\bshort of breath\b/gi, "dyspnoeic"],
  [/\bbreathless\b/gi, "dyspnoeic"],
  [/\bsaturations\b/gi, "SpO2"],
  [/\bfever\b/gi, "pyrexia"],
  [/\bconfused\b/gi, "acute confusion"],
  [/\bmuddled\b/gi, "new confusion"],
  [/\bcrackles\b/gi, "crepitations"],
  [/\bwheeze\b/gi, "expiratory wheeze"],
  [/\bcold hands\b/gi, "cool peripheries"],
  [/\bswollen\b/gi, "oedematous"],
  [/\bcoughing blood\b/gi, "haemoptysis"],
  [/\bvomiting blood\b/gi, "haematemesis"],
  [/\bblack stools\b/gi, "melaena"],
  [/\bfast heart\b/gi, "tachycardia"],
  [/\bslow heart\b/gi, "bradycardia"],
  [/\bbreathing fast\b/gi, "tachypnoea"],
  [/\blow blood pressure\b/gi, "hypotension"],
  [/\bhigh blood pressure\b/gi, "hypertension"],
  [/\bpassing out\b/gi, "syncope"],
  [/\blow oxygen\b/gi, "hypoxaemia"],
  [/\bnon-blanching rash\b/gi, "purpuric non-blanching rash"],
  [/\bcapillary refill\b/gi, "capillary refill time"],
];

export function inRegister(text: string, mode: Mode) {
  if (mode !== "hard" && mode !== "intense") return text;
  return TERMS.reduce((line, [pattern, word]) => line.replace(pattern, word), text);
}
