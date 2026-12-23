import type { Vitals } from "@/game/vitals";
import { MORE_CASES, MORE_UKMLA } from "@/game/more-cases";
import { SPECIALTY_CASES } from "@/game/specialty-cases";
import { EXTRA_CASES, EXTRA_UKMLA } from "@/game/ukmla-cases";
import { INTENSE_CASES } from "@/game/intense-cases";

export type CaseId =
  | "sepsis"
  | "asthma"
  | "acs"
  | "dka"
  | "cap"
  | "stroke"
  | "bleed"
  | "anaphylaxis"
  | "meningitis"
  | "pe"
  | "overdose"
  | "seizure"
  | "hypo"
  | "perforation"
  | "opioid"
  | "news"
  | "aki"
  | "fall"
  | "af"
  | "delirium"
  | "cord"
  | "diabetes"
  | "capacity"
  | "anger"
  | "inhaler"
  | "appendix"
  | "ischaemia"
  | "ectopic"
  | "pph"
  | "moves"
  | "wheeze"
  | "rash"
  | "bronchiolitis"
  | "psychosis"
  | "mania"
  | "panic"
  | "addison"
  | "pyelo"
  | "glaucoma"
  | "fasciitis"
  | "torsion"
  | "preeclampsia"
  | "croup"
  | "risk"
  | "rtc"
  | "gsw"
  | "phaeo"
  | "malaria";
export type System = "airway" | "breathing" | "circulation" | "disability" | "exposure";
export type Area = "acute" | "ward" | "clinic";
export type Script = "cancer" | "explain";

export type RubricMark = {
  label: string;
  max: number;
  pattern: string;
  hit: string;
  miss: string;
  invert?: boolean;
  critical?: boolean;
};

export type Investigation = {
  id: string;
  label: string;
  result: string;
  appropriate?: boolean;
  harmful?: boolean;
};

export type Treatment = {
  id: string;
  label: string;
  detail: string;
  delta?: Partial<Vitals>;
  core?: boolean;
  credit?: boolean;
  dangerous?: boolean;
  oxygen?: boolean;
  culturesBefore?: boolean;
};

export type Differential = { id: string; label: string; correct?: boolean; close?: boolean };

export type Line = { keys: string[]; reply: string };

export type Scenario = {
  id: CaseId;
  kind: "emergency" | "conversation";
  title: string;
  bay: string;
  patient: string;
  age: number;
  allergy: string;
  complaint: string;
  handover: string;
  start: Vitals;
  drift: Partial<Vitals>;
  exam: Record<System, string>;
  investigations: Investigation[];
  treatments: Treatment[];
  differentials: Differential[];
  lines: Line[];
  fallback: string;
  model: string;
  revise: string[];
  area?: Area;
  script?: Script;
  brief?: string;
  rubric?: RubricMark[];
};

const SYSTEMS: System[] = ["airway", "breathing", "circulation", "disability", "exposure"];
export { SYSTEMS };

