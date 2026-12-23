export type Attempt = { id: string; total: number; at: number; domains: [string, number][] };

const KEY = "medsim.history.v1";

export function loadHistory(): Attempt[] {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || "[]");
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

export function saveAttempt(id: string, total: number, domains: { label: string; score: number; max: number }[]) {
  const next = [...loadHistory(), { id, total, at: Date.now(), domains: domains.map((d): [string, number] => [d.label, d.max ? d.score / d.max : 0]) }].slice(-300);
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* storage may be blocked */
  }
  return next;
}

export function bestFor(history: Attempt[], id: string) {
  const scores = history.filter((a) => a.id === id).map((a) => a.total);
  return scores.length ? Math.max(...scores) : null;
}

/** Unseen cases first (random), then the one with the lowest best mark. */
export function nextCase<T extends string>(history: Attempt[], ids: T[]): T {
  const unseen = ids.filter((id) => bestFor(history, id) === null);
  if (unseen.length) return unseen[Math.floor(Math.random() * unseen.length)];
  const last = history[history.length - 1]?.id;
  return ids.filter((id) => id !== last).sort((a, b) => bestFor(history, a)! - bestFor(history, b)!)[0] ?? ids[0];
}

/** Lowest-scoring domain over the last 20 attempts, once seen at least twice. */
export function weakest(history: Attempt[]) {
  const sums = new Map<string, number[]>();
  for (const a of history.slice(-20)) for (const [label, part] of a.domains) sums.set(label, [...(sums.get(label) ?? []), part]);
  const ranked = [...sums]
    .filter(([, parts]) => parts.length > 1)
    .map(([label, parts]) => ({ label, percent: Math.round((100 * parts.reduce((s, p) => s + p, 0)) / parts.length) }))
    .sort((a, b) => a.percent - b.percent);
  return ranked[0] ?? null;
}
