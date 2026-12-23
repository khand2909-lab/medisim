import type { VoiceRole } from "@/game/voice";
import type { System } from "@/game/scenarios";
import type { Vitals } from "@/game/vitals";
import { news2 } from "@/game/vitals";
import { matchGuideline } from "@/game/guidelines";
import { chartFor, type Chart } from "@/game/dossier";
import { inRegister, type Mode } from "@/game/difficulty";
import { alreadySaid, wardHandover } from "@/game/person";

export type Audience = "patient" | "nurse" | "reg" | "consultant" | "crash";

export type OrderBook = {
  patient: string;
  surname: string;
  age: number;
  female: boolean;
  assessed: number;
  dx: string | null;
  vitals: Vitals;
  oxygen: boolean;
  ix: { id: string; label: string; harmful?: boolean; result?: string }[];
  tx: { id: string; label: string; harmful?: boolean }[];
  allergy: string;
  doneIx: string[];
  doneTx: string[];
  obs: boolean;
  exam: Record<System, string>;
  nurseName: string;
  complaint: string;
  handover: string;
  lines: { keys: string[]; reply: string }[];
  heard: string[];
  chart: Chart;
  mode: Mode;
};

export type Plan = {
  who: "patient" | "nurse" | "reg" | "consultant" | "crash";
  role: VoiceRole;
  speech: string;
  orders?: { kind: "ix" | "tx"; id: string }[];
  escalate?: boolean;
  inappropriate?: boolean;
  verbatim?: boolean;
};

