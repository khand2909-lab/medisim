import { useEffect, useReducer, useRef, useState } from "react";
import { Activity, MessageSquare, Mic, Phone } from "lucide-react";
import { CASES, doorNote, FIRMS, getCase, specialtyOf, stationArea, ukmlaFor, type CaseId, type Specialty } from "@/game/scenarios";
import { createSim, gradeSim, planReply, reduceSim, type GradeResult } from "@/game/logic";
import { briefFrom, tailorLine, warmTalk } from "@/game/dialogue";
import { wardHandover } from "@/game/person";
import { outsideScript } from "@/game/dossier";
import { GUIDES, matchGuideline } from "@/game/guidelines";
import { nurseNameFor, type Audience } from "@/game/phone";
import { NBME_LABS } from "@/game/labs";
import { pimpFor, type PimpQuestion } from "@/game/pimp";
import { news2 } from "@/game/vitals";
import { disableMic, enableMic, micWanted, playRing, recentSpeech, ringThenSpeak, bedsideNoise, setMicListener, setMicStatus, speakAs, untilQuiet } from "@/game/voice";
import { crisisOf, listedIn, MODES, type Mode } from "@/game/difficulty";
import type { VoiceRole } from "@/game/voice";
import type { MonitorRead, ShotId } from "@/game/cinematic";

type Phase = "menu" | "play" | "pimp" | "grade";
type Motion = "walk" | "bed" | "run" | "office";

import { bestFor, loadHistory, nextCase, saveAttempt, weakest, type Attempt } from "@/game/progress";

const PROGRESS_KEY = "medsim.progress.v1";

const LINES: { id: Audience; label: string }[] = [
  { id: "reg", label: "Registrar" },
  { id: "consultant", label: "Consultant" },
  { id: "crash", label: "2222" },
];

const CIRCUITS: { specialty: Specialty; title: string; detail: string; ids: CaseId[] }[] = [
  { specialty: "medicine", title: "Acute take", detail: "Stroke, bleed, anaphylaxis", ids: ["stroke", "bleed", "anaphylaxis"] },
  { specialty: "medicine", title: "The rest of the map", detail: "Eye, kidney, adrenal crisis", ids: ["glaucoma", "pyelo", "addison"] },
  { specialty: "medicine", title: "Ward round", detail: "Delirium, cord, fall", ids: ["delirium", "cord", "fall"] },
  { specialty: "medicine", title: "Comms circuit", detail: "News, diabetes, capacity", ids: ["news", "diabetes", "capacity"] },
  { specialty: "surgery", title: "Surgical take", detail: "Perforation, appendix, cold leg", ids: ["perforation", "appendix", "ischaemia"] },
  { specialty: "surgery", title: "Don't wait for a scan", detail: "Torsion, then the leg that is dying", ids: ["torsion", "fasciitis"] },
  { specialty: "obs", title: "Women's take", detail: "Ectopic, labour ward, 34 weeks", ids: ["ectopic", "pph", "preeclampsia"] },
  { specialty: "paeds", title: "Children's take", detail: "Wheeze, croup, a baby feeding less", ids: ["wheeze", "croup", "bronchiolitis"] },
  { specialty: "psychiatry", title: "Liaison", detail: "Voices, no sleep, a plan to die", ids: ["psychosis", "mania", "risk"] },
];

function clock(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

function round0(n: number) {
  return Math.round(n).toString();
}

function World({ shot, monitor, onReady }: { shot: ShotId; monitor: MonitorRead | null; onReady?: () => void }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const api = useRef<null | {
    setShot: (next: ShotId) => void;
    setMonitor: (next: MonitorRead | null) => void;
    dispose: () => void;
  }>(null);
  const shotRef = useRef(shot);
  const monRef = useRef(monitor);
  const readyRef = useRef(onReady);
  const [epoch, setEpoch] = useState(0);
  shotRef.current = shot;
  monRef.current = monitor;
  readyRef.current = onReady;

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    let dead = false;
    void import("@/game/cinematic").then((mod) => {
      if (dead || !ref.current) return;
      const handle = mod.mountCinematic(ref.current);
      api.current = handle;
      handle.setShot(shotRef.current);
      handle.setMonitor(monRef.current);
      requestAnimationFrame(() => requestAnimationFrame(() => readyRef.current?.()));
    });
    const remount = () => setEpoch((n) => n + 1);
    window.addEventListener("medsim-scene", remount);
    return () => {
      dead = true;
      window.removeEventListener("medsim-scene", remount);
      api.current?.dispose();
      api.current = null;
    };
  }, [epoch]);

  useEffect(() => {
    api.current?.setShot(shot);
  }, [shot]);

  useEffect(() => {
    api.current?.setMonitor(monitor);
  }, [monitor]);

  return <canvas ref={ref} className="pointer-events-none absolute inset-0 h-full w-full" aria-label="Three-dimensional hospital" />;
}

function shotFor(phase: Phase, motion: Motion, area: "acute" | "ward" | "clinic" | null, briefing: boolean, waiting: boolean): ShotId {
  if (phase === "menu") return "corridor";
  if (phase === "pimp" || phase === "grade" || motion === "office") return "office";
  if (waiting || briefing || motion === "walk") return "approach";
  if (motion === "run") return "run";
  if (area === "ward") return "ward";
  if (area === "clinic") return "clinic";
  return "resus";
}

