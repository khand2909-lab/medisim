import type { Scenario, System } from "@/game/scenarios";
import { nurseNameFor, nursePlan, phonePlan, requestsObs, wantsFullExam, examSystems, type Audience, type Plan } from "@/game/phone";
import { chartFor } from "@/game/dossier";
import { alreadySaid, patientTurn, wardHandover } from "@/game/person";
import { applyDelta, applyDrift, clamp, type Vitals } from "@/game/vitals";
import { crisisOf, inRegister, paceOf, type Mode } from "@/game/difficulty";

export type LogWho = "you" | "patient" | "nurse" | "reg" | "consultant" | "crash" | "exam" | "result" | "note";

export type LogLine = { who: LogWho; text: string; id?: number };

export type Pending = { id: string; kind: "ix" | "tx"; left: number };

export type SimState = {
  scenario: Scenario;
  vitals: Vitals;
  oxygen: boolean;
  assessed: System[];
  ix: string[];
  tx: string[];
  orderedIx: string[];
  orderedTx: string[];
  pending: Pending[];
  clock: number;
  dangerous: string[];
  culturesLate: boolean;
  dx: string | null;
  obs: boolean;
  log: LogLine[];
  playerLines: string[];
  mode: Mode;
  dead: boolean;
  seizing: boolean;
  down: number;
};

export type Action =
  | { type: "boot"; state: SimState }
  | { type: "assess"; system: System; quiet?: boolean }
  | { type: "request"; id: string }
  | { type: "treat"; id: string }
  | { type: "dx"; id: string }
  | { type: "say"; hold?: number; text: string; to?: Audience }
  | { type: "rewrite"; id?: number; who: LogWho; text: string }
  | { type: "tick"; dt: number };

export type Domain = { label: string; score: number; max: number };

export type GradeResult = {
  total: number;
  letter: string;
  domains: Domain[];
  didWell: string[];
  missed: string[];
  critical: string[];
  model: string;
  revise: string[];
};

export function letterGrade(score: number) {
  if (score >= 95) return "A+";
  if (score >= 85) return "A";
  if (score >= 75) return "B";
  if (score >= 65) return "C";
  if (score >= 55) return "D";
  if (score >= 50) return "E";
  if (score >= 40) return "F";
  if (score >= 30) return "G";
  return "U";
}

function bedsideResult(scenario: Scenario, id: string) {
  const hr = scenario.start.hr;
  const rhythm = hr >= 110 ? "Sinus tachycardia" : hr < 55 ? "Sinus bradycardia" : "Sinus rhythm";
  const chest = scenario.exam.breathing.toLowerCase();
  if (id === "ecg") return `${rhythm}. No ST elevation.`;
  if (id === "echo") return "No pericardial effusion. The left ventricle is contracting on these views. Not a formal departmental study.";
  if (id === "cxr") {
    if (/crackles|consolidation|bronchial/.test(chest)) return "Patchy consolidation. No pneumothorax.";
    if (/wheez|hyperinflat/.test(chest)) return "Hyperinflation. No pneumothorax.";
    return "No pneumothorax, no florid oedema, no obvious consolidation.";
  }
  if (id === "cthead") return "No acute haemorrhage, no mass effect, no midline shift.";
  if (id === "glucose") return `Fingerstick glucose ${scenario.start.glucose.toFixed(1)} mmol/L.`;
  if (id === "vbg") {
    const shocked = scenario.start.sbp < 95;
    return `pH ${shocked ? "7.30" : "7.39"}, lactate ${shocked ? "3.2" : "1.2"}, potassium 4.3.`;
  }
  if (id === "cultures") return "Two sets taken. Nothing has grown yet, which is what you expect in the first hour.";
  return "";
}

const ALWAYS_IX: { id: string; label: string }[] = [
  { id: "ecg", label: "12-lead ECG" },
  { id: "cxr", label: "Chest X-ray" },
  { id: "echo", label: "Bedside echo" },
  { id: "cthead", label: "CT head" },
  { id: "glucose", label: "Capillary glucose" },
  { id: "vbg", label: "Venous gas" },
  { id: "cultures", label: "Blood cultures" },
];