const BEDSIDE: { keys: string[]; id: string; kind: "ix" | "tx" }[] = [
  { keys: ["iv adrenaline", "intravenous adrenaline", "cardiac arrest dose"], id: "ivadrenaline", kind: "tx" },
  { keys: ["im adrenaline", "intramuscular adrenaline", "adrenaline"], id: "adrenaline", kind: "tx" },
  { keys: ["antihistamine", "chlorphenamine", "cetirizine"], id: "antihistamine", kind: "tx" },
  { keys: ["lie flat", "legs up"], id: "flat", kind: "tx" },
  { keys: ["tryptase"], id: "tryptase", kind: "ix" },
  { keys: ["tranexamic", "txa"], id: "txa", kind: "tx" },
  { keys: ["terlipressin"], id: "terlipressin", kind: "tx" },
  { keys: ["crossmatch", "major haemorrhage", "major hemorrhage", "transfusion", "packed red"], id: "blood", kind: "tx" },
  { keys: ["ctpa", "ct pulmonary", "pulmonary angiogram"], id: "ctpa", kind: "ix" },
  { keys: ["thromboly", "alteplase"], id: "thrombolysis", kind: "tx" },
  { keys: ["acetylcysteine", "n-acetyl", "parvolex", " nac", "nac "], id: "nac", kind: "tx" },
  { keys: ["paracetamol level", "plasma paracetamol", "nomogram"], id: "level", kind: "ix" },
  { keys: ["activated charcoal", "charcoal"], id: "charcoal", kind: "tx" },
  { keys: ["lorazepam", "midazolam", "benzodiazepine"], id: "benzo", kind: "tx" },
  { keys: ["levetiracetam", "keppra"], id: "levetiracetam", kind: "tx" },
  { keys: ["between his teeth", "guedel", "guaedel", "oropharyngeal"], id: "airwayblock", kind: "tx" },
  { keys: ["dextrose", "glucagon", "iv glucose", "10% glucose", "glucose 10"], id: "dextrose", kind: "tx" },
  { keys: ["naloxone", "narcan"], id: "naloxone", kind: "tx" },
  { keys: ["flumazenil"], id: "flumazenil", kind: "tx" },
  { keys: ["mri", "whole spine"], id: "mri", kind: "ix" },
  { keys: ["dexamethasone"], id: "steroid", kind: "tx" },
  { keys: ["catheter", "catheterise", "catheterize"], id: "catheter", kind: "tx" },
  { keys: ["bladder scan"], id: "bladder", kind: "ix" },
  { keys: ["haloperidol"], id: "haloperidol", kind: "tx" },
  { keys: ["stop codeine", "hold codeine", "omit codeine"], id: "stopcodeine", kind: "tx" },
  { keys: ["hold warfarin", "omit warfarin", "no warfarin", "hold anticoagulation", "stop anticoagulation"], id: "holdwarfarin", kind: "tx" },
  { keys: ["enoxaparin", "dalteparin", "treatment dose", "anticoagul"], id: "anticoagulate", kind: "tx" },
  { keys: ["nil by mouth", "nbm", "keep him starved"], id: "nbm", kind: "tx" },
  { keys: ["nil by mouth", "nbm", "swallow"], id: "swallow", kind: "tx" },
  { keys: ["labetalol", "lower the blood pressure", "lower his blood pressure"], id: "labetalol", kind: "tx" },
  { keys: ["morphine", "analgesia"], id: "analgesia", kind: "tx" },
  { keys: ["public health"], id: "notify", kind: "tx" },
  { keys: ["mental health", "psychiatry", "crisis team"], id: "psych", kind: "tx" },
  { keys: ["lumbar puncture", " lumbar", " do an lp", "for an lp"], id: "lp", kind: "ix" },
  { keys: ["gaviscon", "antacid"], id: "antacid", kind: "tx" },
  { keys: ["enema"], id: "enema", kind: "tx" },
  { keys: ["pregnancy test", "bhcg", "b-hcg", "b hcg"], id: "preg", kind: "ix" },
  { keys: ["pelvic scan", "ultrasound", "transvaginal"], id: "scan", kind: "ix" },
  { keys: ["oxytocin", "syntocinon", "syntometrine"], id: "oxytocin", kind: "tx" },
  { keys: ["rub the uterus", "uterine massage", "rub up", "bimanual", "massage the uterus"], id: "massage", kind: "tx" },
  { keys: ["heparin infusion", "iv heparin", "unfractionated heparin"], id: "heparin", kind: "tx" },
  { keys: ["doppler"], id: "doppler", kind: "ix" },
  { keys: ["ctg", "cardiotoc"], id: "ctg", kind: "ix" },
  { keys: ["urinalysis", "urine dip", "dip the urine"], id: "urine", kind: "ix" },
  { keys: ["sertraline", "antidepressant"], id: "antidepressant", kind: "tx" },
  { keys: ["pelvic binder", "bind the pelvis", "binder"], id: "binder", kind: "tx" },
  { keys: ["phentolamine", "nicardipine", "alpha block"], id: "alpha", kind: "tx" },
  { keys: ["artesunate", "antimalarial", "anti-malarial"], id: "artesunate", kind: "tx" },
  { keys: ["malaria film", "blood film", "thick film"], id: "film", kind: "ix" },
  { keys: ["fast scan", "fast ultrasound", "do a fast"], id: "fast", kind: "ix" },
  { keys: ["occlusive", "chest seal", "sucking wound"], id: "seal", kind: "tx" },
  { keys: ["probe the wound", "probe it"], id: "probe", kind: "tx" },
  { keys: ["oxygen", "o2"], id: "oxygen", kind: "tx" },
  { keys: ["fluid", "bolus", "crystalloid", "hartmann", "saline"], id: "fluids", kind: "tx" },
  { keys: ["culture"], id: "cultures", kind: "ix" },
  { keys: ["lactate"], id: "lactate", kind: "ix" },
  { keys: ["chest x", "cxr", "x-ray", "xray"], id: "cxr", kind: "ix" },
  { keys: ["ecg", "electrocardi"], id: "ecg", kind: "ix" },
  { keys: ["blood gas", "vbg", "abg", "venous gas"], id: "vbg", kind: "ix" },
  { keys: ["bloods", "u and e", "u&e", "fbc", "crp", "lab"], id: "bloods", kind: "ix" },
  { keys: ["troponin"], id: "troponin", kind: "ix" },
  { keys: ["ketone"], id: "ketones", kind: "ix" },
  { keys: ["glucose", "bm", "capillary glucose", "blood sugar", "cbg"], id: "glucose", kind: "ix" },
  { keys: ["inr"], id: "inr", kind: "ix" },
  { keys: ["calcium gluconate", "calcium"], id: "calcium", kind: "tx" },
  { keys: ["salbutamol", "nebul"], id: "salbutamol", kind: "tx" },
  { keys: ["ipratropium"], id: "ipratropium", kind: "tx" },
  { keys: ["steroid", "prednisolone", "hydrocortisone"], id: "steroid", kind: "tx" },
  { keys: ["aspirin"], id: "aspirin", kind: "tx" },
  { keys: ["antibiotic"], id: "antibiotic", kind: "tx" },
  { keys: ["bisoprolol", "rate control", "beta blocker"], id: "rate", kind: "tx" },
  { keys: ["stop ramipril", "stop nsaid", "hold nephro", "stop ibuprofen", "stop naproxen"], id: "stopnephro", kind: "tx" },
  { keys: ["insulin"], id: "insulin", kind: "tx" },
  { keys: ["potassium"], id: "potassium", kind: "tx" },
  { keys: ["gtn"], id: "gtn", kind: "tx" },
  { keys: ["peak flow"], id: "peak", kind: "ix" },
  { keys: ["call the reg", "call the registrar", "bleep the reg", "bleep the registrar", "get the registrar", "get a registrar", "senior review", "call a senior", "need a senior", "phone the reg", "urology", "ophthalmology", "trauma team", "trauma call", "critical care", "infectious disease", "endocrin"], id: "escalate", kind: "tx" },
  { keys: ["acetazolamide", "diamox"], id: "acetazolamide", kind: "tx" },
  { keys: ["magnesium sulphate", "magnesium sulfate", "mgso4"], id: "magnesium", kind: "tx" },
  { keys: ["spatula", "tongue depressor", "look in the throat", "look in his throat", "look in her throat"], id: "throat", kind: "tx" },
  { keys: ["scrotal", "testicular ultrasound", "doppler of the testis", "ultrasound of the testis"], id: "scrotal", kind: "ix" },
  { keys: ["echo", "echocardi", "transthoracic", "heart ultrasound", "bedside echo"], id: "echo", kind: "ix" },
  { keys: ["ct head", "ct brain", "head ct", "scan of the head", "scan his head", "scan her head"], id: "cthead", kind: "ix" },
  { keys: ["ppi", "omeprazole", "pantoprazole"], id: "ppi", kind: "tx" },
  { keys: ["send home", "send him home", "send her home", "send them home", "discharge him", "discharge her", "discharge them"], id: "discharge", kind: "tx" },
];