export function MedsimApp() {
  const [phase, setPhase] = useState<Phase>("menu");
  const [caseId, setCaseId] = useState<CaseId | null>(null);
  const [sim, dispatch] = useReducer(reduceSim, null, () => createSim(getCase("sepsis")));
  const [running, setRunning] = useState(false);
  const [draft, setDraft] = useState("");
  const [voiceNote, setVoiceNote] = useState<string | null>(null);
  const [micOn, setMicOn] = useState(false);
  const [talkTo, setTalkTo] = useState<Audience>("patient");
  const [phoneOpen, setPhoneOpen] = useState(false);
  const [labsOpen, setLabsOpen] = useState(false);
  const [labQuery, setLabQuery] = useState("");
  const [osce, setOsce] = useState(true);
  const [mode, setMode] = useState<Mode>("medium");
  const [briefing, setBriefing] = useState(false);
  const [loadingCase, setLoadingCase] = useState(false);
  const [casePct, setCasePct] = useState(0);
  const [outside, setOutside] = useState(false);
  const [canProceed, setCanProceed] = useState(false);
  const [outsideLine, setOutsideLine] = useState("");
  const [mask, setMask] = useState<string | null>(null);
  const [left, setLeft] = useState(8 * 60);
  const [motion, setMotion] = useState<Motion>("walk");
  const [grade, setGrade] = useState<GradeResult | null>(null);
  const [lastGrade, setLastGrade] = useState<string | null>(null);
  const [history, setHistory] = useState<Attempt[]>([]);
  useEffect(() => setHistory(loadHistory()), []);
  const [queue, setQueue] = useState<CaseId[] | null>(null);
  const [step, setStep] = useState(0);
  const [marks, setMarks] = useState<number[]>([]);
  const [filter, setFilter] = useState("");
  const [firm, setFirm] = useState<Specialty | null>(null);
  const [guideId, setGuideId] = useState<string | null>(null);
  const [booted, setBooted] = useState(false);
  const [bootPct, setBootPct] = useState(14);
  const [bootLabel, setBootLabel] = useState("Opening the hospital");
  const [pimpStep, setPimpStep] = useState(0);
  const [pimpNotes, setPimpNotes] = useState<string[]>([]);
  const logRef = useRef<HTMLDivElement>(null);
  const sayRef = useRef<(text: string) => void>(() => {});
  const finishing = useRef(false);
  const walkTimer = useRef(0);
  const heardLog = useRef(0);
  const questions = useRef<PimpQuestion[]>([]);
  const greeted = useRef<string | null>(null);
  const loadTimer = useRef(0);
  const replySeq = useRef(0);
  const fromMic = useRef(false);
  const pimpOpen = useRef(false);
  const pimpToken = useRef(0);

  useEffect(() => {
    if (phase !== "play" || !running) {
      heardLog.current = sim.log.length;
      return;
    }
    const fresh = sim.log.slice(heardLog.current);
    heardLog.current = sim.log.length;
    const result = [...fresh].reverse().find((line) => line.who === "result");
    if (result) speakAs(result.text.slice(0, 180), "nurse");
  }, [sim.log, running, phase]);

  useEffect(() => {
    setMicListener((text) => {
      fromMic.current = true;
      sayRef.current(text);
      fromMic.current = false;
    });
    setMicStatus(setVoiceNote);
    let gone = false;
    const cap = window.setTimeout(() => {
      if (gone) return;
      setBootPct(100);
      setBootLabel("You're on call");
      setBooted(true);
    }, 2800);
    void warmTalk();
    window.speechSynthesis?.getVoices();
    return () => {
      gone = true;
      window.clearTimeout(cap);
      disableMic();
    };
  }, []);

  useEffect(() => {
    if (phase === "menu") {
      disableMic();
      setMicOn(false);
    }
  }, [phase]);

  useEffect(() => {
    void (async () => {
      try {
        const raw = localStorage.getItem(PROGRESS_KEY);
        if (!raw) return;
        const saved = JSON.parse(raw) as { last?: string };
        if (saved.last) setLastGrade(saved.last);
      } catch {
        /* ignore */
      }
    })();
  }, []);

  useEffect(() => {
    if (!running) return;
    let acc = 0;
    let last = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      acc += (now - last) / 1000;
      last = now;
      if (acc >= 0.5) {
        dispatch({ type: "tick", dt: Math.min(acc, 1) });
        acc = 0;
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [running]);

  useEffect(() => {
    if (!osce || !running) return;
    const id = window.setInterval(() => setLeft((value) => Math.max(0, value - 1)), 1000);
    return () => window.clearInterval(id);
  }, [osce, running]);

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight });
  }, [sim.log, pimpNotes, pimpStep]);

  function armWalk() {
    window.clearTimeout(walkTimer.current);
    setMotion("walk");
    walkTimer.current = window.setTimeout(() => setMotion("bed"), 2400);
  }

  function armRun() {
    window.clearTimeout(walkTimer.current);
    setMotion("run");
    walkTimer.current = window.setTimeout(() => setMotion("bed"), 1300);
  }

  function boot(id: CaseId | null, circuit = false) {
    finishing.current = false;
    setCaseId(id);
    setGrade(null);
    setTalkTo("patient");
    setPhoneOpen(false);
    setLabsOpen(false);
    setGuideId(null);
    setDraft("");
    setPimpStep(0);
    setPimpNotes([]);
    greeted.current = null;
    setPhase("play");
    if (!circuit) setQueue(null);
    if (id) {
      const next = createSim(getCase(id), mode);
      dispatch({ type: "boot", state: next });
      window.clearInterval(loadTimer.current);
      setLoadingCase(true);
      setCasePct(8);
      setOutside(false);
      setCanProceed(false);
      setOutsideLine("");
      setMask(null);
      setBriefing(false);
      setRunning(false);
      setMotion("walk");
      const started = Date.now();
      loadTimer.current = window.setInterval(() => {
        const pct = Math.min(100, Math.round(((Date.now() - started) / 2600) * 100));
        setCasePct(pct);
        if (pct < 100) return;
        window.clearInterval(loadTimer.current);
        setLoadingCase(false);
        const clinic = stationArea(next.scenario) === "clinic";
        if (clinic) {
          const line = outsideScript(next.scenario, nurseNameFor(next.scenario.id));
          setOutside(true);
          setOutsideLine(line);
          setTalkTo("nurse");
          window.setTimeout(() => speakAs(line, "nurse"), 350);
          window.setTimeout(() => setCanProceed(true), Math.min(8000, 1400 + Math.min(line.length, 280) * 22));
          return;
        }
        if (osce) {
          setBriefing(true);
          setLeft(8 * 60);
          return;
        }
        setRunning(true);
        armWalk();
        window.setTimeout(() => speakAs(`My name is ${nurseNameFor(next.scenario.id)}. I am the nurse. This is ${next.scenario.patient}. ${wardHandover(next.scenario.handover)}`, "nurse"), 500);
      }, 80);
    } else {
      setBriefing(false);
      setRunning(false);
      armWalk();
    }
  }

  function enterStation() {
    setBriefing(false);
    setRunning(true);
    armWalk();
    window.setTimeout(() => speakAs(`My name is ${nurseNameFor(sim.scenario.id)}. I am the nurse. This is ${sim.scenario.patient}. ${wardHandover(sim.scenario.handover)}`, "nurse"), 700);
  }

  function proceedIn() {
    setOutside(false);
    setCanProceed(false);
    setBriefing(false);
    setRunning(true);
    setTalkTo("patient");
    if (osce) setLeft(8 * 60);
    armWalk();
  }

  function voiceFor(who: Audience): VoiceRole {
    if (who === "patient") return /\b(mrs|miss|ms)\b/i.test(sim.scenario.patient) ? "patient-f" : "patient-m";
    return who;
  }

  function placeCall(id: Audience) {
    setTalkTo(id);
    if (id !== "reg" && id !== "consultant" && id !== "crash") return;
    if (greeted.current === id) return;
    greeted.current = id;
    const role = voiceFor(id);
    void (async () => {
      await untilQuiet();
      if (greeted.current !== id) return;
      ringThenSpeak("Hello, how can I help?", role);
    })();
  }

  function say(text: string) {
    const clean = text.trim();
    if (!clean) return;
    if (phase === "pimp") {
      answerPimp(clean, fromMic.current);
      return;
    }
    if (!running) return;
    const plan = planReply(sim, clean, talkTo);
    if (plan.orders?.some((order) => order.id === "oxygen")) {
      const raw = clean.toLowerCase();
      setMask(/venturi/.test(raw) ? "Venturi mask" : /nasal/.test(raw) ? "Nasal cannula" : /hudson/.test(raw) ? "Hudson mask" : "Non-rebreathe mask");
    }
    const guide = matchGuideline(clean);
    if (guide) setGuideId(guide);
    const seq = ++replySeq.current;
    dispatch({ type: "say", text: clean, to: talkTo, hold: seq });
    setDraft("");
    if (plan.role === "crash" || /2222|crash trolley|peri-arrest/.test(clean.toLowerCase())) armRun();
    const phone = plan.role === "reg" || plan.role === "consultant" || plan.role === "crash";
    const openLine = phone && greeted.current !== plan.role;
    if (openLine) greeted.current = plan.role;
    void (async () => {
      let line = plan.speech;
      if (phone && openLine) {
        await playRing();
        if (seq !== replySeq.current) return;
        if (!/^hello\b/i.test(line)) line = `Hello, how can I help? ${line}`;
      }
      if (seq !== replySeq.current && plan.who !== "patient") return;
      if (plan.who === "patient") {
        let spoken = false;
        const reply = await tailorLine(briefFrom(sim, clean, plan), (sentence, soFar) => {
          dispatch({ type: "rewrite", who: "patient", id: seq, text: soFar });
          if (seq !== replySeq.current) return;
          speakAs(sentence, plan.role, spoken);
          spoken = true;
        });
        if (reply) return;
        line = plan.speech;
        dispatch({ type: "rewrite", who: "patient", id: seq, text: line });
      }
      if (seq !== replySeq.current) return;
      speakAs(line, plan.role);
    })();
  }
  sayRef.current = say;

  function startCircuit(ids: CaseId[]) {
    setQueue(ids);
    setStep(0);
    setMarks([]);
    boot(ids[0], true);
  }

  function finish() {
    if (finishing.current || phase === "pimp" || phase === "grade") return;
    if (!running && !briefing) return;
    finishing.current = true;
    const result = gradeSim(sim);
    setGrade(result);
    setRunning(false);
    setBriefing(false);
    setPhoneOpen(false);
    setLabsOpen(false);
    setPhase("pimp");
    setMotion("office");
    setPimpStep(0);
    setPimpNotes([]);
    questions.current = pimpFor(sim.scenario);
    setMarks((prev) => {
      const copy = prev.slice();
      copy[step] = result.total;
      return copy;
    });
    const label = `${sim.scenario.title} · ${result.letter} · ${result.total}`;
    setLastGrade(label);
    setHistory(saveAttempt(sim.scenario.id, result.total, result.domains));
    try {
      const previous = JSON.parse(localStorage.getItem(PROGRESS_KEY) || "{}") as { best?: number; n?: number };
      const best = Math.max(previous.best ?? 0, result.total);
      localStorage.setItem(PROGRESS_KEY, JSON.stringify({ last: label, best, n: (previous.n ?? 0) + 1 }));
    } catch {
      /* storage may be blocked */
    }
    pimpOpen.current = false;
    window.setTimeout(() => openQuestion(0, "Sit down."), 400);
  }

  function heardHimself(text: string) {
    const said = text.toLowerCase().replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();
    const spoken = recentSpeech().toLowerCase().replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();
    if (!said || !spoken) return false;
    if (spoken.includes(said) || said.includes(spoken.slice(0, 48))) return true;
    const words = said.split(" ").filter((word) => word.length > 3);
    if (words.length < 3) return false;
    const hit = words.filter((word) => spoken.includes(word)).length;
    return hit / words.length > 0.6;
  }

  function openQuestion(index: number, preface = "") {
    const question = questions.current[index];
    const token = ++pimpToken.current;
    pimpOpen.current = false;
    if (!question) {
      window.setTimeout(() => {
        if (pimpToken.current === token) setPhase("grade");
      }, 600);
      return;
    }
    setPimpStep(index);
    const line = preface ? `${preface} ${question.ask}` : question.ask;
    speakAs(line, "consultant");
    window.setTimeout(() => {
      if (pimpToken.current !== token) return;
      pimpOpen.current = true;
    }, 900 + line.length * 68);
  }

  function answerPimp(text: string, mic = false) {
    const current = questions.current[pimpStep];
    if (!current) return;
    if (mic && (!pimpOpen.current || heardHimself(text))) return;
    pimpOpen.current = false;
    const reply = current.accept.test(text) ? current.right : current.wrong;
    setDraft("");
    setPimpNotes((prev) => [...prev, `You: ${text}`, reply]);
    const next = pimpStep + 1;
    const token = ++pimpToken.current;
    speakAs(reply, "consultant");
    window.setTimeout(() => {
      if (pimpToken.current !== token) return;
      if (next >= questions.current.length) {
        setPhase("grade");
        return;
      }
      openQuestion(next);
    }, 1000 + reply.length * 68);
  }

  function toggleMic() {
    if (micOn) {
      disableMic();
      setMicOn(false);
      setVoiceNote(null);
      return;
    }
    setVoiceNote("Allow the microphone.");
    void enableMic().then((problem) => {
      if (!micWanted()) return;
      if (problem) {
        setVoiceNote(problem);
        setMicOn(false);
        return;
      }
      setMicOn(true);
      setVoiceNote(null);
    });
  }

  useEffect(() => {
    if (phase !== "play") {
      bedsideNoise("off");
      return;
    }
    if (sim.dead) {
      bedsideNoise("alarm");
      return;
    }
    if (!running || loadingCase || briefing || outside) {
      bedsideNoise("off");
      return;
    }
    if (sim.seizing) bedsideNoise("seize");
    else if (crisisOf(sim.scenario.id) === "scream") bedsideNoise("agony");
    else bedsideNoise("off");
    return () => bedsideNoise("off");
  }, [phase, sim.dead, sim.seizing, sim.scenario.id, running, loadingCase, briefing, outside]);

  useEffect(() => {
    if (left === 0 && osce && running && phase === "play" && !briefing && !sim.dead) finish();
  }, [left, osce, running, phase, briefing, sim.dead]);

  useEffect(() => {
    if (sim.dead && running) setRunning(false);
  }, [sim.dead, running]);

  const scenario = caseId && phase !== "menu" ? sim.scenario : null;
  const news = scenario ? news2(sim.vitals, sim.oxygen) : 0;
  const area = scenario ? stationArea(scenario) : null;
  const frameShot = shotFor(phase, motion, area, briefing, loadingCase || outside);
  const monitor: MonitorRead | null =
    scenario && sim.obs && scenario.kind === "emergency" && phase === "play" && !briefing
      ? {
          hr: sim.vitals.hr,
          spo2: sim.vitals.spo2,
          sbp: sim.vitals.sbp,
          dbp: sim.vitals.dbp,
          rr: sim.vitals.rr,
          temp: sim.vitals.temp,
          news,
          oxygen: sim.oxygen,
        }
      : null;
  const needle = filter.trim().toLowerCase();
  const labNeedle = labQuery.trim().toLowerCase();
  const asking = questions.current[pimpStep];

  const firmMeta = FIRMS.find((item) => item.id === firm);
  const firmCases = CASES.filter((item) => listedIn(item.id, mode) && (!firm || specialtyOf(item) === firm));
  const menu = (
      <>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-[min(42rem,72%)] bg-gradient-to-r from-ink/80 via-ink/35 to-transparent" />
        <div className="relative z-20 flex h-full flex-col md:flex-row">
          <section className="flex flex-1 flex-col justify-between px-6 py-8 md:px-12 md:py-14">
            <div className="max-w-xl">
              <p className="text-sm font-medium tracking-[0.2em] text-teal uppercase">District general · on call</p>
              <h1 className="mt-3 font-display text-6xl font-semibold tracking-tight md:text-7xl">MEDSIM</h1>
              <p className="mt-4 max-w-md text-lg text-foam/85">
                {firmMeta
                  ? `${firmMeta.title}. ${firmMeta.detail} The camera walks. You talk. Nothing is listed for you.`
                  : `${CASES.length} stations on the UKMLA map. You are the FY1. The camera walks. You talk. Nothing is listed for you.`}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {MODES.map((item) => (
                  <button key={item.id} type="button" className={`min-h-11 rounded-full px-4 text-sm font-medium ${mode === item.id ? (item.id === "intense" ? "bg-alert text-foam" : "bg-teal text-foam") : "bg-foam/15 text-foam"}`} onClick={() => { setMode(item.id); setFirm(null); }}>
                    {item.title}
                  </button>
                ))}
              </div>
              <p className="mt-2 max-w-md text-sm text-foam/70">{MODES.find((item) => item.id === mode)?.detail}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                <button type="button" className={`min-h-11 rounded-full px-4 text-sm font-medium ${osce ? "bg-teal text-foam" : "bg-foam/15 text-foam"}`} onClick={() => setOsce(true)}>
                  8-minute stations
                </button>
                <button type="button" className={`min-h-11 rounded-full px-4 text-sm font-medium ${osce ? "bg-foam/15 text-foam" : "bg-teal text-foam"}`} onClick={() => setOsce(false)}>
                  Untimed
                </button>
              </div>
              {lastGrade && <p className="mt-4 text-sm text-foam/70">Last mark: {lastGrade}</p>}
              <div className="mt-4 text-sm text-foam/80">
                <p className="font-display text-2xl text-foam">Level {Math.floor(history.reduce((n, a) => n + a.total, 0) / 500) + 1}</p>
                <div className="my-2 h-2 w-56 overflow-hidden rounded-full bg-white/15">
                  <div className="h-full bg-teal" style={{ width: `${(history.reduce((n, a) => n + a.total, 0) % 500) / 5}%` }} />
                </div>
                <p>{new Set(history.map((a) => a.id)).size} of {CASES.length} patients seen</p>
                {weakest(history) && <p>Weakest area: {weakest(history)!.label} ({weakest(history)!.percent}%)</p>}
                <button type="button" className="mt-2 min-h-11 rounded-full bg-teal px-5 font-medium text-foam" onClick={() => boot(nextCase(history, CASES.filter((item) => listedIn(item.id, mode)).map((c) => c.id)))}>
                  See next patient
                </button>
              </div>
            </div>
            <p className="max-w-md text-sm text-foam/70">After each patient the consultant takes you to the office and questions you.</p>
          </section>
          <section className="flex max-h-[62%] flex-col gap-3 overflow-y-auto bg-foam/95 px-5 py-6 text-ink md:max-h-full md:w-[28rem]">
            {!firm && (
              <>
                <p className="text-xs font-medium tracking-[0.18em] text-teal uppercase">Choose a firm</p>
                <h2 className="font-display text-3xl">Who are you covering?</h2>
                {FIRMS.map((item) => {
                  const count = CASES.filter((scenario) => specialtyOf(scenario) === item.id && listedIn(scenario.id, mode)).length;
                  return (
                    <button key={item.id} type="button" className="rounded-2xl border border-line px-4 py-4 text-left" onClick={() => { setFirm(item.id); setFilter(""); }}>
                      <span className="block text-xs tracking-[0.14em] text-teal uppercase">{item.where}</span>
                      <span className="mt-1 block font-display text-2xl">{item.title}</span>
                      <span className="mt-1 block text-sm text-mist">{item.detail}</span>
                      <span className="mt-2 block text-sm text-ink">{count === 1 ? "1 patient" : `${count} patients`}</span>
                    </button>
                  );
                })}
              </>
            )}
            {firm && firmMeta && (
              <>
                <button type="button" className="self-start text-sm font-medium text-teal" onClick={() => setFirm(null)}>
                  All firms
                </button>
                <h2 className="font-display text-3xl">{firmMeta.title}</h2>
                <p className="text-sm text-mist">{firmMeta.where}</p>
                {CIRCUITS.filter((circuit) => circuit.specialty === firm && circuit.ids.every((id) => listedIn(id, mode))).map((circuit) => (
                  <button key={circuit.title} type="button" className="flex min-h-11 items-center justify-between rounded-2xl border border-line px-4 py-3 text-left" onClick={() => startCircuit(circuit.ids)}>
                    <span>
                      <span className="block font-medium">{circuit.title}</span>
                      <span className="block text-sm text-mist">{circuit.detail}</span>
                    </span>
                    <span className="text-sm text-teal">{circuit.ids.length}</span>
                  </button>
                ))}
                <input value={filter} onChange={(event) => setFilter(event.target.value)} placeholder="Find a patient" className="min-h-11 rounded-2xl border border-line bg-paper px-3" />
                {firmCases.length === 0 && <p className="text-sm text-mist">No patients on this firm at this level. Intense cases are in medicine and surgery.</p>}
                {(["acute", "ward", "clinic"] as const).map((place) => {
                  const items = firmCases.filter((item) => stationArea(item) === place).filter((item) => {
                    if (!needle) return true;
                    return `${item.complaint} ${item.bay}`.toLowerCase().includes(needle);
                  });
                  if (!items.length) return null;
                  return (
                    <div key={place} className="flex flex-col gap-2">
                      <h3 className="text-xs font-medium tracking-[0.18em] text-teal uppercase">{place === "acute" ? "On take" : place === "ward" ? "Ward" : "Clinic"}</h3>
                      {items.map((item) => (
                        <button key={item.id} type="button" className="flex min-h-11 items-center justify-between gap-3 rounded-2xl border border-line px-4 py-3 text-left" onClick={() => boot(item.id)}>
                          <span>
                            <span className="block font-medium">{item.complaint}</span>
                            <span className="block text-sm text-mist">{item.bay}{bestFor(history, item.id) !== null && ` · best ${bestFor(history, item.id)}`}</span>
                          </span>
                          {item.kind === "conversation" ? <MessageSquare className="size-4 shrink-0 text-teal" aria-hidden="true" /> : <Activity className="size-4 shrink-0 text-teal" aria-hidden="true" />}
                        </button>
                      ))}
                    </div>
                  );
                })}
              </>
            )}
          </section>
        </div>
      </>
  );

  const whoLabel = talkTo === "patient" ? "patient" : talkTo === "nurse" ? "nurse" : talkTo === "reg" ? "registrar" : talkTo === "consultant" ? "consultant" : "crash team";

  return (
    <main className="relative h-dvh overflow-hidden bg-[#c5d0d6] text-foam">
      <World shot={frameShot} monitor={phase === "menu" ? null : monitor} onReady={() => {
        setBootPct(100);
        setBootLabel("You're on call");
        window.setTimeout(() => setBooted(true), 280);
      }} />
      {sim.dead && phase === "play" && (
        <section className="absolute inset-0 z-40 flex items-center justify-center bg-black/80 px-4">
          <div className="w-[min(28rem,100%)] rounded-3xl bg-foam p-6 text-ink">
            <p className="text-xs tracking-[0.18em] text-alert uppercase">Time of death</p>
            <h2 className="mt-2 font-display text-4xl">No signs of life</h2>
            <p className="mt-3 text-sm leading-6">The patient deteriorated and died. In intense mode that is a failed resuscitation, not a cutscene.</p>
            <button type="button" className="mt-4 min-h-11 rounded-full bg-ink px-5 text-foam" onClick={finish}>Debrief</button>
          </div>
        </section>
      )}
      {sim.seizing && phase === "play" && running && !sim.dead && !loadingCase && !briefing && !outside && (
        <div className="pointer-events-none absolute top-[18%] left-1/2 z-20 w-[min(24rem,88vw)] -translate-x-1/2">
          <div className="convulsion rounded-3xl bg-black/60 p-3 text-foam shadow-lg">
            <svg viewBox="0 0 360 170" className="w-full" aria-hidden="true">
              <rect x="28" y="112" width="304" height="16" rx="6" fill="#1c3a40" />
              <circle cx="78" cy="142" r="9" fill="#0c2428" />
              <circle cx="286" cy="142" r="9" fill="#0c2428" />
              <g className="limb-r">
                <path d="M214 108 L268 92 L318 112" fill="none" stroke="#f2c7a5" strokeWidth="12" strokeLinecap="round" />
              </g>
              <path d="M128 108 C168 78 214 86 228 112 L196 122 L122 120 Z" fill="#e7f2ef" />
              <g className="limb-l">
                <path d="M150 100 L96 68 L62 92" fill="none" stroke="#f2c7a5" strokeWidth="12" strokeLinecap="round" />
              </g>
              <g>
                <circle cx="112" cy="86" r="24" fill="#f2c7a5" />
                <path d="M98 78 h12 M118 74 h12" stroke="#16343a" strokeWidth="2.4" strokeLinecap="round" />
                <path d="M100 98 q12 8 22 -2" fill="none" stroke="#9f2d2d" strokeWidth="2.2" />
              </g>
            </svg>
            <p className="text-center text-sm text-amber-200">Tonic-clonic seizure. Nothing goes in the mouth.</p>
          </div>
        </div>
      )}
      {phase === "play" && running && !sim.dead && !sim.seizing && !loadingCase && !briefing && !outside && crisisOf(sim.scenario.id) === "scream" && (
        <p className="pointer-events-none absolute top-24 left-1/2 z-20 -translate-x-1/2 rounded-full bg-alert/90 px-4 py-2 text-sm text-foam">Screaming. Control the bleeding before the history.</p>
      )}
      {!booted && (
        <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-ink text-foam">
          <p className="text-xs tracking-[0.28em] text-teal uppercase">District general</p>
          <h1 className="mt-3 font-display text-6xl font-semibold tracking-tight md:text-7xl">MEDSIM</h1>
          <p className="mt-8 text-sm text-foam/80">{bootLabel}</p>
          <div className="mt-3 h-1 w-56 overflow-hidden rounded-full bg-white/15">
            <div className="h-full bg-teal transition-[width] duration-300" style={{ width: `${bootPct}%` }} />
          </div>
        </div>
      )}
      {phase === "menu" && menu}
      {phase !== "menu" && (
      <>
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-24 bg-gradient-to-b from-ink/55 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-64 bg-gradient-to-t from-ink/80 via-ink/25 to-transparent" />

      <header className="relative z-20 flex items-center gap-2 px-3 pt-3 md:px-5">
        <button
          type="button"
          className="min-h-11 rounded-full bg-foam/95 px-4 text-sm font-medium text-ink"
          onClick={() => {
            setPhase("menu");
            setRunning(false);
            setBriefing(false);
            setMicOn(false);
          }}
        >
          Board
        </button>
        {osce && (running || briefing) && <span className={`rounded-full bg-foam/95 px-3 py-2 text-sm font-medium ${left < 60 ? "text-alert" : "text-ink"}`}>{clock(left)}</span>}
        <span className={`rounded-full px-3 py-2 text-xs font-medium tracking-wide uppercase ${mode === "intense" ? "bg-alert text-foam" : "bg-foam/95 text-ink"}`}>{mode}</span>
        <div className="ml-auto flex items-center gap-2">
          <button type="button" className={`min-h-11 rounded-full px-4 text-sm font-medium ${guideId ? "bg-teal text-foam" : "bg-foam/95 text-ink"}`} onClick={() => { setGuideId((id) => (id ? null : "index")); setLabsOpen(false); }}>
            Guide
          </button>
          <button type="button" className={`min-h-11 rounded-full px-4 text-sm font-medium ${labsOpen ? "bg-teal text-foam" : "bg-foam/95 text-ink"}`} onClick={() => { setLabsOpen((open) => !open); setPhoneOpen(false); setGuideId(null); }}>
            Labs
          </button>
          <button type="button" aria-pressed={micOn} className={`inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-medium ${micOn ? "bg-teal text-foam" : "bg-foam/95 text-ink"}`} onClick={toggleMic}>
            <Mic className="size-4" aria-hidden="true" />
            {micOn ? "Mic on" : "Mic"}
          </button>
        </div>
      </header>
      {voiceNote && <p className="relative z-20 mx-3 mt-2 max-w-md rounded-full bg-foam/95 px-4 py-2 text-sm text-ink">{voiceNote}</p>}
      {micOn && !voiceNote && <p className="relative z-20 mx-3 mt-2 text-sm text-foam/90">Listening. Pause when you finish a line.</p>}

      {guideId && (
        <section className="absolute top-16 right-3 z-30 flex max-h-[min(34rem,72vh)] w-[min(26rem,calc(100%-1.5rem))] flex-col overflow-hidden rounded-3xl border border-white/40 bg-foam/95 text-ink shadow-lg">
          <div className="flex items-center justify-between border-b border-line px-4 py-3">
            <p className="text-xs tracking-[0.16em] text-teal uppercase">Trust guidelines</p>
            <button type="button" className="text-sm text-mist" onClick={() => setGuideId(null)}>
              Close
            </button>
          </div>
          <div className="overflow-y-auto px-4 py-3">
            {guideId === "index" ? (
              <div className="flex flex-col gap-2">
                {GUIDES.map((guide) => (
                  <button key={guide.id} type="button" className="rounded-2xl border border-line px-3 py-3 text-left" onClick={() => setGuideId(guide.id)}>
                    <span className="block font-medium">{guide.title.replace("Trust guideline · ", "")}</span>
                  </button>
                ))}
              </div>
            ) : (
              <>
                <button type="button" className="text-sm text-teal" onClick={() => setGuideId("index")}>
                  All guidelines
                </button>
                <h2 className="mt-2 font-display text-2xl">{GUIDES.find((guide) => guide.id === guideId)?.title}</h2>
                <ol className="mt-3 list-decimal space-y-2 pl-4 text-sm leading-6">
                  {GUIDES.find((guide) => guide.id === guideId)?.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </>
            )}
          </div>
        </section>
      )}

      {labsOpen && (
        <section className="absolute top-16 right-3 z-30 flex max-h-[min(32rem,70vh)] w-[min(24rem,calc(100%-1.5rem))] flex-col overflow-hidden rounded-3xl border border-white/40 bg-foam/95 text-ink shadow-lg">
          <div className="border-b border-line px-4 py-3">
            <p className="text-xs tracking-[0.16em] text-teal uppercase">NBME reference ranges</p>
            <input value={labQuery} onChange={(event) => setLabQuery(event.target.value)} placeholder="Search sodium, Hb, gases…" className="mt-2 min-h-11 w-full rounded-xl border border-line bg-paper px-3" />
          </div>
          <div className="overflow-y-auto px-4 py-3">
            {NBME_LABS.map((group) => {
              const rows = group.rows.filter((row) => `${row.name} ${row.range} ${row.si}`.toLowerCase().includes(labNeedle));
              if (!rows.length) return null;
              return (
                <div key={group.title} className="mb-3">
                  <h3 className="text-xs font-medium tracking-[0.14em] text-mist uppercase">{group.title}</h3>
                  <ul className="mt-1">
                    {rows.map((row) => (
                      <li key={row.name} className="flex items-baseline justify-between gap-3 border-b border-line/70 py-1.5 text-sm">
                        <span>{row.name}</span>
                        <span className="text-right text-mist">
                          {row.range}
                          <span className="block text-xs">{row.si}</span>
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {scenario && phase === "play" && !briefing && !loadingCase && !outside && (
        <div className="absolute top-16 left-3 z-10 flex max-h-[calc(100dvh-11rem)] w-[17rem] flex-col gap-2 overflow-y-auto">
          {scenario.kind === "emergency" && (
            <div className="overflow-hidden rounded-md border border-black/60 bg-black/80 font-mono text-[11px] text-white shadow-lg">
              {sim.obs ? (
                <>
                  <div className="flex items-center justify-between border-b border-white/10 px-2 py-1 text-[10px] tracking-widest text-white/60">
                    <span>BEDSIDE</span>
                    <span className={news >= 7 ? "text-red-400" : "text-emerald-300"}>NEWS {news} · GCS {Math.round(sim.vitals.gcs)}</span>
                  </div>
                  <svg viewBox="0 0 160 28" className="h-7 w-full" aria-hidden="true">
                    <polyline
                      className="ecg-trace"
                      fill="none"
                      stroke={sim.vitals.hr > 110 || sim.vitals.hr < 50 ? "#f87171" : "#4ade80"}
                      strokeWidth="1.4"
                      points="0,16 18,16 24,16 28,6 32,24 36,14 42,16 70,16 76,16 80,8 84,22 88,15 96,16 130,16 136,16 140,7 144,23 148,15 160,16"
                    />
                  </svg>
                  <div className="grid grid-cols-2 gap-x-3 px-2 pb-2 leading-tight">
                    <p className={sim.vitals.hr > 110 ? "text-red-400" : "text-emerald-300"}>
                      <span className="block text-[9px] text-white/50">HR</span>
                      <span className="text-lg">{round0(sim.vitals.hr)}</span>
                    </p>
                    <p className={sim.vitals.spo2 < 94 ? "text-red-400" : "text-sky-300"}>
                      <span className="block text-[9px] text-white/50">SpO2{sim.oxygen ? " O2" : ""}</span>
                      <span className="text-lg">{round0(sim.vitals.spo2)}</span>
                    </p>
                    <p className={sim.vitals.sbp < 100 ? "text-amber-300" : "text-white"}>
                      <span className="block text-[9px] text-white/50">NIBP</span>
                      {round0(sim.vitals.sbp)}/{round0(sim.vitals.dbp)}
                    </p>
                    <p className={sim.vitals.rr >= 24 ? "text-amber-300" : "text-white"}>
                      <span className="block text-[9px] text-white/50">RR · TEMP</span>
                      {round0(sim.vitals.rr)} · {sim.vitals.temp.toFixed(1)}°
                    </p>
                  </div>
                </>
              ) : null}
              <p className="border-t border-red-900/80 bg-red-950/80 px-2 py-1 text-[10px] text-red-200">ALLERGY {scenario.allergy}</p>
            </div>
          )}
          {(sim.ix.length > 0 || sim.pending.some((item) => item.kind === "ix")) && (
            <div className="rounded-md border border-black/60 bg-black/85 p-2 font-mono text-[11px] text-white shadow-lg">
              <p className="px-1 pb-1 text-[10px] tracking-widest text-white/60">RESULTS</p>
              <ul className="space-y-2">
                {sim.pending
                  .filter((item) => item.kind === "ix")
                  .map((item) => {
                    const label = scenario.investigations.find((entry) => entry.id === item.id)?.label ?? item.id;
                    return (
                      <li key={`wait-${item.id}`} className="border-t border-white/10 pt-1 text-white/70">
                        Awaiting {label} · {Math.max(1, Math.ceil(item.left))}s
                      </li>
                    );
                  })}
                {sim.ix.map((id) => {
                  const test = scenario.investigations.find((entry) => entry.id === id);
                  if (!test) return null;
                  return (
                    <li key={id} className="border-t border-white/10 pt-1">
                      <span className="block text-emerald-300">{test.label}</span>
                      <span className="block leading-snug text-white/90">{test.result}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </div>
      )}

      {loadingCase && scenario && (
        <section className="case-load absolute inset-0 z-30 flex items-center justify-center bg-ink/80 px-4">
          <div className="w-[min(28rem,100%)] rounded-3xl bg-foam p-6 text-ink">
            <p className="text-xs tracking-[0.18em] text-teal uppercase">Preparing the station</p>
            <h2 className="mt-2 font-display text-3xl">{scenario.complaint}</h2>
            <p className="mt-2 text-sm text-mist">Notes, allergy band, and the nurse's history. You cannot go in yet.</p>
            <div className="mt-4 h-2 overflow-hidden rounded-full bg-line">
              <div className="h-full bg-teal" style={{ width: `${casePct}%` }} />
            </div>
            <p className="mt-2 text-sm">{casePct < 40 ? "Reading the notes" : casePct < 75 ? "Checking the allergy band" : "The nurse is ready"}</p>
          </div>
        </section>
      )}

      {outside && !loadingCase && scenario && (
        <section className="absolute top-1/2 left-1/2 z-20 w-[min(32rem,calc(100%-2rem))] -translate-x-1/2 -translate-y-1/2 rounded-3xl bg-foam/95 p-5 text-ink">
          <p className="text-xs tracking-[0.16em] text-teal uppercase">Outside the clinic room</p>
          <h2 className="mt-1 font-display text-3xl">{scenario.complaint}</h2>
          <p className="mt-3 max-h-48 overflow-y-auto text-sm leading-6">{outsideLine}</p>
          {canProceed ? (
            <button type="button" className="mt-4 min-h-11 rounded-full bg-teal px-5 text-foam" onClick={proceedIn}>
              Proceed
            </button>
          ) : (
            <p className="thinking mt-4 text-sm text-mist">The nurse is still talking.</p>
          )}
        </section>
      )}

      {sim.oxygen && phase === "play" && !briefing && !loadingCase && !outside && (
        <div className="pointer-events-none absolute top-[18%] left-1/2 z-10 w-56 -translate-x-1/2">
          <svg viewBox="0 0 220 180" className="w-full drop-shadow-lg" aria-hidden="true">
            <path d="M40 70c20-40 120-40 140 0 8 18 6 40-8 54-18 18-40 24-62 24s-44-6-62-24c-14-14-16-36-8-54z" fill="none" stroke="#d7fff6" strokeWidth="8" />
            <path d="M78 118c8 16 56 16 64 0" fill="none" stroke="#9ee7d8" strokeWidth="6" />
            <circle cx="86" cy="96" r="10" fill="#08342f" stroke="#d7fff6" strokeWidth="4" />
            <circle cx="134" cy="96" r="10" fill="#08342f" stroke="#d7fff6" strokeWidth="4" />
            <path d="M110 150c0 18 8 28 8 28" fill="none" stroke="#7dcfbf" strokeWidth="6" />
            <path d="M30 78c-16 8-22 28-18 48" fill="none" stroke="#7dcfbf" strokeWidth="5" />
            <path d="M190 78c16 8 22 28 18 48" fill="none" stroke="#7dcfbf" strokeWidth="5" />
          </svg>
          <p className="rounded-full bg-black/70 px-3 py-1 text-center text-xs text-emerald-200">{mask ?? "Oxygen mask"} on</p>
        </div>
      )}

      {briefing && !outside && !loadingCase && scenario && (
        <section className="absolute top-1/2 left-1/2 z-20 w-[min(28rem,calc(100%-2rem))] -translate-x-1/2 -translate-y-1/2 rounded-3xl bg-foam/95 p-5 text-ink">
          <p className="text-xs tracking-[0.16em] text-teal uppercase">Outside the door</p>
          <h2 className="mt-1 font-display text-3xl">{scenario.complaint}</h2>
          {queue && <p className="mt-1 text-sm text-mist">Station {step + 1} of {queue.length}</p>}
          <p className="mt-3 text-sm leading-6">{doorNote(scenario)}</p>
          <button type="button" className="mt-4 min-h-11 rounded-full bg-teal px-5 text-foam" onClick={enterStation}>
            Walk in
          </button>
        </section>
      )}

      {phase === "play" && !briefing && !loadingCase && !outside && scenario && (
        <div className="absolute inset-x-0 bottom-0 z-20 mx-auto flex w-full max-w-xl flex-col gap-2 px-3 pb-3">
          <div ref={logRef} className="max-h-36 space-y-1 overflow-y-auto rounded-2xl bg-ink/55 px-3 py-2 text-sm backdrop-blur-sm">
            {sim.log.slice(-8).map((line, index) => (
              <p key={`${line.who}-${index}`} className={line.who === "you" ? "text-foam" : "text-foam/80"}>
                <span className="font-medium">{line.who === "you" ? "You" : line.who === "nurse" ? nurseNameFor(scenario.id) : line.who === "patient" ? scenario.patient : line.who === "reg" ? "Registrar" : line.who === "consultant" ? "Consultant" : line.who === "crash" ? "Crash team" : "Note"}. </span>
                {line.text.replace(/^(Nurse|Patient|You):\s*/i, "")}
              </p>
            ))}
          </div>
          {phoneOpen && (
            <div className="flex gap-2">
              {LINES.map((line) => (
                <button key={line.id} type="button" className={`min-h-11 flex-1 rounded-full text-sm ${talkTo === line.id ? "bg-teal text-foam" : "bg-foam/95 text-ink"}`} onClick={() => placeCall(line.id)}>
                  {line.label}
                </button>
              ))}
            </div>
          )}
          <form
            className="flex flex-col gap-2 rounded-3xl bg-foam/95 p-2 text-ink"
            onSubmit={(event) => {
              event.preventDefault();
              say(draft);
            }}
          >
            <div className="flex gap-1 px-1">
              {(["patient", "nurse"] as const).map((who) => (
                <button key={who} type="button" className={`min-h-10 rounded-full px-3 text-sm capitalize ${talkTo === who ? "bg-ink text-foam" : "text-mist"}`} onClick={() => { setTalkTo(who); setPhoneOpen(false); greeted.current = null; }}>
                  {who}
                </button>
              ))}
              <button type="button" className={`ml-auto inline-flex min-h-10 items-center gap-1 rounded-full px-3 text-sm ${phoneOpen || (talkTo !== "patient" && talkTo !== "nurse") ? "bg-ink text-foam" : "text-mist"}`} onClick={() => setPhoneOpen((open) => !open)}>
                <Phone className="size-3.5" aria-hidden="true" />
                Phone
              </button>
            </div>
            <div className="flex gap-2">
              <input value={draft} onChange={(event) => setDraft(event.target.value)} placeholder={`Say it to the ${whoLabel}`} className="min-h-11 min-w-0 flex-1 rounded-full border border-line bg-paper px-4" />
              <button type="submit" className="min-h-11 rounded-full bg-teal px-4 text-foam">
                Say
              </button>
            </div>
          </form>
          <button type="button" className="self-center text-sm text-foam/80 underline-offset-2 hover:underline" onClick={finish}>
            Hand over to the consultant
          </button>
        </div>
      )}

      {phase === "pimp" && scenario && asking && (
        <section className="absolute inset-x-0 bottom-0 z-20 mx-auto w-full max-w-xl px-3 pb-3">
          <div className="rounded-3xl bg-foam/95 p-4 text-ink">
            <p className="text-xs tracking-[0.16em] text-teal uppercase">Consultant · {pimpStep + 1} of {questions.current.length}</p>
            <p className="mt-1 font-display text-2xl leading-snug">{asking.ask}</p>
            <p className="mt-1 text-sm text-mist">He waits. Answer this one before he asks the next.</p>
            {pimpNotes.length > 0 && <p className="mt-2 text-sm text-mist">{pimpNotes[pimpNotes.length - 1]}</p>}
            <form
              className="mt-3 flex gap-2"
              onSubmit={(event) => {
                event.preventDefault();
                say(draft);
              }}
            >
              <input value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="Answer in your own words" className="min-h-11 min-w-0 flex-1 rounded-full border border-line bg-paper px-4" />
              <button type="submit" className="min-h-11 rounded-full bg-ink px-4 text-foam">
                Answer
              </button>
            </form>
          </div>
        </section>
      )}

      {phase === "grade" && grade && scenario && (
        <section className="absolute inset-x-0 bottom-0 z-20 mx-auto max-h-[78vh] w-full max-w-xl overflow-y-auto px-3 pb-3">
          <div className="debrief rounded-3xl bg-foam/95 p-5 text-ink">
            <p className="stars" aria-label="star rating">{"★".repeat(grade.critical.length ? 0 : grade.total >= 80 ? 3 : grade.total >= 65 ? 2 : grade.total >= 50 ? 1 : 0).padEnd(3, "☆")}</p>
            <p className="text-xs tracking-[0.16em] text-teal uppercase">After the brief{queue ? ` · ${step + 1}/${queue.length}` : ""}</p>
            <h2 className="font-display text-4xl">
              {grade.letter} · {grade.total}
            </h2>
            <p className="mt-1 text-sm text-mist">{scenario.title}{ukmlaFor(scenario.id) ? ` · ${ukmlaFor(scenario.id)}` : ""}</p>
            <ul className="mt-3 space-y-2">
              {grade.domains.map((domain) => (
                <li key={domain.label} className="text-sm">
                  <div className="flex justify-between">
                    <span>{domain.label}</span>
                    <span>
                      {domain.score}/{domain.max}
                    </span>
                  </div>
                  <div className="mt-1 h-1 overflow-hidden rounded-full bg-line">
                    <div className="h-full bg-teal" style={{ width: `${domain.max ? (domain.score / domain.max) * 100 : 0}%` }} />
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-4 grid gap-3 text-sm md:grid-cols-2">
              <div>
                <h3 className="font-medium">What worked</h3>
                <ul className="mt-1 list-disc pl-4">{grade.didWell.map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
              <div>
                <h3 className="font-medium">Missed</h3>
                <ul className="mt-1 list-disc pl-4">{grade.missed.map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
            </div>
            {grade.critical.length > 0 && (
              <ul className="mt-3 list-disc pl-4 text-sm text-alert">
                {grade.critical.map((item) => <li key={item}>{item}</li>)}
              </ul>
            )}
            <p className="mt-3 text-sm">{grade.model}</p>
            <p className="mt-1 text-sm text-mist">Revise: {grade.revise.join(" · ")}</p>
            <div className="mt-4 flex flex-col gap-2 sm:flex-row">
              {queue && step < queue.length - 1 && (
                <button
                  type="button"
                  className="min-h-11 flex-1 rounded-full bg-teal px-4 text-foam"
                  onClick={() => {
                    const next = step + 1;
                    setStep(next);
                    boot(queue[next], true);
                  }}
                >
                  Next patient
                </button>
              )}
              <button type="button" className="min-h-11 flex-1 rounded-full border border-line px-4" onClick={() => boot(scenario.id, Boolean(queue))}>
                Run it again
              </button>
            </div>
          </div>
        </section>
      )}
      </>
      )}
    </main>
  );
}