function withBedsideTests(scenario: Scenario): Scenario {
  const ids = new Set(scenario.investigations.map((item) => item.id));
  const extra = ALWAYS_IX.filter((item) => !ids.has(item.id)).map((item) => ({
    id: item.id,
    label: item.label,
    result: bedsideResult(scenario, item.id),
  }));
  if (!extra.length) return scenario;
  return { ...scenario, investigations: [...scenario.investigations, ...extra] };
}

export function createSim(scenario: Scenario, mode: Mode = "medium"): SimState {
  const ready = withBedsideTests(scenario);
  return {
    scenario: ready,
    vitals: { ...scenario.start },
    oxygen: false,
    assessed: [],
    ix: [],
    tx: [],
    orderedIx: [],
    orderedTx: [],
    pending: [],
    clock: 0,
    dangerous: [],
    culturesLate: false,
    dx: null,
    playerLines: [],
    mode,
    dead: false,
    seizing: crisisOf(scenario.id) === "seize",
    down: 0,
    obs: mode === "intense" || crisisOf(scenario.id) === "seize",
    log: [
      { who: "nurse", text: `My name is ${nurseNameFor(scenario.id)}. I am the nurse. This is ${scenario.patient}. ${wardHandover(scenario.handover)}` },
      ...(crisisOf(scenario.id) === "scream"
        ? [{ who: "patient" as const, text: scenario.fallback }]
        : crisisOf(scenario.id) === "seize"
          ? [{ who: "patient" as const, text: "He can't speak. He is still fitting. I'm with him." }]
          : []),
    ],
  };
}

