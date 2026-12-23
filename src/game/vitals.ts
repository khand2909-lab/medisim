export type Vitals = {
  hr: number;
  sbp: number;
  dbp: number;
  rr: number;
  spo2: number;
  temp: number;
  gcs: number;
  glucose: number;
};

export function clamp(n: number, a: number, b: number) {
  return Math.max(a, Math.min(b, n));
}

export function clampVitals(v: Vitals): Vitals {
  return {
    hr: clamp(v.hr, 30, 210),
    sbp: clamp(v.sbp, 40, 260),
    dbp: clamp(v.dbp, 20, 150),
    rr: clamp(v.rr, 4, 48),
    spo2: clamp(v.spo2, 50, 100),
    temp: clamp(v.temp, 34, 41.5),
    gcs: clamp(v.gcs, 3, 15),
    glucose: clamp(v.glucose, 0.8, 45),
  };
}

export function applyDelta(v: Vitals, d?: Partial<Vitals>): Vitals {
  if (!d) return v;
  const next = { ...v };
  (Object.keys(d) as (keyof Vitals)[]).forEach((key) => {
    const value = d[key];
    if (typeof value === "number") next[key] = v[key] + value;
  });
  return clampVitals(next);
}

export function applyDrift(v: Vitals, drift: Partial<Vitals>, dt: number, stable: boolean): Vitals {
  if (stable) {
    return clampVitals({
      ...v,
      hr: v.hr + (92 - v.hr) * 0.08 * dt,
      sbp: v.sbp + (118 - v.sbp) * 0.06 * dt,
      dbp: v.dbp + (72 - v.dbp) * 0.06 * dt,
      rr: v.rr + (16 - v.rr) * 0.08 * dt,
      spo2: v.spo2 + (97 - v.spo2) * 0.12 * dt,
      temp: v.temp + (37 - v.temp) * 0.04 * dt,
    });
  }
  const next = { ...v };
  (Object.keys(drift) as (keyof Vitals)[]).forEach((key) => {
    const value = drift[key];
    if (typeof value === "number") next[key] = v[key] + value * dt;
  });
  return clampVitals(next);
}

/** NEWS2 estimate. Consciousness uses GCS below 15 as "new confusion". */
export function news2(v: Vitals, onOxygen: boolean): number {
  let score = 0;
  if (v.rr <= 8) score += 3;
  else if (v.rr <= 11) score += 1;
  else if (v.rr <= 20) score += 0;
  else if (v.rr <= 24) score += 2;
  else score += 3;

  if (v.spo2 <= 91) score += 3;
  else if (v.spo2 <= 93) score += 2;
  else if (v.spo2 <= 95) score += 1;
  if (onOxygen) score += 2;

  if (v.sbp <= 90) score += 3;
  else if (v.sbp <= 100) score += 2;
  else if (v.sbp <= 110) score += 1;
  else if (v.sbp >= 220) score += 3;

  if (v.hr <= 40) score += 3;
  else if (v.hr <= 50) score += 1;
  else if (v.hr <= 90) score += 0;
  else if (v.hr <= 110) score += 1;
  else if (v.hr <= 130) score += 2;
  else score += 3;

  if (v.temp <= 35) score += 3;
  else if (v.temp <= 36) score += 1;
  else if (v.temp <= 38) score += 0;
  else if (v.temp <= 39) score += 1;
  else score += 2;

  if (v.gcs < 15) score += 3;
  return score;
}
