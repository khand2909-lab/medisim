import { previewPathPrefix } from "@/lib/preview-path-prefix";

export type VoiceRole = "patient-f" | "patient-m" | "nurse" | "reg" | "consultant" | "crash";

let listener: (text: string) => void = () => {};
let status: (message: string | null) => void = () => {};
let wantMic = false;
let generation = 0;
let paused = false;
let lastSpoken = "";
let told = false;

let stream: MediaStream | null = null;
let audio: AudioContext | null = null;
let processor: ScriptProcessorNode | null = null;
let timer = 0;
let speaking = false;
let silenceMs = 0;
let voicedAt = 0;
let noise = 0.012;
let calibrated = 0;
let preroll: Float32Array[] = [];
let utterance: Float32Array[] = [];
let sampleRate = 48000;
let uploading = false;
let queued: Blob | null = null;

const MAX_MS = 22000;

export function setMicListener(fn: (text: string) => void) {
  listener = fn;
}

export function setMicStatus(fn: (message: string | null) => void) {
  status = fn;
}

export function micWanted() {
  return wantMic;
}

function sttUrl() {
  const prefix = previewPathPrefix(window.location.hostname, window.location.pathname) ?? "";
  return `${prefix}/api/stt`;
}

function rmsOf(buffer: Uint8Array) {
  let sum = 0;
  for (let i = 0; i < buffer.length; i += 1) {
    const v = (buffer[i] - 128) / 128;
    sum += v * v;
  }
  return Math.sqrt(sum / buffer.length);
}

function concat(parts: Float32Array[]) {
  const length = parts.reduce((sum, part) => sum + part.length, 0);
  const out = new Float32Array(length);
  let offset = 0;
  for (const part of parts) {
    out.set(part, offset);
    offset += part.length;
  }
  return out;
}

function downsample(input: Float32Array, from: number, to: number) {
  if (from <= to) return input;
  const ratio = from / to;
  const length = Math.floor(input.length / ratio);
  const out = new Float32Array(length);
  for (let i = 0; i < length; i += 1) out[i] = input[Math.floor(i * ratio)];
  return out;
}