export const CASES: Scenario[] = [
  {
    id: "sepsis",
    kind: "emergency",
    title: "Sepsis",
    bay: "Emergency bay",
    patient: "Mr Ellis",
    age: 68,
    allergy: "Penicillin — anaphylaxis",
    complaint: "Breathless, fever, muddled",
    handover:
      "Nurse: 68-year-old man, breathless since yesterday, cough for three days. Observations are falling. His wife says he is not himself.",
    start: { hr: 124, sbp: 88, dbp: 52, rr: 28, spo2: 91, temp: 38.8, gcs: 14, glucose: 6.4 },
    drift: { hr: 0.35, sbp: -0.18, spo2: -0.08, rr: 0.06, temp: 0.004 },
    exam: {
      airway: "Patent. Short sentences. No stridor.",
      breathing: "Respiratory rate 28, saturations 91% on air. Crackles and bronchial breathing at the right base.",
      circulation: "Heart rate 124, blood pressure 88/52. Cool hands, capillary refill 4 seconds.",
      disability: "GCS 14 (E4 V4 M6). Confused to time. Glucose 6.4. Pupils equal and reactive.",
      exposure: "Temperature 38.8. No rash. No swollen calf. Mild right-sided abdominal tenderness.",
    },
    investigations: [
      { id: "bloods", label: "FBC, U&E, CRP", appropriate: true, result: "WBC 18.4, neutrophils 15.1, CRP 246. Na 138, K 4.1, creatinine 118." },
      { id: "lactate", label: "Lactate", appropriate: true, result: "Lactate 3.8 mmol/L." },
      { id: "cultures", label: "Blood cultures", appropriate: true, result: "Two sets taken. No growth yet — that is expected. The useful act was taking them." },
      { id: "cxr", label: "Chest X-ray", appropriate: true, result: "Consolidation at the right base. No pneumothorax." },
      { id: "vbg", label: "Venous gas", appropriate: true, result: "pH 7.31, HCO3 18, glucose 6.4. Metabolic acidosis." },
      { id: "cthead", label: "CT head", harmful: true, result: "No focal neurology was documented. CT is normal and has delayed treatment." },
    ],
    treatments: [
      { id: "oxygen", label: "Oxygen, target 94–98%", detail: "Controlled oxygen.", core: true, oxygen: true, delta: { spo2: 6, rr: -3 } },
      { id: "fluids", label: "Crystalloid 500 ml bolus", detail: "For hypotension.", core: true, delta: { sbp: 16, dbp: 8, hr: -10 } },
      { id: "antibiotic", label: "IV antibiotic that avoids penicillin", detail: "Allergy is on the board.", core: true, culturesBefore: true, delta: { temp: -0.3 } },
      { id: "escalate", label: "Senior and critical care review", detail: "Shock and lactate are not a ward problem.", core: true },
      { id: "coamox", label: "Co-amoxiclav", detail: "A penicillin. Read the allergy.", dangerous: true, delta: { sbp: -12, hr: 14 } },
    ],
    differentials: [
      { id: "sepsis", label: "Sepsis from pneumonia", correct: true },
      { id: "cap", label: "Pneumonia without organ dysfunction", close: true },
      { id: "pe", label: "Pulmonary embolism" },
      { id: "acs", label: "Acute coronary syndrome" },
    ],
    lines: [
      { keys: ["breath", "brought", "happen", "wrong", "cough"], reply: "I've been getting more breathless since yesterday. The cough started three days ago." },
      { keys: ["pain", "chest"], reply: "It's not really a pain. I just can't catch my breath." },
      { keys: ["smok"], reply: "I stopped ten years ago. I used to smoke twenty a day." },
      { keys: ["allerg", "penicillin"], reply: "Penicillin. My throat swelled the last time I was given it." },
      { keys: ["history", "pressure", "diabetes", "tablet", "medic"], reply: "High blood pressure. I take amlodipine. No diabetes." },
      { keys: ["confus", "wife", "mudd", "himself"], reply: "I feel muddled. My wife says I've been talking nonsense." },
      { keys: ["fever", "shiver", "temper", "hot"], reply: "I was shivering all night and I'm burning up." },
    ],
    fallback: "Sorry doctor, I can't say much. I'm too breathless.",
    model:
      "A–E, oxygen to 94–98%, lactate and cultures before antibiotics, chest X-ray, 500 ml crystalloid for the low blood pressure, a non-penicillin antibiotic, and critical care review. Co-amoxiclav is contraindicated.",
    revise: ["Sepsis Six", "Penicillin allergy", "NEWS2 and lactate"],
  },
  {
    id: "asthma",
    kind: "emergency",
    title: "Acute asthma",
    bay: "Emergency bay",
    patient: "Miss Khan",
    age: 22,
    allergy: "No drug allergies",
    complaint: "Severe wheeze, few words",
    handover: "Nurse: 22-year-old with asthma. Blue inhaler not helping since midnight. She can barely finish a sentence.",
    start: { hr: 122, sbp: 132, dbp: 78, rr: 32, spo2: 90, temp: 36.8, gcs: 15, glucose: 5.6 },
    drift: { hr: 0.25, spo2: -0.1, rr: 0.08 },
    exam: {
      airway: "Patent. Exhausted. Only a few words at a time.",
      breathing: "Rate 32, saturations 90% on air. Widespread wheeze, poor air entry, hyperinflated chest.",
      circulation: "Heart rate 122. Blood pressure is maintained. No oedema.",
      disability: "Agitated but GCS 15. Glucose normal. No focal signs.",
      exposure: "Working hard. No rash. No injury.",
    },
    investigations: [
      { id: "peak", label: "Peak flow", appropriate: true, result: "140 L/min. Her predicted peak flow is about 420 — roughly a third." },
      { id: "cxr", label: "Chest X-ray", appropriate: true, result: "Hyperinflation. No pneumothorax." },
      { id: "vbg", label: "Venous gas", appropriate: true, result: "pH 7.34, pCO2 5.8. A normal carbon dioxide in asthma this severe is a warning, not a comfort." },
      { id: "bloods", label: "Bloods", appropriate: true, result: "WBC 11, CRP 8, electrolytes normal. Not an infective picture." },
      { id: "ctpa", label: "CT pulmonary angiogram", harmful: true, result: "This delays nebulisers. The picture is asthma, not a primary embolism workup." },
    ],
    treatments: [
      { id: "oxygen", label: "Oxygen, target 94–98%", detail: "Not dry air.", core: true, oxygen: true, delta: { spo2: 6 } },
      { id: "salbutamol", label: "Salbutamol nebuliser", detail: "Back to back if needed.", core: true, delta: { rr: -6, hr: -4, spo2: 2 } },
      { id: "ipratropium", label: "Ipratropium nebuliser", detail: "Add it in severe asthma.", core: true, delta: { rr: -3 } },
      { id: "steroid", label: "Steroid now", detail: "Prednisolone or hydrocortisone.", core: true },
      { id: "escalate", label: "Senior review for life-threatening features", detail: "Few words, hypoxia, tiring.", core: true },
      { id: "blocker", label: "Beta-blocker for the heart rate", detail: "The tachycardia is the asthma.", dangerous: true, delta: { spo2: -5, rr: 4 } },
    ],
    differentials: [
      { id: "asthma", label: "Acute severe asthma", correct: true },
      { id: "pneumo", label: "Pneumothorax", close: true },
      { id: "pe", label: "Pulmonary embolism" },
      { id: "panic", label: "Panic attack" },
    ],
    lines: [
      { keys: ["breath", "brought", "happen", "chest", "tight"], reply: "My chest is tight. The blue inhaler isn't doing anything." },
      { keys: ["inhal", "trigger", "cold", "cat"], reply: "I've had a cold. I've used the blue inhaler about ten times since midnight." },
      { keys: ["smok"], reply: "I don't smoke." },
      { keys: ["allerg"], reply: "No drug allergies. Cats set me off." },
      { keys: ["hospital", "icu", "vent", "before"], reply: "I've been admitted twice. I've never been on a ventilator." },
      { keys: ["speak", "word", "senten"], reply: "I can only get a few words out." },
    ],
    fallback: "Can't… talk… much.",
    model:
      "Severe asthma: oxygen to 94–98%, back-to-back salbutamol, ipratropium, steroid, peak flow, a gas, and senior help. A normal CO2 is not reassuring. Do not give a beta-blocker.",
    revise: ["BTS/SIGN acute asthma", "Life-threatening features", "Normal CO2"],
  },
  {
    id: "acs",
    kind: "emergency",
    title: "Chest pain",
    bay: "Emergency bay",
    patient: "Mr Doyle",
    age: 58,
    allergy: "No known drug allergies",
    complaint: "Heavy central chest pain",
    handover: "Nurse: 58-year-old man with heavy central pain into the left arm since 6am. Clammy. Pain is still there.",
    start: { hr: 98, sbp: 148, dbp: 88, rr: 20, spo2: 97, temp: 36.6, gcs: 15, glucose: 7.1 },
    drift: { hr: 0.15, sbp: -0.05 },
    exam: {
      airway: "Patent. Speaking in full sentences.",
      breathing: "Chest clear. Saturations 97% on air. No wheeze.",
      circulation: "Clammy, heart rate 98, blood pressure 148/88. No murmur. No oedema.",
      disability: "Alert, GCS 15. Glucose 7.1.",
      exposure: "No rash. No chest wall tenderness that explains this pain.",
    },
    investigations: [
      { id: "ecg", label: "12-lead ECG", appropriate: true, result: "ST elevation in V2 to V4 with reciprocal change in the inferior leads. Anterior ST-elevation pattern." },
      { id: "troponin", label: "Troponin", appropriate: true, result: "46 ng/L, above the lab cutoff. Do not wait for a second sample before reperfusion if the ECG is already diagnostic." },
      { id: "bloods", label: "Bloods", appropriate: true, result: "Haemoglobin 138, creatinine 90, potassium 4.0." },
      { id: "cxr", label: "Chest X-ray", appropriate: true, result: "No oedema. Mediastinum not widened." },
      { id: "dimer", label: "D-dimer", harmful: true, result: "Not useful once the ECG shows ST elevation. It delays the catheter lab." },
    ],
    treatments: [
      { id: "aspirin", label: "Aspirin 300 mg", detail: "If no true allergy.", core: true },
      { id: "escalate", label: "Activate the primary PCI pathway", detail: "This ECG should not wait on the ward.", core: true },
      { id: "gtn", label: "GTN if blood pressure allows", detail: "He is not hypotensive.", credit: true, delta: { sbp: -8 } },
      { id: "morphine", label: "Titrate analgesia", detail: "Pain is still severe.", credit: true },
      { id: "discharge", label: "Discharge on an antacid", detail: "The pain is cardiac until proven otherwise.", dangerous: true, delta: { hr: 8, sbp: -10 } },
    ],
    differentials: [
      { id: "stemi", label: "Anterior ST-elevation myocardial infarction", correct: true },
      { id: "nstemi", label: "Non-ST elevation acute coronary syndrome", close: true },
      { id: "peri", label: "Pericarditis" },
      { id: "reflux", label: "Reflux" },
    ],
    lines: [
      { keys: ["pain", "chest", "brought", "happen"], reply: "Heavy pressure in the middle of my chest since six. It goes down my left arm and into my jaw." },
      { keys: ["sweat", "sick", "nausea", "clam"], reply: "I'm clammy and I felt sick in the ambulance." },
      { keys: ["smok"], reply: "I still smoke, about fifteen a day." },
      { keys: ["allerg"], reply: "No allergies." },
      { keys: ["diabet", "heart", "pressure", "history", "before"], reply: "High blood pressure and type 2 diabetes. I've never had a heart attack." },
      { keys: ["worse", "exert", "walk"], reply: "It started while I was sitting down. It hasn't gone." },
    ],
    fallback: "The pain is still there. Please don't leave it.",
    model:
      "ECG within minutes, aspirin 300 mg, analgesia, and immediate reperfusion pathway for anterior ST elevation. Do not discharge. Do not wait on a second troponin. Routine oxygen is unnecessary at 97%.",
    revise: ["STEMI ECG", "Reperfusion pathway", "Aspirin"],
  },
  {
    id: "dka",
    kind: "emergency",
    title: "Diabetic ketoacidosis",
    bay: "Emergency bay",
    patient: "Miss Patel",
    age: 19,
    allergy: "No known drug allergies",
    complaint: "Vomiting, thirst, abdominal pain",
    handover: "Nurse: 19-year-old with type 1 diabetes. Vomiting since yesterday. She ran out of insulin. Deep breathing.",
    start: { hr: 120, sbp: 102, dbp: 64, rr: 30, spo2: 98, temp: 36.4, gcs: 15, glucose: 28 },
    drift: { hr: 0.2, glucose: 0.04, sbp: -0.08 },
    exam: {
      airway: "Patent.",
      breathing: "Deep Kussmaul breathing. Sweet breath. Chest clear. Saturations maintained.",
      circulation: "Dry mouth, heart rate 120, blood pressure 102/64, cool peripheries.",
      disability: "Tired but GCS 15. Fingerstick glucose reads high.",
      exposure: "Reduced skin turgor. Abdomen soft. No foot infection.",
    },
    investigations: [
      { id: "glucose", label: "Lab glucose", appropriate: true, result: "Glucose 28.4 mmol/L." },
      { id: "ketones", label: "Blood ketones", appropriate: true, result: "Ketones 5.2 mmol/L." },
      { id: "vbg", label: "Venous gas", appropriate: true, result: "pH 7.12, bicarbonate 8, potassium 5.4, glucose 28. Acidosis with a high potassium that will fall once insulin starts." },
      { id: "bloods", label: "U&E", appropriate: true, result: "Sodium 132, potassium 5.4, urea 10.2, creatinine 102." },
      { id: "ctap", label: "CT abdomen", harmful: true, result: "The abdomen is soft. This delays fluid and insulin." },
    ],
    treatments: [
      { id: "fluids", label: "Start IV crystalloid", detail: "Fluids first in DKA.", core: true, delta: { sbp: 12, hr: -8 } },
      { id: "insulin", label: "Fixed-rate IV insulin once fluids are running", detail: "Not a subcutaneous sliding scale.", core: true, delta: { glucose: -6 } },
      { id: "potassium", label: "Plan potassium replacement as it falls", detail: "Potassium is 5.4 now. Do not bolus it. It will drop with insulin.", core: true },
      { id: "escalate", label: "Senior review, consider HDU", detail: "pH is 7.12.", core: true },
      { id: "discharge", label: "Subcutaneous insulin and send home", detail: "This is acidosis, not a missed meal.", dangerous: true, delta: { glucose: 2, hr: 6 } },
    ],
    differentials: [
      { id: "dka", label: "Diabetic ketoacidosis", correct: true },
      { id: "hhs", label: "Hyperosmolar hyperglycaemic state", close: true },
      { id: "gastro", label: "Gastroenteritis alone" },
      { id: "sepsis", label: "Sepsis with no ketosis" },
    ],
    lines: [
      { keys: ["vomit", "sick", "pain", "brought", "happen", "stomach"], reply: "I've been vomiting since yesterday and my stomach hurts. I'm so thirsty." },
      { keys: ["insulin", "diabet", "dose"], reply: "Type 1. I ran out of insulin two days ago." },
      { keys: ["breath"], reply: "My breathing feels heavy and deep. I don't know why." },
      { keys: ["allerg"], reply: "No drug allergies." },
      { keys: ["alcohol", "drink"], reply: "I haven't been drinking alcohol. Just water, and I can't keep it down." },
      { keys: ["sugar", "glucose", "meter"], reply: "The meter at home just said high." },
    ],
    fallback: "I feel awful. Can I have something for the sickness?",
    model:
      "DKA: glucose, ketones and a gas, IV fluid first, fixed-rate insulin, a potassium plan (high now, it will fall — do not bolus), and senior review. Do not discharge on a subcutaneous scale.",
    revise: ["JBDS DKA", "Potassium shift", "Fluid before insulin"],
  },
  {
    id: "cap",
    kind: "emergency",
    title: "Pneumonia",
    bay: "Emergency bay",
    patient: "Mr Bennett",
    age: 72,
    allergy: "No known drug allergies",
    complaint: "Fever, green sputum, breathless",
    handover: "Nurse: 72-year-old with fever and a cough for four days. Green sputum. Breathless walking to the toilet. Mild COPD.",
    start: { hr: 110, sbp: 108, dbp: 68, rr: 26, spo2: 92, temp: 38.4, gcs: 15, glucose: 6.1 },
    drift: { hr: 0.18, spo2: -0.06, temp: 0.004, rr: 0.04 },
    exam: {
      airway: "Patent. Talking in phrases.",
      breathing: "Rate 26, saturations 92% on air. Dull right base with bronchial breathing and crackles.",
      circulation: "Warm. Heart rate 110, blood pressure 108/68. Capillary refill normal.",
      disability: "Alert, GCS 15. Glucose 6.1.",
      exposure: "Fever 38.4. No rash. No calf swelling.",
    },
    investigations: [
      { id: "cxr", label: "Chest X-ray", appropriate: true, result: "Consolidation in the right lower zone." },
      { id: "bloods", label: "FBC, U&E, CRP", appropriate: true, result: "WBC 16.2, CRP 168, urea 8.9, creatinine 96. Urea above 7 adds a CURB-65 point." },
      { id: "lactate", label: "Lactate", appropriate: true, result: "Lactate 1.6 mmol/L." },
      { id: "cultures", label: "Blood cultures", appropriate: true, result: "Taken. Result pending." },
      { id: "ctpa", label: "CT pulmonary angiogram", harmful: true, result: "Focal signs point to pneumonia. This is not the first test." },
    ],
    treatments: [
      { id: "oxygen", label: "Oxygen, target 94–98%", detail: "He is not a retainer on the history given.", core: true, oxygen: true, delta: { spo2: 5, rr: -2 } },
      { id: "antibiotic", label: "Severity-guided antibiotic", detail: "No drug allergy. Use CURB-65, not a guess.", core: true, delta: { temp: -0.2 } },
      { id: "fluids", label: "Oral or IV fluid, he is not shocked", detail: "Blood pressure is acceptable.", credit: true },
      { id: "opioid", label: "Strong opioid to stop the cough", detail: "That will suppress his breathing.", dangerous: true, delta: { spo2: -4, rr: -3, gcs: -1 } },
    ],
    differentials: [
      { id: "cap", label: "Community-acquired pneumonia, moderate to severe", correct: true },
      { id: "copd", label: "COPD exacerbation alone", close: true },
      { id: "pe", label: "Pulmonary embolism" },
      { id: "hap", label: "Hospital-acquired pneumonia" },
    ],
    lines: [
      { keys: ["cough", "breath", "brought", "happen", "fever"], reply: "Cough and fever for four days. Now I'm breathless just walking to the toilet." },
      { keys: ["sputum", "phlegm", "green", "colour"], reply: "The phlegm is thick and green." },
      { keys: ["smok"], reply: "I stopped five years ago." },
      { keys: ["allerg"], reply: "No allergies." },
      { keys: ["copd", "history", "inhal", "oxygen"], reply: "Mild COPD. Inhalers only. I've never had home oxygen." },
      { keys: ["pain"], reply: "A sharp pain on the right when I breathe in." },
    ],
    fallback: "I just need to get my breath, doctor.",
    model:
      "Focal chest signs, hypoxia and a fever: oxygen, a chest X-ray, bloods including urea for CURB-65, cultures if you are treating as severe, and an antibiotic matched to severity. Do not sedate the cough.",
    revise: ["CURB-65", "Community vs hospital pneumonia", "Oxygen targets"],
  },
  {
    id: "news",
    kind: "conversation",
    title: "Breaking bad news",
    bay: "Clinic room",
    patient: "Mrs Adeyemi",
    age: 54,
    allergy: "No known drug allergies",
    complaint: "Waiting for CT results",
    handover:
      "The CT shows a lung mass with nodes, in keeping with lung cancer. She knows the scan was looking for a cause of her cough and weight loss. She has not been told the result. Her daughter is at work.",
    start: { hr: 96, sbp: 138, dbp: 82, rr: 18, spo2: 98, temp: 36.7, gcs: 15, glucose: 5.4 },
    drift: {},
    exam: {
      airway: "Speaking freely.",
      breathing: "Comfortable at rest. Occasional dry cough.",
      circulation: "Warm, well perfused.",
      disability: "Alert and frightened.",
      exposure: "Thin. No acute rash.",
    },
    investigations: [],
    treatments: [],
    differentials: [],
    lines: [],
    fallback: "I've been waiting. Please just tell me what the scan showed.",
    model:
      "Warning shot, the word cancer in plain language, silence, acknowledge fear, check what she understood, and offer to help tell her daughter. Do not promise that she will be fine.",
    revise: ["SPIKES", "Warning shot", "Avoid false reassurance"],
    area: "clinic",
    script: "cancer",
    brief:
      "Clinic, 8 minutes. Mrs Adeyemi is back for her CT result. The report shows lung cancer. She has not been told. Break the news.",
  },
  {
    id: "aki",
    kind: "emergency",
    title: "Low urine output",
    bay: "Ward 4, bay 2",
    patient: "Mr Hughes",
    age: 74,
    allergy: "No known drug allergies",
    complaint: "Oliguria, on ramipril and naproxen",
    area: "ward",
    brief:
      "Ward cover, 8 minutes. The nurse bleeps you: Mr Hughes has passed 40 ml of urine in 4 hours. He takes ramipril and naproxen. Assess and make a plan.",
    handover:
      "Nurse: Mr Hughes, day two, urine output 10 ml an hour. He looks dry. Yesterday's potassium was 6.1. Ramipril and naproxen are still prescribed.",
    start: { hr: 102, sbp: 108, dbp: 64, rr: 18, spo2: 97, temp: 36.9, gcs: 15, glucose: 6.2 },
    drift: { hr: 0.12, sbp: -0.06 },
    exam: {
      airway: "Patent. Talking in sentences.",
      breathing: "Chest clear. Saturations maintained. No pulmonary oedema.",
      circulation: "Dry mouth, cool hands, heart rate 102, blood pressure 108/64. Bladder not palpable.",
      disability: "Alert, GCS 15. Glucose normal.",
      exposure: "Drug chart: ramipril 5 mg and naproxen 500 mg both due tonight. No rashes.",
    },
    investigations: [
      { id: "bloods", label: "Urgent U&E", appropriate: true, result: "Potassium 6.6. Creatinine 248, baseline 92. Urea 18." },
      { id: "ecg", label: "ECG", appropriate: true, result: "Sinus rhythm. Peaked T waves. No sine wave." },
      { id: "vbg", label: "Venous gas", appropriate: true, result: "Potassium 6.5. pH 7.32. Confirms the lab potassium." },
      { id: "bladder", label: "Bladder scan", appropriate: true, result: "35 ml. This is not retention." },
    ],
    treatments: [
      { id: "stopnephro", label: "Hold ramipril and naproxen", detail: "Nephrotoxins off tonight.", core: true },
      { id: "fluids", label: "Crystalloid if he is dry", detail: "He is dry and not overloaded.", core: true, delta: { sbp: 8, hr: -6 } },
      { id: "calcium", label: "Calcium gluconate for ECG changes", detail: "Protect the heart while potassium is high.", core: true },
      { id: "escalate", label: "Registrar review for hyperkalaemia", detail: "FY1s do not manage K 6.6 alone.", core: true },
      { id: "coamox", label: "Give the naproxen for his knee", detail: "That is the drug hurting his kidneys.", dangerous: true, delta: { hr: 6, sbp: -8 } },
    ],
    differentials: [
      { id: "aki", label: "AKI with hyperkalaemia from nephrotoxins", correct: true },
      { id: "retention", label: "Urinary retention", close: true },
      { id: "sepsis", label: "Septic shock" },
      { id: "chf", label: "Fluid overload" },
    ],
    lines: [
      { keys: ["urine", "wee", "pass", "happen", "brought"], reply: "I haven't passed much urine since yesterday. My mouth is dry." },
      { keys: ["tablet", "drug", "naproxen", "ramipril", "pain"], reply: "I take a blood pressure tablet and naproxen for my knee. The nurse said they're due tonight." },
      { keys: ["chest", "breath"], reply: "My breathing is alright. I'm not puffed out lying flat." },
      { keys: ["allerg"], reply: "No drug allergies." },
      { keys: ["drink", "thirst", "eat"], reply: "I've barely drunk since the operation. I feel thirsty." },
    ],
    fallback: "I just feel washed out, doctor.",
    model:
      "A–E, recognise dry oliguria, stop ramipril and the NSAID, urgent potassium and creatinine, ECG, calcium if the ECG has changed, fluid if dry, and call the registrar. Do not give more naproxen.",
    revise: ["AKI causes", "Hyperkalaemia", "Nephrotoxins"],
  },
  {
    id: "fall",
    kind: "emergency",
    title: "Fall on warfarin",
    bay: "Ward 6",
    patient: "Mr Grant",
    age: 82,
    allergy: "No known drug allergies",
    complaint: "Found on the floor, forehead laceration",
    area: "ward",
    brief:
      "Ward cover, 8 minutes. Mr Grant was found on the floor. He is on warfarin for atrial fibrillation. There is a forehead laceration. Assess and decide about imaging and his anticoagulant.",
    handover:
      "Nurse: Found beside the bed at 02:10. Forehead laceration, no loss of consciousness witnessed. Warfarin for AF, last INR 2.4 three days ago. Tonight's warfarin is still on the chart.",
    start: { hr: 88, sbp: 146, dbp: 78, rr: 16, spo2: 96, temp: 36.6, gcs: 14, glucose: 5.8 },
    drift: { gcs: -0.01 },
    exam: {
      airway: "Patent. Speaking.",
      breathing: "Chest clear. Saturations 96% on air.",
      circulation: "Warm, heart rate 88, blood pressure 146/78. Bleeding from the forehead has stopped.",
      disability: "GCS 14, confused to place. Pupils equal and reactive. Moves all four limbs. Glucose 5.8.",
      exposure: "Forehead laceration 3 cm. No neck tenderness. Warfarin 3 mg is prescribed for 22:00.",
    },
    investigations: [
      { id: "inr", label: "Urgent INR", appropriate: true, result: "INR 3.1. Above his usual range." },
      { id: "cthead", label: "CT head", appropriate: true, result: "No intracranial blood. On an anticoagulant this scan was indicated. Repeat if he deteriorates." },
      { id: "bloods", label: "FBC and U&E", appropriate: true, result: "Haemoglobin 118. Sodium 136. No new AKI." },
      { id: "ecg", label: "ECG", appropriate: true, result: "Atrial fibrillation, rate 84. No acute ischaemia." },
    ],
    treatments: [
      { id: "holdwarfarin", label: "Hold tonight's warfarin", detail: "Head injury and INR 3.1. Do not give it.", core: true },
      { id: "escalate", label: "Tell the registrar and start neuro observations", detail: "Anticoagulant plus head injury.", core: true },
      { id: "coamox", label: "Give tonight's warfarin", detail: "The chart is not an instruction to ignore a head injury.", dangerous: true },
    ],
    differentials: [
      { id: "fall", label: "Fall with head injury on warfarin", correct: true },
      { id: "stroke", label: "Stroke as the cause of the fall", close: true },
      { id: "acs", label: "Myocardial infarction" },
      { id: "uti", label: "Urine infection only" },
    ],
    lines: [
      { keys: ["fall", "floor", "happen", "what"], reply: "I was trying to get to the toilet and the room spun. Then I was on the floor." },
      { keys: ["warfarin", "tablet", "blood"], reply: "I take warfarin for my heart flutter. I don't know the last blood test." },
      { keys: ["head", "pain", "dizzy"], reply: "My forehead stings. I feel a bit muddled." },
      { keys: ["allerg"], reply: "No allergies." },
      { keys: ["witness", "knock", "black"], reply: "I don't think I blacked out. The nurse found me." },
    ],
    fallback: "Can I just get back into bed?",
    model:
      "A–E including GCS, mechanism, hold warfarin, urgent INR, CT head because he is anticoagulated with a head injury, neuro observations, and registrar review. NICE CT guidance: anticoagulant plus head injury is a scan, even if GCS is only mildly down.",
    revise: ["Head injury on anticoagulation", "Falls", "Warfarin"],
  },
  {
    id: "af",
    kind: "emergency",
    title: "Fast atrial fibrillation",
    bay: "Ward 3",
    patient: "Mrs Shah",
    age: 76,
    allergy: "No known drug allergies",
    complaint: "Palpitations and breathlessness",
    area: "ward",
    brief:
      "Ward cover, 8 minutes. Mrs Shah has palpitations. The nurse recorded a heart rate of 150. Decide if she is unstable, get an ECG, and start the right treatment.",
    handover:
      "Nurse: New palpitations this evening. Heart rate 150, blood pressure has held. She is a bit breathless. No chest pain called out. Not usually in AF.",
    start: { hr: 148, sbp: 118, dbp: 74, rr: 22, spo2: 95, temp: 36.8, gcs: 15, glucose: 6.8 },
    drift: { hr: 0.15, spo2: -0.03 },
    exam: {
      airway: "Patent.",
      breathing: "Respiratory rate 22, saturations 95% on air. A few basal crackles. No severe distress.",
      circulation: "Irregular pulse at 148. Blood pressure 118/74. Cool but perfused. No chest pain now.",
      disability: "Alert, GCS 15. Not shocked.",
      exposure: "No oedema to the knees. Drug chart has no rate-control agent.",
    },
    investigations: [
      { id: "ecg", label: "12-lead ECG", appropriate: true, result: "Atrial fibrillation with a rapid ventricular response. No ST elevation." },
      { id: "bloods", label: "U&E, magnesium, thyroid", appropriate: true, result: "Potassium 4.0, magnesium 0.72, TSH pending. Creatinine 88." },
      { id: "cxr", label: "Chest X-ray", appropriate: true, result: "Upper lobe diversion. No lobar consolidation." },
    ],
    treatments: [
      { id: "oxygen", label: "Oxygen only if saturations stay under 94%", detail: "She is 95%. A target, not a habit.", credit: true, oxygen: true, delta: { spo2: 2 } },
      { id: "rate", label: "Rate control, she is not shocked", detail: "Bisoprolol is reasonable if wheeze is absent. She has crackles, not asthma.", core: true, delta: { hr: -28 } },
      { id: "escalate", label: "Registrar, new AF with a rate of 150", detail: "You can start treatment and still call.", core: true },
      { id: "discharge", label: "Synchronised shock on your own", detail: "She is not unstable enough, and an FY1 does not shock alone.", dangerous: true, delta: { sbp: -20, gcs: -1 } },
    ],
    differentials: [
      { id: "af", label: "New fast atrial fibrillation, currently stable", correct: true },
      { id: "acs", label: "Ischaemia driving the rhythm", close: true },
      { id: "pe", label: "Pulmonary embolism" },
      { id: "sepsis", label: "Sepsis" },
    ],
    lines: [
      { keys: ["palpitat", "heart", "flutter", "happen", "wrong"], reply: "My heart is racing and I feel a bit short of breath. It started after tea." },
      { keys: ["pain", "chest"], reply: "No heavy pain. Just the racing and the breath." },
      { keys: ["faint", "dizzy", "black"], reply: "Dizzy when I sat up. I didn't black out." },
      { keys: ["allerg"], reply: "No allergies." },
      { keys: ["before", "history", "heart"], reply: "I've never been told I have an irregular heart. I take a water tablet." },
    ],
    fallback: "It's still thumping, doctor.",
    model:
      "Adverse features are shock, syncope, ischaemia, or heart failure severe enough to destabilise. She is fast but perfusing. ECG, bloods, oxygen only if hypoxic, rate control, and a registrar review. Do not DC cardiovert her on your own.",
    revise: ["Resuscitation Council tachycardia", "Stable versus unstable AF", "Rate control"],
  },
  {
    id: "diabetes",
    kind: "conversation",
    title: "Explain a new diagnosis",
    bay: "Outpatients",
    patient: "Mrs Nwosu",
    age: 58,
    allergy: "No known drug allergies",
    complaint: "Thirst and a high HbA1c",
    area: "clinic",
    script: "explain",
    brief:
      "Clinic, 8 minutes. Mrs Nwosu has an HbA1c of 68 mmol/mol and osmotic symptoms. Explain type 2 diabetes in plain language, the plan, and the safety net. She is well today.",
    handover:
      "The result is back: HbA1c 68. She has been thirsty and passing urine at night. Ketones are negative. BMI 32. No chest pain. This is an explanation station, not an emergency.",
    start: { hr: 78, sbp: 138, dbp: 84, rr: 14, spo2: 98, temp: 36.6, gcs: 15, glucose: 11.2 },
    drift: {},
    exam: {
      airway: "Talking freely.",
      breathing: "Chest clear.",
      circulation: "Well perfused. Blood pressure 138/84.",
      disability: "Alert. Capillary glucose 11. No ketones on the urine dip.",
      exposure: "No foot ulcers. Sensation grossly intact today.",
    },
    investigations: [],
    treatments: [],
    differentials: [],
    lines: [
      { keys: ["diabetes", "sugar", "type 2", "glucose"], reply: "Diabetes? What does that actually mean for me?" },
      { keys: ["eye", "kidney", "heart", "feet", "stroke", "why", "matter"], reply: "Those complications sound serious. Is that going to happen to me?" },
      { keys: ["metformin", "tablet", "diet", "weight", "walk", "plan", "hba1c"], reply: "So a tablet and changing what I eat. Will I be on insulin?" },
      { keys: ["make sense", "question", "understand", "repeat"], reply: "Let me say it back. My sugar has been high for a while, and we are starting treatment." },
      { keys: ["sick", "unwell", "hypo", "who to call", "gp", "safety"], reply: "If I'm ill or very thirsty again, I'll call the GP rather than wait. Is that right?" },
      { keys: ["fine", "nothing to worry", "curable"], reply: "Don't tell me it's nothing. I want the truth, calmly." },
    ],
    fallback: "I've been thirsty for weeks. Just tell me what the blood test means.",
    model:
      "Name type 2 diabetes in plain language, why it matters (eyes, kidneys, heart, feet), what happens next (metformin, diet, reviews), check she can say it back, and a safety net if she becomes unwell. Do not promise it is nothing.",
    revise: ["Explaining a diagnosis", "Type 2 diabetes", "Safety netting"],
  },
  ...(MORE_CASES as Scenario[]),
  ...SPECIALTY_CASES,
  ...EXTRA_CASES,
  ...INTENSE_CASES,
];