function negated(raw: string, key: string) {
  const idx = raw.indexOf(key);
  if (idx < 0) return false;
  const before = raw.slice(Math.max(0, idx - 28), idx);
  return /\b(don't|dont|do not|avoid|never|not yet)\b/.test(before);
}

function periArrest(book: OrderBook, text: string) {
  const v = book.vitals;
  const words = /no pulse|not breathing|arrest|unresponsive|peri-arrest|crash|2222/.test(text);
  return words || v.sbp < 95 || v.gcs < 13 || v.spo2 < 90 || v.rr >= 30 || news2(v, book.oxygen) >= 9;
}

function justifiedSbar(book: OrderBook, text: string) {
  const named = text.includes(book.surname) || /news|blood pressure|saturat|heart rate|resp|fy1|f1|i'm the|i am the/.test(text);
  const examined = book.assessed >= 2 || /a to e|a-e|airway|i've seen|i have seen|examined/.test(text);
  const ask = /review|come|see him|see her|advice|help|worried|please|senior|registrar|consultant/.test(text);
  return examined && (named || ask);
}

const NURSE_NAMES = ["Priya", "Hannah", "Lauren", "Aisha", "Megan", "Sophie", "Claire", "Niamh"];

export function nurseNameFor(seed: string) {
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) hash = (hash * 33 + seed.charCodeAt(i)) >>> 0;
  return NURSE_NAMES[hash % NURSE_NAMES.length];
}