function encodeWav(samples: Float32Array, rate: number) {
  const buffer = new ArrayBuffer(44 + samples.length * 2);
  const view = new DataView(buffer);
  const write = (offset: number, text: string) => {
    for (let i = 0; i < text.length; i += 1) view.setUint8(offset + i, text.charCodeAt(i));
  };
  write(0, "RIFF");
  view.setUint32(4, 36 + samples.length * 2, true);
  write(8, "WAVE");
  write(12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, rate, true);
  view.setUint32(28, rate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  write(36, "data");
  view.setUint32(40, samples.length * 2, true);
  let offset = 44;
  for (let i = 0; i < samples.length; i += 1) {
    const sample = Math.max(-1, Math.min(1, samples[i]));
    view.setInt16(offset, sample < 0 ? sample * 0x8000 : sample * 0x7fff, true);
    offset += 2;
  }
  return new Blob([buffer], { type: "audio/wav" });
}

function junk(text: string) {
  return /^(thanks for watching|subtitles by.*|please subscribe)[.! ]*$/i.test(text);
}

async function upload(blob: Blob) {
  if (uploading) {
    queued = blob;
    return;
  }
  uploading = true;
  try {
    const body = new FormData();
    body.append("file", blob, "speech.wav");
    const res = await fetch(sttUrl(), { method: "POST", body });
    const data = (await res.json().catch(() => ({}))) as { text?: string; error?: string };
    if (!res.ok) {
      if (!told) {
        told = true;
        status(data.error || "Couldn't transcribe that. You can type instead.");
      }
      return;
    }
    const text = (data.text ?? "").trim();
    if (!text || junk(text)) return;
    if (lastSpoken && lastSpoken.toLowerCase().includes(text.toLowerCase())) return;
    status(null);
    listener(text);
  } catch {
    if (!told) {
      told = true;
      status("Couldn't send that clip. You can type instead.");
    }
  } finally {
    uploading = false;
    const next = queued;
    queued = null;
    if (next && wantMic) void upload(next);
  }
}

function finishUtterance(keep: boolean) {
  speaking = false;
  silenceMs = 0;
  const parts = utterance;
  utterance = [];
  preroll = [];
  if (!keep || parts.length === 0) return;
  const raw = concat(parts);
  const audioSamples = downsample(raw, sampleRate, 16000);
  if (audioSamples.length < 16000 * 0.35) return;
  void upload(encodeWav(audioSamples, 16000));
}

function tick() {
  if (!wantMic || !audio) return;
  if (paused) {
    if (speaking) finishUtterance(false);
    return;
  }
  const analyser = audioAnalyser;
  if (!analyser) return;
  const buf = new Uint8Array(analyser.fftSize);
  analyser.getByteTimeDomainData(buf);
  const level = rmsOf(buf);
  if (!speaking && calibrated < 10 && level < 0.06) {
    noise = noise * 0.75 + level * 0.25;
    calibrated += 1;
  }
  const startAt = Math.max(0.012, Math.min(0.04, noise * 2.8));
  if (!speaking) {
    if (level >= startAt) {
      speaking = true;
      silenceMs = 0;
      voicedAt = performance.now();
      utterance = preroll;
      preroll = [];
    }
    return;
  }
  if (level >= startAt * 0.65) silenceMs = 0;
  else silenceMs += 100;
  const elapsed = performance.now() - voicedAt;
  if (silenceMs >= 700 || elapsed >= MAX_MS) finishUtterance(elapsed >= 500);
}

let audioAnalyser: AnalyserNode | null = null;

function tearDownAudio() {
  window.clearInterval(timer);
  timer = 0;
  speaking = false;
  utterance = [];
  preroll = [];
  try {
    processor?.disconnect();
  } catch {
    /* already disconnected */
  }
  processor = null;
  audioAnalyser = null;
  stream?.getTracks().forEach((track) => track.stop());
  stream = null;
  void audio?.close().catch(() => {});
  audio = null;
}

export function disableMic() {
  generation += 1;
  wantMic = false;
  paused = false;
  told = false;
  queued = null;
  tearDownAudio();
}

export async function enableMic(): Promise<string | null> {
  disableMic();
  wantMic = true;
  told = false;
  const gen = generation;
  if (!navigator.mediaDevices?.getUserMedia) {
    wantMic = false;
    return "This browser can't open the microphone. Type instead.";
  }
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) {
    wantMic = false;
    return "This browser can't open the microphone. Type instead.";
  }
  audio = new Ctx();
  sampleRate = audio.sampleRate || 48000;
  void audio.resume();
  try {
    stream = await navigator.mediaDevices.getUserMedia({
      audio: { echoCancellation: true, noiseSuppression: true, channelCount: 1 },
    });
  } catch (error) {
    tearDownAudio();
    wantMic = false;
    const name = error instanceof DOMException ? error.name : "";
    if (name === "NotAllowedError" || name === "SecurityError") {
      return "Microphone blocked. Allow the microphone when the browser asks, or type instead.";
    }
    return "Couldn't open the microphone. Type instead.";
  }
  if (!wantMic || gen !== generation || !audio) {
    tearDownAudio();
    return null;
  }
  try {
    await audio.resume();
    if (audio.state === "suspended") {
      tearDownAudio();
      wantMic = false;
      return "The microphone didn't start. Tap Mic on again.";
    }
    const source = audio.createMediaStreamSource(stream);
    audioAnalyser = audio.createAnalyser();
    audioAnalyser.fftSize = 2048;
    source.connect(audioAnalyser);
    processor = audio.createScriptProcessor(4096, 1, 1);
    processor.onaudioprocess = (event) => {
      const copy = new Float32Array(event.inputBuffer.getChannelData(0));
      if (speaking && !paused) utterance.push(copy);
      else {
        preroll.push(copy);
        if (preroll.length > 6) preroll.shift();
      }
    };
    const mute = audio.createGain();
    mute.gain.value = 0;
    source.connect(processor);
    processor.connect(mute);
    mute.connect(audio.destination);
  } catch {
    tearDownAudio();
    wantMic = false;
    return "Couldn't open the microphone. Type instead.";
  }
  noise = 0.012;
  calibrated = 0;
  timer = window.setInterval(tick, 100);
  return null;
}

function pickVoice(role: VoiceRole) {
  const voices = window.speechSynthesis.getVoices();
  const english = voices.filter((voice) => voice.lang.toLowerCase().startsWith("en"));
  const british = english.filter((voice) => /en[-_]gb/i.test(voice.lang));
  const natural = british.filter((voice) => /natural|neural|online|premium|enhanced|google/i.test(voice.name));
  const fits = (list: SpeechSynthesisVoice[]) => list.some((v) => (role === "patient-f" || role === "nurse" ? /female|sonia|libby|serena|kate|martha/i : /\bmale|ryan|thomas|daniel|arthur|george/i).test(v.name));
  const pool = fits(natural) ? natural : fits(british) ? british : english.length ? english : voices;
  const female = role === "patient-f" || role === "nurse";
  return (
    pool.find((voice) =>
      (female ? /female|fiona|sonia|libby|serena|kate|martha/i : /\bmale|daniel|ryan|arthur|thomas|george/i).test(
        voice.name,
      ),
    ) ?? pool[female ? 0 : Math.min(1, pool.length - 1)]
  );
}

const PITCH: Record<VoiceRole, number> = {
  "patient-f": 1.12,
  "patient-m": 0.86,
  nurse: 1.05,
  reg: 0.84,
  consultant: 0.78,
  crash: 0.9,
};