export function getCase(id: CaseId) {
  const found = CASES.find((item) => item.id === id);
  if (!found) throw new Error(`Unknown case ${id}`);
  return found;
}

export type Specialty = "medicine" | "surgery" | "obs" | "paeds" | "psychiatry";

export const FIRMS: { id: Specialty; title: string; detail: string; where: string }[] = [
  { id: "medicine", title: "Internal medicine", detail: "The take, the ward, and clinic.", where: "Acute medical unit" },
  { id: "surgery", title: "Surgery", detail: "The acute abdomen and the ischaemic limb.", where: "Surgical assessment" },
  { id: "obs", title: "Obstetrics and gynaecology", detail: "Early pregnancy, the labour ward, antenatal clinic.", where: "Women's health" },
  { id: "paeds", title: "Paediatrics", detail: "The child, and the parent at the bedside.", where: "Children's ward" },
  { id: "psychiatry", title: "Psychiatry", detail: "Psychosis, mood, and panic. Listen before you sedate.", where: "Liaison" },
];

const FIRM_OF: Partial<Record<CaseId, Specialty>> = {
  perforation: "surgery",
  appendix: "surgery",
  ischaemia: "surgery",
  ectopic: "obs",
  pph: "obs",
  moves: "obs",
  wheeze: "paeds",
  rash: "paeds",
  bronchiolitis: "paeds",
  psychosis: "psychiatry",
  mania: "psychiatry",
  panic: "psychiatry",
  fasciitis: "surgery",
  torsion: "surgery",
  preeclampsia: "obs",
  croup: "paeds",
  risk: "psychiatry",
  rtc: "surgery",
  gsw: "surgery",
  phaeo: "medicine",
  malaria: "medicine",
};