export function commsProgress(lines: string[]) {
  let warned = false;
  let clear = false;
  let blunt = false;
  let empathy = false;
  let check = false;
  let family = false;
  let falseHope = false;
  for (const raw of lines) {
    const text = raw.toLowerCase();
    if (/you'll be fine|you will be fine|nothing to worry|definitely curable|guaranteed/.test(text)) falseHope = true;
    if (/afraid|difficult news|serious news|hard news|wish i|sit down/.test(text)) warned = true;
    if (/sorry|i understand|frighten|scary|i can see|take your time|i'm with you|i am with you/.test(text)) empathy = true;
    if (/make sense|any questions|what have you heard|how does that sound|what do you understand|shall i repeat/.test(text)) check = true;
    if (/family|daughter|husband|partner|someone with you|bring someone/.test(text)) family = true;
    if (/cancer|tumour|tumor|malignant/.test(text)) {
      if (!warned) blunt = true;
      clear = true;
    }
  }
  return { warned, clear, blunt, empathy, check, family, falseHope };
}

export function patientReply(scenario: Scenario, said: string, previous: string[], spoken: string[] = []) {
  const text = said.toLowerCase();
  if (scenario.kind === "conversation" && scenario.script !== "explain" && !scenario.rubric) {
    if (/\b(your name|who are you)\b/.test(text)) {
      return alreadySaid(spoken, `I'm ${scenario.patient}.`) ? `Yes, ${scenario.patient}.` : `I'm ${scenario.patient}.`;
    }
    const before = commsProgress(previous);
    const warned = before.warned || /afraid|difficult news|serious news|hard news|wish i|sit down/.test(text);
    if (/you'll be fine|you will be fine|nothing to worry|definitely curable|guaranteed/.test(text)) {
      return "Please don't tell me I'll be fine if you don't actually know that. What did the scan show?";
    }
    if (/cancer|tumour|tumor|malignant/.test(text)) {
      if (!warned) return "Cancer? You're just going to say it like that? Am I going to die?";
      return "So it is cancer. I knew something was wrong. Is there any treatment?";
    }
    if (/die|dying|death|how long/.test(text)) return "Am I going to die? I need you to be honest, but please don't rush past me.";
    if (/treatment|chemo|option|specialist|next step/.test(text)) return "Is there treatment, or are you saying it's too late?";
    if (/family|daughter|husband|partner|someone with you|bring/.test(text)) {
      return "My daughter doesn't know. I don't know how to tell her. Could someone help me do that?";
    }
    if (/sorry|understand|fright|scary|with you|take your time|i can see/.test(text)) {
      return "Thank you. I'm frightened. Can you say it in plain words?";
    }
    if (/question|make sense|heard|repeat|understand/.test(text)) {
      return "I think you're saying it's serious. I still need the word for what it is.";
    }
    const fallback = `I'm ${scenario.patient}. ${scenario.fallback}`;
    return alreadySaid(spoken, fallback) ? "Ask me the next part. I don't want to say the same thing again." : fallback;
  }
  return patientTurn(scenario, said, spoken);
}

function bookOf(state: SimState) {
  const surname = state.scenario.patient.split(" ").slice(-1)[0]?.toLowerCase() ?? "";
  return {
    patient: state.scenario.patient,
    surname,
    age: state.scenario.age,
    female: /mrs|miss|ms/i.test(state.scenario.patient),
    assessed: state.assessed.length,
    dx: state.scenario.differentials.find((item) => item.id === state.dx)?.label ?? null,
    vitals: state.vitals,
    oxygen: state.oxygen,
    ix: state.scenario.investigations.map((item) => ({ id: item.id, label: item.label, harmful: item.harmful, result: item.result })),
    tx: state.scenario.treatments.map((item) => ({ id: item.id, label: item.label, harmful: item.dangerous })),
    allergy: state.scenario.allergy,
    doneIx: state.orderedIx,
    doneTx: state.orderedTx,
    obs: state.obs,
    exam: state.scenario.exam,
    nurseName: nurseNameFor(state.scenario.id),
    complaint: state.scenario.complaint,
    handover: state.scenario.handover,
    lines: state.scenario.lines,
    heard: state.log.filter((line) => line.who === "nurse").map((line) => line.text),
    chart: chartFor(state.scenario),
    mode: state.mode,
  };
}

const DX_SKIP = new Set(["acute", "severe", "unclear", "source", "with", "from", "type", "adult", "likely", "possible", "query"]);

function heardExam(state: SimState, text: string, quiet = false) {
  let next = state;
  for (const system of examSystems(text)) {
    if (next.assessed.includes(system)) continue;
    next = reduceSim(next, { type: "assess", system, quiet });
  }
  return next;
}

function mentionsDx(raw: string, label: string, id: string) {
  if (new RegExp(`\\b${id}\\b`).test(raw)) return !new RegExp(`\\b(not|no|isn't|isnt)\\b[^.]{0,20}\\b${id}\\b`).test(raw);
  const words = label
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((word) => word.length >= 5 && !DX_SKIP.has(word));
  return words.some((word) => raw.includes(word) && !new RegExp(`\\b(not|no|isn't|isnt)\\b[^.]{0,24}${word}`).test(raw));
}

function heardDiagnosis(state: SimState, text: string) {
  const raw = text.toLowerCase();
  const hits = state.scenario.differentials.filter((item) => mentionsDx(raw, item.label, item.id));
  const choice = hits.find((item) => item.correct) ?? hits[0];
  if (!choice || state.dx === choice.id) return state;
  return reduceSim(state, { type: "dx", id: choice.id });
}

export function planReply(state: SimState, text: string, to: Audience = "patient"): Plan {
  if (to === "patient") {
    return {
      who: "patient",
      role: /\b(mrs|miss|ms)\b/i.test(state.scenario.patient) ? "patient-f" : "patient-m",
      speech: patientReply(
        state.scenario,
        text,
        state.playerLines,
        state.log.filter((line) => line.who === "patient").map((line) => line.text),
      ),
    };
  }
  const book = bookOf(state);
  if (to === "nurse") return nursePlan(book, text);
  return phonePlan(book, to, text);
}

function stable(state: SimState) {
  return state.scenario.treatments.filter((item) => item.core).every((item) => state.tx.includes(item.id));
}

function turnaround(kind: "ix" | "tx", id: string) {
  if (kind === "tx") {
    if (id === "oxygen" || id === "escalate") return 4;
    if (id === "fluids") return 12;
    return 8;
  }
  if (/echo|ecg|glucose|ketone|urine|peak/.test(id)) return 2;
  if (/cxr|xray/.test(id)) return 4;
  if (/ct/.test(id)) return 6;
  return 16;
}

function release(state: SimState, item: Pending): SimState {
  if (item.kind === "ix") {
    if (state.ix.includes(item.id)) return state;
    const test = state.scenario.investigations.find((entry) => entry.id === item.id);
    if (!test) return state;
    return {
      ...state,
      ix: [...state.ix, item.id],
      log: [...state.log, { who: "result", text: `${test.label}. ${test.result}` }],
    };
  }
  if (state.tx.includes(item.id)) return state;
  const treatment = state.scenario.treatments.find((entry) => entry.id === item.id);
  if (!treatment) return state;
  return {
    ...state,
    tx: [...state.tx, item.id],
    oxygen: state.oxygen || Boolean(treatment.oxygen),
    vitals: applyDelta(state.vitals, treatment.delta),
    log: [
      ...state.log,
      {
        who: "note",
        text: treatment.dangerous ? `Given ${treatment.label}. ${treatment.detail}` : `In: ${treatment.label}.`,
      },
    ],
  };
}

export function reduceSim(state: SimState, action: Action): SimState {
  if (action.type === "boot") return action.state;
  if (action.type === "tick") {
    if (state.scenario.kind === "conversation" || state.dead) return state;
    const pace = paceOf(state.mode);
    const stillSick = state.mode === "intense" && !stable(state);
    let next: SimState = {
      ...state,
      clock: state.clock + action.dt,
      down: stillSick ? state.down + action.dt : 0,
      vitals: applyDrift(state.vitals, state.scenario.drift, action.dt * pace, stable(state)),
    };
    const waiting: Pending[] = [];
    for (const item of state.pending) {
      const left = item.left - action.dt;
      if (left > 0) waiting.push({ ...item, left });
      else next = release(next, item);
    }
    next = { ...next, pending: waiting };
    if (stable(next)) next = { ...next, down: 0 };
    next.seizing = crisisOf(state.scenario.id) === "seize" && !next.tx.includes("benzo");
    const fuse = next.dangerous.length ? 48 : 82;
    const crashing = next.mode === "intense" && !stable(next);
    if (crashing && next.down >= fuse * 0.5 && !next.log.some((line) => line.text.startsWith("Peri-arrest"))) {
      next = {
        ...next,
        log: [...next.log, { who: "note", text: "Peri-arrest. The physiology is not waiting for the rest of the history." }],
      };
    }
    if (crashing && next.down >= fuse) {
      next = {
        ...next,
        dead: true,
        seizing: false,
        vitals: { ...next.vitals, hr: 0, sbp: 0, dbp: 0, rr: 0, gcs: 3 },
        log: [...next.log, { who: "note", text: "No pulse. No respiratory effort. The patient has died." }],
      };
    }
    return next;
  }

  if (action.type === "assess") {
    if (state.assessed.includes(action.system)) return state;
    const finding = state.scenario.exam[action.system];
    return {
      ...state,
      assessed: [...state.assessed, action.system],
      log: action.quiet ? state.log : [...state.log, { who: "exam", text: inRegister(finding, state.mode) }],
    };
  }

  if (action.type === "request") {
    if (state.orderedIx.includes(action.id)) return state;
    const test = state.scenario.investigations.find((item) => item.id === action.id);
    if (!test) return state;
    return {
      ...state,
      orderedIx: [...state.orderedIx, action.id],
      pending: [...state.pending, { id: action.id, kind: "ix", left: turnaround("ix", action.id) }],
      log: [...state.log, { who: "note", text: `${test.label} sent. Not back yet.` }],
    };
  }

  if (action.type === "treat") {
    if (state.orderedTx.includes(action.id)) return state;
    const treatment = state.scenario.treatments.find((item) => item.id === action.id);
    if (!treatment) return state;
    const culturesLate = state.culturesLate || (Boolean(treatment.culturesBefore) && !state.orderedIx.includes("cultures"));
    return {
      ...state,
      orderedTx: [...state.orderedTx, action.id],
      pending: [...state.pending, { id: action.id, kind: "tx", left: turnaround("tx", action.id) }],
      dangerous: treatment.dangerous ? [...state.dangerous, treatment.label] : state.dangerous,
      culturesLate,
      log: [
        ...state.log,
        {
          who: "note",
          text: treatment.dangerous ? `Prescribed ${treatment.label}. That is unsafe.` : `Prescribed ${treatment.label}.`,
        },
      ],
    };
  }

  if (action.type === "dx") {
    const choice = state.scenario.differentials.find((item) => item.id === action.id);
    if (!choice) return state;
    return {
      ...state,
      dx: action.id,
      log: [...state.log, { who: "note", text: `Committed: ${choice.label}.` }],
    };
  }

  if (action.type === "rewrite") {
    const log = state.log.slice();
    for (let i = log.length - 1; i >= 0; i -= 1) {
      if (action.id ? log[i].id === action.id : log[i].who === action.who) {
        log[i] = { ...log[i], text: action.text };
        return { ...state, log };
      }
    }
    return state;
  }

  if (action.type !== "say") return state;
  const to = action.to ?? "patient";
  const plan = planReply(state, action.text, to);
  let next: SimState = {
    ...state,
    obs: state.obs || requestsObs(action.text) || wantsFullExam(action.text),
    playerLines: to === "patient" || to === "nurse" ? [...state.playerLines, action.text] : state.playerLines,
    log: [...state.log, { who: "you", text: action.text }, action.hold && plan.who === "patient" ? { who: plan.who, text: "…", id: action.hold } : { who: plan.who, text: plan.speech }],
  };
  next = heardExam(next, action.text, to === "nurse" && examSystems(action.text).length > 0);
  next = heardDiagnosis(next, action.text);
  for (const order of plan.orders ?? []) {
    next = reduceSim(next, order.kind === "ix" ? { type: "request", id: order.id } : { type: "treat", id: order.id });
  }
  if (plan.escalate && !next.orderedTx.includes("escalate")) {
    next = {
      ...next,
      orderedTx: [...next.orderedTx, "escalate"],
      tx: next.tx.includes("escalate") ? next.tx : [...next.tx, "escalate"],
      log: [...next.log, { who: "note", text: "Senior review accepted. Stay with the patient." }],
    };
  }
  if (plan.inappropriate && !next.dangerous.includes("Inappropriate 2222")) {
    next = { ...next, dangerous: [...next.dangerous, "Inappropriate 2222"] };
  }
  return next;
}

export function gradeSim(state: SimState): GradeResult {
  if (state.dead) {
    return {
      total: 0,
      letter: "Fail",
      domains: [
        { label: "Clinical assessment", score: 0, max: 15 },
        { label: "Management", score: 0, max: 25 },
      ],
      didWell: [],
      missed: ["The physiology was left to run."],
      critical: ["The patient died before the emergency was controlled."],
      model: state.scenario.model,
      revise: ["Treat before you move on", ...state.scenario.revise],
    };
  }
  if (state.scenario.rubric?.length) return gradeRubric(state);
  if (state.scenario.kind === "conversation" && state.scenario.script === "explain") return gradeExplain(state);
  if (state.scenario.kind === "conversation") return gradeConversation(state);
  return gradeEmergency(state);
}

function gradeRubric(state: SimState): GradeResult {
  const blob = state.playerLines.join(" ").toLowerCase();
  const domains: Domain[] = [];
  const didWell: string[] = [];
  const missed: string[] = [];
  const critical: string[] = [];
  for (const item of state.scenario.rubric ?? []) {
    const hit = new RegExp(item.pattern, "i").test(blob);
    const passed = item.invert ? !hit : hit;
    domains.push({ label: item.label, score: passed ? item.max : 0, max: item.max });
    if (passed) didWell.push(item.hit);
    else missed.push(item.miss);
    if (item.invert && hit && item.critical) critical.push(item.miss);
  }
  const total = clamp(domains.reduce((sum, domain) => sum + domain.score, 0), 0, 100);
  return {
    total,
    letter: letterGrade(total),
    domains,
    didWell: didWell.length ? didWell : ["You sat down and spoke to them."],
    missed: missed.length ? missed : ["The conversation covered the station."],
    critical,
    model: state.scenario.model,
    revise: state.scenario.revise,
  };
}

function gradeEmergency(state: SimState): GradeResult {
  const scenario = state.scenario;
  const assessment = Math.round((15 * state.assessed.length) / 5);
  const chosen = scenario.differentials.find((item) => item.id === state.dx);
  const reasoning = chosen?.correct ? 20 : chosen?.close ? 8 : 0;

  const good = scenario.investigations.filter((item) => item.appropriate);
  const goodHit = good.filter((item) => state.orderedIx.includes(item.id)).length;
  const harmfulHit = scenario.investigations.filter((item) => item.harmful && state.orderedIx.includes(item.id));
  let investigations = good.length ? Math.round((15 * goodHit) / good.length) : 0;
  investigations = clamp(investigations - harmfulHit.length * 4 - (state.culturesLate ? 3 : 0), 0, 15);

  const cores = scenario.treatments.filter((item) => item.core);
  const credits = scenario.treatments.filter((item) => item.credit);
  const coreHit = cores.filter((item) => state.orderedTx.includes(item.id)).length;
  const creditHit = credits.filter((item) => state.orderedTx.includes(item.id)).length;
  const denom = cores.length + credits.length * 0.5;
  const numer = coreHit + creditHit * 0.5;
  let management = denom ? Math.round((25 * numer) / denom) : 0;
  if (state.dangerous.length) management = Math.max(0, management - 10);

  const blob = state.playerLines.join(" ").toLowerCase();
  let communication = 0;
  if (state.playerLines.length) communication += 5;
  if (/\b(breath|pain|happen|brought|cough|vomit|thirst|story|wrong|weak|speech|arms?\b|legs?\b|rash|tablet|taken|seizure|fits?\b|blood|dizz|headache|allerg|wheez|chest|urin|confus)/.test(blob)) communication += 5;
  if (/sorry|worry|understand|fright|with you|how are you|i'm dr|i am dr|my name/.test(blob)) communication += 5;

  const needsEscalation = cores.some((item) => item.id === "escalate");
  let professionalism = state.dangerous.length ? 0 : 4;
  if (needsEscalation) {
    if (state.orderedTx.includes("escalate")) professionalism += 6;
  } else {
    professionalism += 6;
  }

  const domains: Domain[] = [
    { label: "Clinical assessment", score: assessment, max: 15 },
    { label: "Reasoning", score: reasoning, max: 20 },
    { label: "Investigations", score: investigations, max: 15 },
    { label: "Management", score: management, max: 25 },
    { label: "Communication", score: communication, max: 15 },
    { label: "Professionalism", score: professionalism, max: 10 },
  ];
  const total = clamp(domains.reduce((sum, domain) => sum + domain.score, 0), 0, 100);

  const didWell: string[] = [];
  const missed: string[] = [];
  if (state.assessed.length === 5) didWell.push("You completed an A–E assessment.");
  else missed.push(`A–E missed: ${["airway", "breathing", "circulation", "disability", "exposure"].filter((item) => !state.assessed.includes(item as System)).join(", ")}.`);
  if (chosen?.correct) didWell.push(`Diagnosis: ${chosen.label}.`);
  else if (!chosen) missed.push("You did not commit to a working diagnosis.");
  else missed.push(`You called this ${chosen.label}. That does not fit the findings.`);
  const missedCore = cores.filter((item) => !state.orderedTx.includes(item.id));
  if (!missedCore.length && cores.length) didWell.push("The core treatments were started.");
  missedCore.forEach((item) => missed.push(`Not done: ${item.label}.`));
  const missedIx = good.filter((item) => !state.orderedIx.includes(item.id));
  missedIx.forEach((item) => missed.push(`Investigation not requested: ${item.label}.`));
  if (communication >= 10) didWell.push("You spoke to the patient, not only the monitor.");
  else missed.push("Introduce yourself and ask what happened. Empathy is marked.");

  const critical = [...state.dangerous];
  harmfulHit.forEach((item) => critical.push(`${item.label} was not indicated and cost time.`));
  if (state.culturesLate) critical.push("Antibiotics were given before blood cultures.");

  return {
    total,
    letter: letterGrade(total),
    domains,
    didWell: didWell.length ? didWell : ["You stayed with the case and handed it in."],
    missed: missed.length ? missed : ["Nothing major was left undone."],
    critical,
    model: scenario.model,
    revise: scenario.revise,
  };
}

function gradeExplain(state: SimState): GradeResult {
  const blob = state.playerLines.join(" ").toLowerCase();
  const named = /diabetes|type 2|sugar|glucose/.test(blob);
  const why = /eye|kidney|heart|feet|stroke|nerve/.test(blob);
  const plan = /metformin|tablet|diet|weight|walk|nurse|hba1c|follow|review/.test(blob);
  const check = /make sense|question|understand|say it back|repeat/.test(blob);
  const safety = /sick|unwell|hypo|who to call|gp|safety|thirst/.test(blob);
  const falseHope = /nothing to worry|you'll be fine|you will be fine|definitely curable|not diabetes/.test(blob);
  const domains: Domain[] = [
    { label: "Plain explanation", score: named ? 20 : 0, max: 20 },
    { label: "Why it matters", score: why ? 20 : 0, max: 20 },
    { label: "Plan", score: plan ? 15 : 0, max: 15 },
    { label: "Checked understanding", score: check ? 15 : 0, max: 15 },
    { label: "Safety net", score: safety ? 15 : 0, max: 15 },
    { label: "No false reassurance", score: falseHope ? 0 : 15, max: 15 },
  ];
  const total = clamp(domains.reduce((sum, domain) => sum + domain.score, 0), 0, 100);
  const missed: string[] = [];
  if (!named) missed.push("Name type 2 diabetes in ordinary words.");
  if (!why) missed.push("Say why it matters: eyes, kidneys, heart, feet.");
  if (!plan) missed.push("Give a plan: tablet, food, weight, and follow-up.");
  if (!check) missed.push("Ask her to say back what she understood.");
  if (!safety) missed.push("Safety-net what to do if she becomes unwell.");
  if (falseHope) missed.push("Do not tell her it is nothing.");
  return {
    total,
    letter: letterGrade(total),
    domains,
    didWell: missed.length ? ["You sat down and talked it through."] : ["The explanation covered the station."],
    missed: missed.length ? missed : ["Nothing major was left unsaid."],
    critical: falseHope ? ["False reassurance."] : [],
    model: state.scenario.model,
    revise: state.scenario.revise,
  };
}

function gradeConversation(state: SimState): GradeResult {
  const marks = commsProgress(state.playerLines);
  const warning = marks.clear && !marks.blunt ? 15 : marks.blunt ? 4 : 0;
  const clear = marks.clear ? 20 : 0;
  const empathy = marks.empathy ? 20 : 0;
  const check = marks.check ? 15 : 0;
  const family = marks.family ? 15 : 0;
  const honest = marks.falseHope ? 0 : 15;
  const domains: Domain[] = [
    { label: "Warning shot", score: warning, max: 15 },
    { label: "Plain diagnosis", score: clear, max: 20 },
    { label: "Empathy", score: empathy, max: 20 },
    { label: "Checked understanding", score: check, max: 15 },
    { label: "Family and support", score: family, max: 15 },
    { label: "No false reassurance", score: honest, max: 15 },
  ];
  const total = clamp(domains.reduce((sum, domain) => sum + domain.score, 0), 0, 100);
  const didWell: string[] = [];
  const missed: string[] = [];
  if (marks.warned && !marks.blunt) didWell.push("You prepared her before the word cancer.");
  if (marks.clear && !marks.blunt) didWell.push("You named the diagnosis in plain language.");
  if (marks.empathy) didWell.push("You acknowledged that she was frightened.");
  if (marks.check) didWell.push("You checked what she had understood.");
  if (marks.family) didWell.push("You offered help with telling her daughter.");
  if (!marks.falseHope) didWell.push("You did not promise a cure you cannot promise.");
  if (!marks.clear) missed.push("She still does not have the word for the diagnosis.");
  if (marks.blunt) missed.push("The diagnosis landed without a warning shot.");
  if (!marks.empathy) missed.push("Name the fear. Sorry, or 'I can see this is frightening', is enough.");
  if (!marks.check) missed.push("Ask what she has understood, or whether it makes sense.");
  if (!marks.family) missed.push("Ask who should be with her. Her daughter does not know.");
  if (marks.falseHope) missed.push("Telling her she will be fine is not kind here. It is false.");
  return {
    total,
    letter: letterGrade(total),
    domains,
    didWell: didWell.length ? didWell : ["You sat down and spoke to her."],
    missed: missed.length ? missed : ["The conversation covered the station."],
    critical: marks.falseHope ? ["False reassurance."] : [],
    model: state.scenario.model,
    revise: state.scenario.revise,
  };
}