export function userTalking() {
  return speaking && !paused;
}

export function untilQuiet() {
  return new Promise<void>((resolve) => {
    const start = performance.now();
    const step = () => {
      if (!userTalking() || performance.now() - start > 20000) resolve();
      else window.setTimeout(step, 180);
    };
    step();
  });
}

let fxKind = "";
let fxStop: (() => void) | null = null;

export function bedsideNoise(kind: "off" | "agony" | "seize" | "alarm") {
  if (typeof window === "undefined") return;
  if (kind === fxKind) return;
  fxStop?.();
  fxStop = null;
  fxKind = kind;
  if (kind === "off") return;
  const ctx = new AudioContext();
  const master = ctx.createGain();
  master.gain.value = kind === "alarm" ? 0.08 : 0.12;
  master.connect(ctx.destination);
  const timers: number[] = [];
  if (kind === "alarm") {
    const beep = () => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.frequency.value = 880;
      osc.type = "square";
      gain.gain.setValueAtTime(0.0001, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.4, ctx.currentTime + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.18);
      osc.connect(gain).connect(master);
      osc.start();
      osc.stop(ctx.currentTime + 0.2);
    };
    beep();
    timers.push(window.setInterval(beep, 700));
  } else if (kind === "seize") {
    const thump = () => {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.frequency.setValueAtTime(90, now);
      osc.frequency.exponentialRampToValueAtTime(40, now + 0.12);
      osc.type = "sine";
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.7, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);
      osc.connect(gain).connect(master);
      osc.start(now);
      osc.stop(now + 0.16);
    };
    thump();
    timers.push(window.setInterval(thump, 180));
  } else {
    const cry = () => {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const over = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sawtooth";
      over.type = "triangle";
      osc.frequency.setValueAtTime(280 + Math.random() * 80, now);
      osc.frequency.exponentialRampToValueAtTime(140, now + 0.55);
      over.frequency.setValueAtTime(560, now);
      over.frequency.exponentialRampToValueAtTime(220, now + 0.55);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.28, now + 0.06);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.62);
      osc.connect(gain);
      over.connect(gain);
      gain.connect(master);
      osc.start(now);
      over.start(now);
      osc.stop(now + 0.64);
      over.stop(now + 0.64);
    };
    cry();
    timers.push(window.setInterval(cry, 1100));
  }
  fxStop = () => {
    timers.forEach((id) => window.clearInterval(id));
    void ctx.close();
  };
}


let earToken = 0;

export function recentSpeech() {
  return lastSpoken;
}

export function speakAs(text: string, role: VoiceRole, append = false) {
  if (typeof window === "undefined" || !window.speechSynthesis) return;
  const clipped = text.length > 420 ? `${text.slice(0, 410).trim()}…` : text;
  lastSpoken = append ? `${lastSpoken} ${clipped}` : clipped;
  const token = ++earToken;
  paused = true;
  if (!append) window.speechSynthesis.cancel();
  const utteranceVoice = new SpeechSynthesisUtterance(clipped);
  utteranceVoice.lang = "en-GB";
  utteranceVoice.rate = 0.98;
  utteranceVoice.pitch = 1 + (PITCH[role] - 1) * 0.3;
  const voice = pickVoice(role);
  if (voice) utteranceVoice.voice = voice;
  const ms = Math.min(16000, 900 + lastSpoken.length * 68);
  window.setTimeout(() => {
    if (token === earToken) paused = false;
  }, ms);
  utteranceVoice.onend = () => {};
  utteranceVoice.onerror = () => {
    if (token === earToken) paused = false;
  };
  window.speechSynthesis.resume();
  window.speechSynthesis.speak(utteranceVoice);
}

let ringToken = 0;

function ringBurst(ctx: AudioContext, when: number) {
  for (const freq of [400, 450]) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.0001, when);
    gain.gain.exponentialRampToValueAtTime(0.06, when + 0.02);
    gain.gain.setValueAtTime(0.06, when + 0.36);
    gain.gain.exponentialRampToValueAtTime(0.0001, when + 0.4);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(when);
    osc.stop(when + 0.42);
  }
}

export function playRing() {
  const token = ++ringToken;
  paused = true;
  const ctx = new AudioContext();
  const start = ctx.currentTime + 0.05;
  ringBurst(ctx, start);
  ringBurst(ctx, start + 0.55);
  return new Promise<void>((resolve) => {
    window.setTimeout(() => {
      ctx.close().catch(() => {});
      if (token === ringToken) paused = false;
      resolve();
    }, 650);
  });
}

export function ringThenSpeak(text: string, role: VoiceRole) {
  void playRing().then(() => speakAs(text, role));
}

if (typeof window !== "undefined") {
  window.speechSynthesis?.addEventListener("voiceschanged", () => {
    window.speechSynthesis.getVoices();
  });
}