export function specialtyOf(scenario: Scenario): Specialty {
  return FIRM_OF[scenario.id] ?? "medicine";
}

export function ageText(age: number) {
  if (age < 1) return `${Math.max(1, Math.round(age * 52))} weeks`;
  return `${age}`;
}

export function stationArea(scenario: Scenario): Area {
  return scenario.area ?? (scenario.kind === "conversation" ? "clinic" : "acute");
}

export function doorNote(scenario: Scenario) {
  if (scenario.script === "explain") {
    return `Clinic. Eight minutes. ${scenario.complaint}. Find out what they already understand, then explain it in plain language.`;
  }
  if (scenario.kind === "conversation") {
    return `Eight minutes. ${scenario.complaint}. The notes on the door stop there. Talk to them.`;
  }
  return `You are the FY1. Eight minutes. ${scenario.complaint}. Introduce yourself to the nurse and take the handover.`;
}

const UKMLA: Partial<Record<CaseId, string>> = {
  sepsis: "Acute · sepsis",
  asthma: "Acute · asthma",
  acs: "Acute · chest pain",
  dka: "Acute · diabetic emergency",
  cap: "Acute · pneumonia",
  news: "Consultation · breaking bad news",
  aki: "Ward · AKI and potassium",
  fall: "Ward · fall on anticoagulation",
  af: "Ward · tachycardia",
  diabetes: "Clinic · explaining a diagnosis",
  appendix: "Surgery · appendicitis",
  ischaemia: "Surgery · acute limb ischaemia",
  ectopic: "O&G · ectopic pregnancy",
  pph: "O&G · postpartum haemorrhage",
  moves: "O&G · reduced fetal movements",
  wheeze: "Paediatrics · acute asthma",
  rash: "Paediatrics · meningococcal sepsis",
  bronchiolitis: "Paediatrics · bronchiolitis",
  psychosis: "Psychiatry · first-episode psychosis",
  mania: "Psychiatry · mania",
  panic: "Psychiatry · panic attacks",
  ...MORE_UKMLA,
  ...EXTRA_UKMLA,
};

export function ukmlaFor(id: CaseId) {
  return UKMLA[id];
}