function doctorCalled(raw: string) {
  const match = raw.match(/\bmy name(?: is|'s|’s)\s+([a-z]{2,16})\b/);
  if (!match) return "";
  if (/doctor|nurse|the|one|just|here|from|with|training/.test(match[1])) return "";
  return match[1].charAt(0).toUpperCase() + match[1].slice(1);
}

function storyLine(book: OrderBook) {
  let told = wardHandover(book.handover);
  told = told.replace(/^\d+[-\s]*year-old\s+[a-z]+\s*,?\s*/i, "");
  if (told) told = told.charAt(0).toUpperCase() + told.slice(1);
  return `${book.patient} is ${book.age}. ${told}`.trim();
}

function relayHistory(book: OrderBook, raw: string) {
  const asked = book.lines.filter((line) => line.keys.some((key) => key.length >= 4 && raw.includes(key)));
  const background = /\b(pmh|past medical|medical history|medication|medications|tablet|tablets|drugs|allergy|allergies|smoke|smoker)\b/.test(raw)
    ? book.lines.filter((line) => line.keys.some((key) => /medic|tablet|histor|allerg|smok/.test(key)))
    : [];
  const unique = [...asked, ...background].filter((line, index, all) => all.indexOf(line) === index).slice(0, 2);
  if (!unique.length) return "";
  const who = book.female ? "She" : "He";
  return `${who} told me: ${unique.map((line) => line.reply).join(" ")}`;
}

export function nurseTalk(book: OrderBook, raw: string) {
  const hello = /^(hi|hello|hey|morning|evening|good morning|good afternoon)\b/.test(raw.trim()) || /\b(hi|hello)\s+nurse\b/.test(raw);
  const intro = /\b(my name is|i'm the|i am the|i'm a|i am a|i'm one of|i am one of|training doctor|foundation doctor|fy1|f1|one of the doctors)\b/.test(raw);
  const yourName = /\b(your name|who are you|what are you called|introduce yourself)\b/.test(raw);
  const theirName = /\b(patient'?s name|patient name|his name|her name|their name|who is this|who am i seeing|who have we got|who is the patient|who is this patient)\b/.test(raw)
    || (/\bname\b/.test(raw) && !/\byour name\b/.test(raw) && !/\bmy name\b/.test(raw));
  const story = /\b(about (this |the )?(patient|him|her|them)|why (they|he|she)|presenting complaint|handover|what happened|what'?s going on|tell me about|a little bit about|come in|came in|brought in|what do you know|what'?s the story|fill me in|catch me up|the situation)\b/.test(raw);
  const allergy = /\ballerg/.test(raw);
  const pmh = /\b(past medical|pmh|medical history|medications|medication|what does he take|what does she take|tablets)\b/.test(raw);
  const doc = doctorCalled(raw);
  const pronoun = book.female ? "She's" : "He's";
  const bits: string[] = [];
  if (hello || intro || yourName) {
    bits.push(doc ? `Hello ${doc}. My name is ${book.nurseName}. I am the nurse.` : `My name is ${book.nurseName}. I am the nurse.`);
  }
  if (theirName) bits.push(`This is ${book.patient}. ${pronoun} ${book.age}.`);
  if (story) bits.push(`${storyLine(book)} I can go through past history, drugs, allergies and family history separately.`);
  if (/\b(past medical|pmh|medical history)\b/.test(raw)) bits.push(book.chart.pmhN);
  if (/\b(drug history|dhx|medication|medications|tablets|what (?:does|is) (?:he|she|the patient) (?:on|take))\b/.test(raw)) bits.push(book.chart.dhN);
  if (allergy) bits.push(book.chart.axN);
  if (/\b(family history|fhx|\bfh\b)\b/.test(raw)) bits.push(book.chart.fhN);
  if (/\b(social history|smok|alcohol|job|work|who (?:does|do) (?:he|she|they) live|lives with)\b/.test(raw)) bits.push(book.chart.shN);
  if (pmh && !bits.some((bit) => bit === book.chart.pmhN || bit === book.chart.dhN)) {
    bits.push(book.chart.pmhN);
    bits.push(book.chart.dhN);
  }
  if (!bits.length) {
    const relayed = relayHistory(book, raw);
    if (relayed && /\b(know|tell|what|any|does|is|has|about)\b/.test(raw)) bits.push(relayed);
  }
  if (!bits.length) return "";
  if ((hello || intro || yourName) && !story && !theirName && !allergy && !pmh) bits.push("I've got the handover whenever you want it.");
  return bits.join(" ");
}

function pick(lines: string[], seed: string) {
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) hash = (hash * 33 + seed.charCodeAt(i)) >>> 0;
  return lines[hash % lines.length];
}

const BLOOD_ASKS = [
  "Which bloods? Name them. I won't send a panel you haven't asked for.",
  "Bloods — which ones? Tell me the bottles.",
  "What exactly am I sending to the lab?",
  "Say the tests. FBC is not the same job as a gas or cultures.",
  "Which bloods do you want, and why those?",
];

const O2_MENU = "Which oxygen? Nasal cannula at 2 to 4 litres, a Venturi at 24, 28, 35 or 40 percent, a Hudson mask, or a non-rebreathe at 15 litres.";

export function probeOnly(raw: string) {
  const probe = /\b(probe|oximeter|pulse ox|oxygen saturat|sats probe|saturation probe)\b/.test(raw);
  const device = /\b(non-?rebreathe|non rebreathe|\bnrb\b|venturi|nasal cannula|nasal prong|hudson|15\s?l|high flow|optiflow)\b/.test(raw);
  return probe && !device;
}

export function oxygenDevice(raw: string) {
  if (probeOnly(raw)) return "";
  if (/\b(non-?rebreathe|non rebreathe|\bnrb\b|reservoir mask)\b/.test(raw) || /\b15\s?(l|litres?|liters?)\b/.test(raw)) return "a non-rebreathe mask at 15 litres";
  const venturi = raw.match(/\b(24|28|35|40|60)\s?(?:%|percent)\b/);
  if (/\bventuri\b/.test(raw) || venturi) return venturi ? `a ${venturi[1]} percent Venturi mask` : "a Venturi mask";
  if (/\b(nasal cannula|nasal cannulae|nasal prongs?|nasal specs?|oxygen specs)\b/.test(raw)) return "nasal cannula at 2 to 4 litres";
  if (/\bhudson\b|\bsimple face mask\b/.test(raw)) return "a Hudson mask at 5 to 10 litres";
  if (/\b(high flow|optiflow|airvo)\b/.test(raw)) return "high-flow nasal oxygen";
  return "";
}

function comfort(book: OrderBook, raw: string): { speech: string; id?: string } | null {
  const painId = book.tx.some((item) => item.id === "morphine") ? "morphine" : book.tx.some((item) => item.id === "analgesia") ? "analgesia" : undefined;
  if (/\b(paracetamol|acetaminophen|calpol|panadol|tylenol)\b/.test(raw)) {
    const iv = /\bintravenous\b|\biv\b/.test(raw);
    const dose = book.age > 0 && book.age < 12 ? "a weight-based dose" : iv ? "one gram IV" : "one gram orally";
    return { speech: `Paracetamol, ${dose}. I'll put it on the chart.`, id: painId };
  }
  if (/\b(ibuprofen|nurofen|brufen)\b/.test(raw)) {
    if (/nsaid|ibuprofen/.test(book.allergy.toLowerCase())) return { speech: `No ibuprofen. The band says ${book.allergy}.` };
    return { speech: "Ibuprofen 400 mg orally.", id: painId };
  }
  if (/\b(ondansetron|antiemetic|anti-emetic|cyclizine)\b/.test(raw)) return { speech: "Ondansetron 4 mg. I'll give it now." };
  if (/\boramorph\b|\boral morphine\b/.test(raw)) return { speech: "A small dose of oral morphine, and I'll recheck the pain score.", id: painId };
  return null;
}

export function requestsObs(text: string) {
  const raw = text.toLowerCase();
  if (/\b(obs|observations|vital signs|news2|news score|set of obs|the obs|his obs|her obs|their obs|full set)\b/.test(raw)) return true;
  if (/\b(sats probe|saturation probe|pulse oximeter|oximeter|put .*sats|sats on)\b/.test(raw)) return true;
  if (/\b(sats|spo2|saturations?|oxygen sats)\b/.test(raw)) return true;
  if (/\b(respiratory rate|resp rate|\brr\b|her resps|his resps|their resps|count(?:ing)? (?:his |her |their |the )?respir)/.test(raw)) return true;
  if (/\b(heart rate|\bpulse\b|blood pressure|\bbp\b|\bnibp\b|temperature|\btemp\b)\b/.test(raw)) return true;
  if (/\b(check|read|look at|what'?s on|whats on) the monitor\b/.test(raw)) return true;
  return false;
}

const EXAM_HITS: { system: System; pattern: RegExp }[] = [
  { system: "airway", pattern: /\b(airway|stridor|snoring|gurgling|see-?saw|gag|foreign body|patent|full sentences|added noises|head[- ]tilt|chin[- ]lift|jaw thrust|oropharyngeal|nasopharyngeal|\bopa\b|\bnpa\b|guedel|look in the mouth|open (?:his|her|their|the) mouth)\b/ },
  { system: "breathing", pattern: /\b(breathing|chest|lungs?|auscult|wheez|trachea|tracheal|expansion|percussion|air entry|kussmaul|crackles|breath sounds|work of breathing|accessory|recession|cyanosis|resonance|stony dull|sit (?:him|her|them|the patient) up)\b/ },
  { system: "circulation", pattern: /\b(heart sounds|capillary refill|cap refill|\bcrt\b|perfusion|jvp|pulse volume|peripheries|cool hands|warm hands|pallor|oedema|edema|muffled|murmur|fluid status)\b/ },
  { system: "disability", pattern: /\b(gcs|pupils?|avpu|acvpu|consciousness|blood sugar|\bbm\b|capillary glucose|cbg|neuro obs|limb movement|drug chart)\b/ },
  { system: "exposure", pattern: /\b(exposure|expose|rash|abdomen|abdo|calves|calf|periton|guarding|skin|wound|bruise|dignity|top off)\b/ },
];

export function wantsFullExam(text: string) {
  const raw = text.toLowerCase();
  if (/\b(a-e|a to e|abcde|primary survey)\b/.test(raw)) return true;
  if (/\b(full exam|complete exam|top to toe)\b/.test(raw)) return true;
  if (/\bexamine\b/.test(raw) && !/\b(chest|lung|abdo|abdomen|leg|calf|heart|neuro|pupil|throat)\b/.test(raw)) return true;
  return false;
}

export function examSystems(text: string): System[] {
  if (wantsFullExam(text)) return ["airway", "breathing", "circulation", "disability", "exposure"];
  const raw = text.toLowerCase();
  return EXAM_HITS.filter((item) => item.pattern.test(raw)).map((item) => item.system);
}

export function examReport(exam: Record<System, string>, text: string) {
  const systems = examSystems(text);
  const brief = systems.length > 2;
  return systems
    .map((system) => {
      const body = exam[system] || "";
      const line = brief ? body.split(/(?<=\.)\s/)[0] : body;
      if (!line) return "";
      return `${system[0].toUpperCase()}${system.slice(1)}. ${line}`;
    })
    .filter(Boolean)
    .join(" ");
}

export function handsOn(raw: string) {
  const bits: string[] = [];
  if (/\bhead[- ]tilt|chin[- ]lift\b/.test(raw)) bits.push("Head-tilt chin-lift is on. Looking, listening, feeling for breath.");
  if (/\bjaw thrust\b/.test(raw)) bits.push("Jaw thrust only. I'm not extending the neck.");
  if (/\bsuction\b/.test(raw)) bits.push("Suction is on. I'll clear only what I can see.");
  if (/\boropharyngeal|\bopa\b|guedel\b/.test(raw)) bits.push("Oropharyngeal airway is sized. I'll take it out if they gag.");
  if (/\bnasopharyngeal|\bnpa\b/.test(raw)) bits.push("Nasopharyngeal airway is in. No facial injury that would stop me.");
  if (/\bsit (?:him|her|them|the patient) up|upright\b/.test(raw)) bits.push("Sat upright, as long as the blood pressure holds.");
  if (/\b(expose|top off)\b/.test(raw)) bits.push("Exposed, and I'll cover them as soon as you've looked.");
  if (/\b(cannula|venflon|wide[- ]bore|iv access|two large)\b/.test(raw)) bits.push("Wide-bore cannula is in. Name the bloods and I'll fill them from it.");
  return bits.join(" ");
}

function sugarLine(book: OrderBook, raw: string) {
  if (/\bcapillary refill|cap refill|\bcrt\b/.test(raw) && !/\b(blood sugar|capillary glucose|\bbm\b|\bcbg\b)\b/.test(raw)) return "";
  if (!/\b(blood sugar|capillary glucose|\bbm\b|\bcbg\b|blood glucose)\b/.test(raw)) return "";
  return `Capillary glucose is ${book.vitals.glucose.toFixed(1)}.`;
}

function obsLine(book: OrderBook, raw: string) {
  const v = book.vitals;
  const all = /\b(obs|observations|vital signs|full set|news)\b/.test(raw);
  const bits: string[] = [];
  if (all || /\b(sats|spo2|saturations?|probe|oximeter)\b/.test(raw)) bits.push(`Saturations ${Math.round(v.spo2)} percent${book.oxygen ? " on oxygen" : " on air"}.`);
  if (all || /\b(respiratory rate|resp rate|\brr\b|resps)\b/.test(raw)) bits.push(`Respiratory rate ${Math.round(v.rr)}.`);
  if (all || /\b(heart rate|\bpulse\b)\b/.test(raw)) bits.push(`Heart rate ${Math.round(v.hr)}.`);
  if (all || /\b(blood pressure|\bbp\b|nibp)\b/.test(raw)) bits.push(`Blood pressure ${Math.round(v.sbp)} over ${Math.round(v.dbp)}.`);
  if (all || /\b(temperature|\btemp\b)\b/.test(raw)) bits.push(`Temperature ${v.temp.toFixed(1)}.`);
  if (!bits.length) bits.push(`Saturations ${Math.round(v.spo2)} percent, respiratory rate ${Math.round(v.rr)}, heart rate ${Math.round(v.hr)}, blood pressure ${Math.round(v.sbp)} over ${Math.round(v.dbp)}.`);
  return `Probe is on. ${bits.join(" ")} The numbers are on the left.`;
}

function vagueBloods(raw: string) {
  const asks = /\b(bloods|blood tests?|lab bloods)\b/.test(raw);
  if (!asks) return false;
  return !/\b(fbc|full blood count|u&e|u and e|urea|electrolyte|crp|lft|liver|clotting|coagulation|\binr\b|culture|lactate|troponin|vbg|abg|venous gas|arterial gas|\bglucose\b|tft|thyroid|dimer|amylase|group and save|crossmatch|\bcoag\b|magnesium|bone profile)\b/.test(raw);
}

function clashesAllergy(allergy: string, id: string, label: string) {
  const board = allergy.toLowerCase();
  if (!board || /none|nil known|nkda|no known/.test(board)) return false;
  const order = `${id} ${label}`.toLowerCase();
  const describing = /avoid|non-penicillin|not a penicillin|without penicillin|no penicillin/.test(label.toLowerCase());
  if (!describing && /penicillin|amox|co-amox|coamox|augmentin|tazocin|pip/.test(board) && /coamox|amox|penicillin|tazocin|augmentin|co-amox/.test(order)) return true;
  if (board.includes("aspirin") && /aspirin/.test(order)) return true;
  if (/nsaid|ibuprofen/.test(board) && /ibuprofen|nsaid|naproxen/.test(order)) return true;
  return false;
}

export function replyFacts(plan: Plan, said: string) {
  const raw = said.toLowerCase();
  const bits: string[] = [];
  if (plan.orders?.length) bits.push(`Do these, and confirm only these: ${plan.orders.map((order) => order.id).join(", ")}.`);
  else if (plan.who === "nurse") bits.push("Do not start a new test or drug from this sentence.");
  if (vagueBloods(raw)) bits.push("They asked for bloods without naming which. Ask which bloods. Do not send a panel.");
  if (requestsObs(raw)) bits.push("They asked for observations, so you may quote the numbers if they are supplied.");
  if (/allergy band|not drawing|will not give/i.test(plan.speech)) bits.push(plan.speech);
  if (/until blood cultures/i.test(plan.speech)) bits.push("Do not start the antibiotic until cultures are sent.");
  if (/not on a hunch/i.test(plan.speech)) bits.push("Ask why they want that test. Do not invent the reason.");
  if (plan.inappropriate) bits.push("This was not a crash call. Say so in one line and ask what they need.");
  if (plan.escalate) bits.push("Accept the referral. Tell them to stay with the patient.");
  if (plan.who === "patient") bits.push("You are the patient, not a doctor. No diagnosis unless they just told you. No advice.");
  if (plan.who === "reg" || plan.who === "consultant") {
    bits.push("Answer the clinical content they actually said. Never say slow down. Never demand a script. If one fact is missing, ask for that one fact only.");
  }
  if (plan.who === "crash") bits.push("You answered 2222. Be short. Ask where and what is happening if they have not said.");
  return bits.join(" ");
}

export function nursePlan(book: OrderBook, text: string): Plan {
  const raw = text.toLowerCase();
  const askingObs = requestsObs(raw);
  const bloodAsk = vagueBloods(raw);
  const findings = examReport(book.exam, raw);
  const hands = handsOn(raw);
  const sugar = sugarLine(book, raw);
  const guide = matchGuideline(raw);
  const social = nurseTalk(book, raw);
  const device = oxygenDevice(raw);
  const vagueOxygen = !probeOnly(raw) && /\boxygen\b/.test(raw) && !device;
  const drug = comfort(book, raw);
  const reply = (speech: string, extra?: Partial<Plan>): Plan => {
    let spoken = speech;
    const clinical = [findings, hands, sugar].filter((bit) => bit && !speech.includes(bit.slice(0, 24)));
    if (clinical.length) spoken = `${clinical.join(" ")} ${speech}`.trim();
    if (guide && !/guideline/.test(spoken)) spoken = `${spoken} The trust guideline is on the screen.`.trim();
    const repeatable = Boolean(findings || hands || sugar || askingObs || extra?.orders?.length);
    if (!repeatable && alreadySaid(book.heard, spoken)) {
      spoken = alreadySaid(book.heard, `Still ${book.nurseName}.`)
        ? `Ask me something I haven't answered. I'm ${book.nurseName}.`
        : `You've already had that from me. I'm ${book.nurseName}. What else about ${book.patient}?`;
    }
    spoken = inRegister(spoken, book.mode);
    if (book.mode === "easy" && findings) spoken = `${spoken} That finding is abnormal. Deal with it before the next letter.`;
    return {
      who: "nurse",
      role: "nurse",
      speech: spoken,
      verbatim: Boolean(findings || hands || sugar || guide || askingObs || extra?.orders?.length),
      ...extra,
    };
  };
  if (/crash|2222|trolley|peri-arrest|arrest/.test(raw)) {
    return crashPlan(book, raw);
  }
  let missed = false;
  let already = false;
  const chosen: { kind: "ix" | "tx"; id: string; label: string; harmful?: boolean; result?: string }[] = [];
  for (const item of BEDSIDE) {
    if (bloodAsk && item.id === "bloods") continue;
    if (item.id === "oxygen" && (probeOnly(raw) || !device)) continue;
    const key = item.keys.find((candidate) => raw.includes(candidate));
    if (!key || negated(raw, key)) continue;
    const list = item.kind === "ix" ? book.ix : book.tx;
    const found = list.find((entry) => entry.id === item.id);
    if (!found) {
      missed = true;
      continue;
    }
    const done = item.kind === "ix" ? book.doneIx : book.doneTx;
    if (done.includes(found.id)) {
      already = true;
      continue;
    }
    if (chosen.some((entry) => entry.id === found.id && entry.kind === item.kind)) continue;
    chosen.push({
      kind: item.kind,
      id: found.id,
      label: found.label,
      harmful: found.harmful,
      result: item.kind === "ix" ? book.ix.find((entry) => entry.id === found.id)?.result : undefined,
    });
  }
  const named = (label: string, id: string) => {
    const rawId = id.replace(/-/g, "");
    if (rawId.length >= 4 && raw.includes(rawId)) return true;
    return label
      .toLowerCase()
      .split(/[^a-z0-9]+/)
      .filter((word) => word.length >= 6 && !/before|review|senior|target|avoids|critical|oxygen|capillary/.test(word))
      .some((word) => raw.includes(word));
  };
  for (const kind of ["ix", "tx"] as const) {
    const list = kind === "ix" ? book.ix : book.tx;
    const done = kind === "ix" ? book.doneIx : book.doneTx;
    for (const entry of list) {
      if (done.includes(entry.id) || chosen.some((item) => item.id === entry.id && item.kind === kind)) continue;
      if (bloodAsk && entry.id === "bloods") continue;
      if (entry.id === "oxygen" && (probeOnly(raw) || !device)) continue;
      if (!named(entry.label, entry.id)) continue;
      chosen.push({
        kind,
        id: entry.id,
        label: entry.label,
        harmful: entry.harmful,
        result: kind === "ix" ? book.ix.find((item) => item.id === entry.id)?.result : undefined,
      });
    }
  }
  if (device && !chosen.some((item) => item.id === "oxygen") && !book.doneTx.includes("oxygen")) {
    const found = book.tx.find((entry) => entry.id === "oxygen");
    if (found) chosen.push({ kind: "tx", id: found.id, label: found.label });
  }
  if (drug?.id && !chosen.some((item) => item.id === drug.id) && !book.doneTx.includes(drug.id)) {
    const found = book.tx.find((entry) => entry.id === drug.id);
    if (found) chosen.push({ kind: "tx", id: found.id, label: found.label });
  }
  const blocked = chosen.filter((entry) => clashesAllergy(book.allergy, entry.id, entry.label) && !/anyway|despite the allergy|i accept/.test(raw));
  const rest = chosen.filter((entry) => !blocked.includes(entry));
  const justified = /because|worried|suspect|rule out|indication|in case|septic|sepsis|infect|bleed|chest pain|short of breath|overdose|anaphyl/.test(raw);
  const safe = rest.filter((entry) => entry.kind === "tx" || !entry.harmful || justified);
  if (blocked.length && !safe.length) {
    return reply(`No. The allergy band says ${book.allergy}. I am not drawing up ${blocked[0].label}.`);
  }
  if (rest.length && !safe.length) {
    const why = rest.find((entry) => entry.result)?.result;
    return reply(why ? `Not yet. ${why}` : `I can request ${rest[0].label}, but not on a hunch. What is the indication?`);
  }
  const culturesIn = book.doneIx.includes("cultures") || safe.some((entry) => entry.id === "cultures");
  const holdAntibiotic = safe.filter((entry) => entry.id === "antibiotic" && !culturesIn && !/anyway|don't wait|do not wait|give it now/.test(raw));
  const going = safe.filter((entry) => !holdAntibiotic.includes(entry));
  if (going.length || holdAntibiotic.length || blocked.length) {
    const tests = going.filter((entry) => entry.kind === "ix");
    const drugs = going.filter((entry) => entry.kind === "tx").map((entry) => entry.label);
    const bits: string[] = [];
    if (tests.length) {
      bits.push(
        tests
          .map((entry) => (entry.result ? `${entry.label}. ${entry.result}` : `I'll send ${entry.label}. It will show on the left.`))
          .join(" "),
      );
    }
    if (drugs.length) {
      const mask = going.find((entry) => entry.id === "oxygen");
      const rest = drugs.filter((label) => !mask || label !== mask.label);
      if (mask && device) bits.push(`Oxygen on: ${device}.`);
      if (rest.length) bits.push(`Drawing up ${rest.join(", ")}.`);
    }
    if (drug && !bits.some((bit) => bit.includes(drug.speech.slice(0, 18)))) bits.push(drug.speech);
    if (vagueOxygen) bits.push(O2_MENU);
    if (holdAntibiotic.length) bits.push("I won't start the antibiotic until blood cultures are in the lab.");
    if (blocked.length) bits.push(`And I will not give ${blocked[0].label}. Read the allergy band.`);
    if (bloodAsk) bits.push(pick(BLOOD_ASKS, raw));
    if (askingObs) bits.push(obsLine(book, raw));
    if (social && !findings) bits.unshift(social);
    if (!bits.length && already) bits.push("That's already been sent.");
    return reply(bits.join(" ") || `I'm ${book.nurseName}. Say that once more as a drug or a test.`, {
      orders: going.map((entry) => ({ kind: entry.kind, id: entry.id })),
    });
  }
  if (already) {
    const extra = [bloodAsk ? pick(BLOOD_ASKS, raw) : "", askingObs ? obsLine(book, raw) : ""].filter(Boolean).join(" ");
    return reply(extra || "That's already away. It is on the left if it's back, or still pending.");
  }
  if (bloodAsk) {
    const extra = askingObs ? ` ${obsLine(book, raw)}` : "";
    return reply(`${pick(BLOOD_ASKS, raw)}${extra}`);
  }
  if (askingObs) {
    return reply(obsLine(book, raw));
  }
  if (social && !missed) return reply(social, { verbatim: true });
  if (missed && !drug && !findings && !hands && !sugar) {
    return reply(social ? `${social} We haven't got the other request for this patient.` : "We haven't got that for this patient. What are you worried about?", { verbatim: true });
  }
  if (drug) return reply([drug.speech, vagueOxygen ? O2_MENU : ""].filter(Boolean).join(" "), { verbatim: true });
  if (vagueOxygen) return reply(O2_MENU, { verbatim: true });
  if (findings || hands || sugar) return reply([findings, hands, sugar].filter(Boolean).join(" "));
  if (guide) return reply("The trust guideline is on the screen.");
  if (/\b(cannula|venflon|iv access|wide bore|two large)\b/.test(raw)) {
    return reply("Cannula is in. Tell me which bloods you want through it.");
  }
  if (/\b(urine output|how's the urine|how much urine|catheter output)\b/.test(raw)) {
    return reply("There's about 30 ml of dark urine since they came in. Not a good output. Say if you want a catheter.");
  }
  if (/\b(suction|airway adjunct|guedel ready|nasopharyngeal)\b/.test(raw)) {
    return reply("Suction is on and the airway kit is at the bedside.");
  }
  if (/\b(thank)\b/.test(raw)) return reply("That's alright. I'm staying with them.");
  if (/\?|\b(what|who|why|how|can you|could you|tell me|do you know)\b/.test(raw)) {
    return reply(`I'm ${book.nurseName}. I can give you the handover on ${book.patient}, the observations, or a drug or test by name.`, { verbatim: true });
  }
  return reply(`I'm ${book.nurseName}, with ${book.patient}. Say the drug, the test, or the question again in one line.`, { verbatim: true });
}

export function phonePlan(book: OrderBook, who: "reg" | "consultant" | "crash", text: string): Plan {
  if (who === "crash") return crashPlan(book, text.toLowerCase());
  const raw = text.toLowerCase();
  const news = news2(book.vitals, book.oxygen);
  const ok = justifiedSbar(book, raw);
  if (who === "consultant") {
    if (!ok) {
      return {
        who,
        role: "consultant",
        speech: "I've got you. Finish the bit you're on — what you found, and what you want me to do.",
      };
    }
    if (news < 7 && !book.dx) {
      return {
        who,
        role: "consultant",
        speech: "Have you spoken to the registrar? If this is stable, give them your impression first. Call me back if you are still stuck.",
      };
    }
    return {
      who,
      role: "consultant",
      speech: `Thank you. I agree this is ${book.dx ? "worth acting on" : "a sick patient"}. Carry on the treatment you have started and I will review. Document the SBAR.`,
      escalate: true,
    };
  }
  if (!ok) {
    return {
      who: "reg",
      role: "reg",
      speech: "I'm here. Keep going — the NEWS, what you found, and whether you want a review or advice.",
    };
  }
  if (news < 5 && !/review|advice|worried|please come|not sure/.test(raw)) {
    return {
      who: "reg",
      role: "reg",
      speech: "They sound stable. What is the question? Don't bleep me just to read the obs out.",
    };
  }
  return {
    who: "reg",
    role: "reg",
    speech: `Got it. ${book.patient.split(" ")[0]}, NEWS ${news}. I'll come. Don't leave them, repeat the obs after each treatment, and have the notes open.`,
    escalate: true,
  };
}

function crashPlan(book: OrderBook, text: string): Plan {
  if (periArrest(book, text)) {
    return {
      who: "crash",
      role: "crash",
      speech: "2222 is out. Crash trolley is coming. Open the airway, start oxygen, and get on the chest if there is no pulse.",
      escalate: true,
    };
  }
  return {
    who: "crash",
    role: "crash",
    speech: "We're coming, but this does not sound like an arrest. Stand the team down in your head and be ready to explain an inappropriate 2222.",
    inappropriate: true,
    escalate: false,
  };
}
