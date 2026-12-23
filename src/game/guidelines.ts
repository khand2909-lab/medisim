export type Guide = {
  id: string;
  title: string;
  keys: string[];
  steps: string[];
};

export const GUIDES: Guide[] = [
  {
    id: "sepsis",
    title: "Trust guideline · sepsis",
    keys: ["sepsis", "septic", "sepsis six"],
    steps: [
      "This is the adult sepsis pathway. Red flags: systolic under 90, lactate over 2, altered consciousness, purpuric rash, anuria, or a NEWS of 7 or more with suspected infection.",
      "Oxygen to 94–98% (88–92% if chronic CO2 retention).",
      "Blood cultures before antibiotics, but do not delay the antibiotic more than a few minutes.",
      "Intravenous antibiotic against the likely source, checked against the allergy band. This trust uses the microguide on the intranet for the exact drug.",
      "Lactate and bloods. Repeat the lactate after fluids if it was raised.",
      "Intravenous fluid if hypotensive or lactate is raised. 500 ml crystalloid and reassess. Do not give a blind litre to someone in pulmonary oedema.",
      "Urine output. Escalate to a senior and critical care if they stay shocked, lactate does not fall, or you are worried.",
    ],
  },
  {
    id: "dka",
    title: "Trust guideline · diabetic ketoacidosis",
    keys: ["dka", "ketoacidosis", "ketone"],
    steps: [
      "Diagnosis: glucose over 11 mmol/L or known diabetes, ketones over 3 mmol/L or more than 2+ on urine, and acidosis with bicarbonate under 15 or pH under 7.3.",
      "This follows the JBDS pathway used in this trust. Fixed-rate intravenous insulin at 0.1 units/kg/hour. Do not give a stat bolus of insulin.",
      "Fluids first. 0.9% sodium chloride. If systolic is under 90, 500 ml over 10–15 minutes and call a senior. Otherwise 1 litre over the first hour.",
      "Potassium. Add potassium to the second bag unless it is over 5.5. Never give insulin if potassium is under 3.3 until it is replaced.",
      "Continue long-acting insulin. Stop an existing variable-rate infusion only as the chart says.",
      "Venous gas, glucose, and ketones at the start, then glucose and ketones hourly, electrolytes at 2 hours.",
      "When glucose is under 14, add 10% glucose alongside saline and keep the fixed-rate insulin running.",
      "Look for a trigger: infection, infarct, missed insulin. A senior reviews anyone who is pregnant, a young person, or not improving by 2 hours.",
    ],
  },
  {
    id: "asthma",
    title: "Trust guideline · acute asthma",
    keys: ["asthma", "wheeze", "bronchospasm"],
    steps: [
      "Life-threatening: saturations under 92%, silent chest, poor effort, cyanosis, arrhythmia, hypotension, exhaustion, or normal CO2. Call for senior help and consider 2222.",
      "Acute severe: cannot complete sentences, respiratory rate 25 or more, heart rate 110 or more, peak flow 33–50% of best.",
      "Oxygen to 94–98%. Salbutamol nebuliser, back to back if severe, driven by oxygen. Add ipratropium if severe or life-threatening.",
      "Steroid as soon as you can swallow or absorb it: prednisolone 40–50 mg for five days, or intravenous hydrocortisone if they cannot take it.",
      "Do not give a routine chest X-ray. Do not give antibiotics for wheeze alone.",
      "Reassess. A senior sees life-threatening and acute severe asthma. Nobody goes home after a single nebuliser if they could not speak.",
    ],
  },
  {
    id: "acs",
    title: "Trust guideline · chest pain",
    keys: ["acs", "chest pain", "stemi", "troponin", "heart attack"],
    steps: [
      "ABC and a 12-lead ECG within 10 minutes. If it is a STEMI, call the primary PCI pathway now. Do not wait for a troponin.",
      "Aspirin 300 mg if no true allergy, chewed. Pain relief with morphine if needed, plus an antiemetic.",
      "Oxygen only if saturations are under 94%.",
      "Bloods including troponin. A normal first troponin does not send them home. Repeat as the pathway states, usually at 1–3 hours.",
      "Anticoagulation and a second antiplatelet are for the chest-pain team or a senior, not a guess in the corridor.",
      "If the ECG is ischaemic and they are unstable, call the medical registrar and cardiology. GTN for pain if the blood pressure allows.",
    ],
  },
  {
    id: "anaphylaxis",
    title: "Trust guideline · anaphylaxis",
    keys: ["anaphylaxis", "anaphylactic"],
    steps: [
      "Adrenaline intramuscularly, 500 micrograms of 1 in 1000, into the anterolateral thigh. Repeat after 5 minutes if they are still shocked.",
      "Do not give a 1 mg intravenous cardiac-arrest dose.",
      "Lie flat with legs raised if the blood pressure is low. High-flow oxygen. A crystalloid bolus if shock persists.",
      "Antihistamine and steroid are not the emergency. Adrenaline is.",
      "Send a mast-cell tryptase, but do not wait for it.",
      "Observe for at least 6 hours. A senior reviews biphasic risk. Prescribe an adrenaline auto-injector plan before discharge, agreed with a senior.",
    ],
  },
  {
    id: "stroke",
    title: "Trust guideline · stroke",
    keys: ["stroke", "fast", "thrombolysis"],
    steps: [
      "Note the time they were last well. Capillary glucose immediately. Hypoglycaemia copies a stroke.",
      "ABC. Oxygen only if hypoxic. Nil by mouth until a swallow screen.",
      "Urgent CT head. Do not give aspirin before the scan.",
      "If onset is within 4.5 hours and there is no bleed, the stroke team decides on thrombolysis. You do not push alteplase yourself.",
      "Blood pressure is not chased to normal in the first hour unless a senior or the stroke pathway says so.",
      "Call the stroke bleep as soon as you suspect it. Document FAST, glucose, and the time.",
    ],
  },
  {
    id: "bleed",
    title: "Trust guideline · upper gastrointestinal bleed",
    keys: ["gi bleed", "gastrointestinal bleed", "haematemesis", "varice", "melaena", "melena"],
    steps: [
      "Two large cannulas. Bloods, clotting, group and save. If they are shocked, activate the major haemorrhage protocol. Do not wait for the haemoglobin to fall.",
      "Resuscitate with blood, not endless crystalloid. Transfuse to the target the major-haemorrhage script gives you.",
      "If you suspect varices (liver disease, stigmata), terlipressin and an intravenous antibiotic as the bundle, and call gastroenterology for urgent endoscopy.",
      "Tranexamic acid is not used for gastrointestinal bleeding in this trust.",
      "Reverse anticoagulation only with a senior and the haematology or major-haemorrhage advice.",
      "A shocked bleed is not a ward bed and not tomorrow's list.",
    ],
  },
  {
    id: "pe",
    title: "Trust guideline · pulmonary embolism",
    keys: ["pulmonary embol", "embolism", "ctpa"],
    steps: [
      "If they are hypotensive with suspected massive embolism, call a senior and discuss thrombolysis. That is not an FY1 decision alone.",
      "If they are stable, oxygen to 94–98%, a chest X-ray, and ECG. A clear film with hypoxia is not reassurance.",
      "Wells score. Do not send a D-dimer if the score is already high.",
      "Treatment-dose low molecular weight heparin if there is no bleed and the kidneys allow, while the CT pulmonary angiogram is arranged. Check creatinine first.",
      "Thrombolysis without shock is not this pathway.",
    ],
  },
  {
    id: "seizure",
    title: "Trust guideline · seizure",
    keys: ["seizure", "fitting", "status epilepticus"],
    steps: [
      "Airway, oxygen, recovery position if the seizure has stopped. Do not force anything between the teeth. Check glucose.",
      "If still fitting at 5 minutes, this is status. Intravenous lorazepam 4 mg, or buccal midazolam if there is no line.",
      "If still fitting, a senior gives a second benzodiazepine dose and a second-line drug, usually levetiracetam. You prepare it. You do not do this alone.",
      "Look for a cause: missed medication, hypoglycaemia, alcohol, sodium, pregnancy, head injury.",
      "A single self-terminated seizure in a known epileptic who is now well is a different pathway. Status is not that pathway.",
    ],
  },
  {
    id: "hypo",
    title: "Trust guideline · hypoglycaemia",
    keys: ["hypoglycaemia", "hypoglycemia", "hypo"],
    steps: [
      "If they can swallow safely: 15–20 g fast carbohydrate, recheck glucose at 10–15 minutes, then a longer-acting carbohydrate.",
      "If they cannot swallow: intravenous 10% glucose in 100 ml boluses, or glucagon intramuscularly if there is no line.",
      "Recheck the glucose. Do not discharge a sulfonylurea hypo on one normal reading. Admit them. It comes back.",
      "Never start insulin while the glucose is low.",
      "Find the cause: dose, meal, sepsis, renal failure.",
    ],
  },
  {
    id: "paracetamol",
    title: "Trust guideline · paracetamol overdose",
    keys: ["paracetamol", "overdose", "acetylcysteine", "staggered"],
    steps: [
      "TOXBASE is the trust source. Open it. This card is the outline, not a substitute if the history is staggered or the time is unknown.",
      "A 4-hour level, or as soon as you have a time, plotted on the treatment nomogram. Start acetylcysteine if it is on or above the line.",
      "If the overdose is staggered, or the time is unknown, or they present after 24 hours with jaundice, start acetylcysteine and get senior or TOXBASE advice. Do not wait for a pretty level.",
      "A normal ALT at a few hours does not clear them.",
      "Activated charcoal only if they present within about an hour and the airway is safe.",
      "Mental health review once they are medically safe, not instead of the antidote.",
    ],
  },
  {
    id: "hyperk",
    title: "Trust guideline · hyperkalaemia",
    keys: ["hyperkalaemia", "hyperkalemia", "potassium", "aki"],
    steps: [
      "If there are ECG changes or potassium is 6.5 or more: intravenous calcium to protect the heart, then insulin-glucose to shift potassium. Recheck glucose.",
      "Salbutamol nebuliser can shift potassium. It is not instead of insulin-glucose when the level is dangerous.",
      "Stop the cause: ACE inhibitor, NSAID, potassium supplements, potassium-sparing diuretic.",
      "A 12-lead ECG. Treat the patient and the ECG, not a haemolysed sample. Repeat an unexpected level if the ECG is normal and the number does not fit.",
      "Refractory hyperkalaemia, oliguria, or pulmonary oedema is a renal and senior discussion, including dialysis.",
    ],
  },
  {
    id: "meningitis",
    title: "Trust guideline · suspected meningitis",
    keys: ["meningitis", "meningococcal", "non-blanching", "purpur"],
    steps: [
      "A non-blanching rash with fever is meningococcal sepsis until proved otherwise.",
      "Intravenous ceftriaxone immediately. Do not wait for a lumbar puncture or a CT.",
      "If they are shocked, fluids and a senior, and critical care. Public health needs to know about close contacts, after treatment.",
      "Lumbar puncture only when a senior says it is safe: no shock, no seizure, no focal signs, no falling consciousness.",
      "CT does not clear the lumbar puncture and must not delay the antibiotic.",
    ],
  },
  {
    id: "opioid",
    title: "Trust guideline · opioid toxicity",
    keys: ["opioid", "naloxone", "overdose of opioid"],
    steps: [
      "Pinpoint pupils and a low respiratory rate. Open the airway. Oxygen. Check glucose.",
      "Naloxone in small intravenous aliquots until they breathe. You want a respiratory rate, not a violent awakening.",
      "The opioid may outlast the naloxone. They stay and are observed. One wake-up is not a discharge.",
      "A paracetamol level if co-ingestion is possible.",
      "Flumazenil is not this guideline.",
    ],
  },
  {
    id: "pph",
    title: "Trust guideline · postpartum haemorrhage",
    keys: ["postpartum", "pph", "after delivery", "uterine atony"],
    steps: [
      "Call the obstetric registrar and the anaesthetist. Activate major obstetric haemorrhage if the loss is large or she is shocked.",
      "Rub the uterus. If it is soft, this is atony until proved otherwise.",
      "Oxytocin as the postpartum-haemorrhage proforma. Two large cannulas. Blood, not a long debate about the haemoglobin.",
      "The four Ts: tone, trauma, tissue, thrombin. A senior does the examination.",
      "Do not call heavy bleeding with a soft uterus and a falling blood pressure normal lochia.",
    ],
  },
  {
    id: "trauma",
    title: "Trust guideline · major trauma",
    keys: ["major haemorrhage", "pelvic binder", "gunshot", "catastrophic"],
    steps: [
      "Catastrophic haemorrhage before the airway story. Direct pressure, a pelvic binder at the trochanters, and do not log-roll an open pelvis.",
      "High-flow oxygen. Two large cannulae. Say 'major haemorrhage' out loud. Blood products, not two litres of crystalloid.",
      "Tranexamic acid one gram if you are within three hours of injury. It does not replace surgery.",
      "Do not probe a gunshot tract. Do not send an unstable patient to CT. Call the trauma team and theatres.",
      "A FAST scan in resus is for a decision, not for a diagnosis to discuss later.",
    ],
  },
  {
    id: "phaeo",
    title: "Trust guideline · phaeochromocytoma crisis",
    keys: ["phaeochromocytoma", "phentolamine", "catecholamine"],
    steps: [
      "Headache, sweat, and a swinging high blood pressure, especially with an adrenal mass, is a catecholamine crisis until a senior says otherwise.",
      "Never start a beta blocker first. Unopposed alpha stimulation makes the pressure worse.",
      "Phentolamine or an intravenous vasodilator such as nicardipine, then a senior and endocrine and critical care.",
      "Check the glucose. Send plasma metanephrines if you can, but do not wait for the result to treat the crisis.",
      "A CT head is reasonable for a sudden worst headache. It is not the treatment.",
    ],
  },
  {
    id: "malaria",
    title: "Trust guideline · severe malaria",
    keys: ["malaria", "falciparum", "artesunate"],
    steps: [
      "Fever after travel to a malaria area, plus confusion, shock, jaundice, or a low glucose, is severe malaria until a film says no.",
      "Check capillary glucose and treat it. Cerebral malaria is a diagnosis after the sugar is safe.",
      "Intravenous artesunate. Not oral prophylaxis. Call infectious diseases for the supply.",
      "Thick and thin films and an antigen test. Parasitaemia, acidosis, and a falling conscious level need critical care.",
      "Do not send them home as a viral illness. Do not delay treatment for a lumbar puncture.",
    ],
  },
];

const ASKING = /guideline|protocol|trust (guide|policy|protocol)|sepsis six|jbds|pathway|local policy|what does the trust|show me the (guide|protocol|pathway)/;

export function matchGuideline(text: string) {
  const raw = text.toLowerCase();
  if (!ASKING.test(raw)) return null;
  const hit = GUIDES.find((guide) => guide.keys.some((key) => raw.includes(key)));
  return hit?.id ?? "index";
}
