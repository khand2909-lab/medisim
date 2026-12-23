import { r as __toESM } from "../_runtime.mjs";
import { Wt as require_react, y as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Activity, i as MessageSquare, n as Phone, r as Mic } from "../_libs/lucide-react.mjs";
import { n as previewPathPrefix } from "./router-DJorAWvg.mjs";
// node_modules/.nitro/vite/services/ssr/assets/routes-fq4sWe5j.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var emptyTalk = {
	investigations: [],
	treatments: [],
	differentials: [],
	drift: {}
};
var MORE_UKMLA = {
	stroke: "Acute · stroke",
	bleed: "Acute · upper GI bleed",
	anaphylaxis: "Acute · anaphylaxis",
	meningitis: "Acute · meningitis and sepsis",
	pe: "Acute · pulmonary embolism",
	overdose: "Acute · paracetamol overdose",
	seizure: "Acute · seizure",
	hypo: "Acute · hypoglycaemia",
	perforation: "Acute · acute abdomen",
	opioid: "Acute · opioid toxicity",
	delirium: "Ward · delirium",
	cord: "Ward · metastatic cord compression",
	capacity: "Ward · capacity and consent",
	anger: "Consultation · angry relative",
	inhaler: "Clinic · explaining treatment"
};
var MORE_CASES = [
	{
		id: "stroke",
		kind: "emergency",
		title: "Sudden weakness",
		bay: "Emergency bay",
		patient: "Mrs Brennan",
		age: 76,
		allergy: "No known drug allergies",
		complaint: "Right arm weak, cannot find words",
		area: "acute",
		brief: "Acute take, 8 minutes. Mrs Brennan's speech changed at 09:10. It is now 10:20. She is in atrial fibrillation and takes apixaban. Do an A to E, protect the airway of speech and swallow, and start the stroke pathway. Do not give aspirin before the scan.",
		handover: "Nurse: 76-year-old woman, sudden right-sided weakness and muddled speech at 09:10. Last known well was breakfast. Apixaban for atrial fibrillation. Blood sugar not yet checked.",
		start: {
			hr: 92,
			sbp: 168,
			dbp: 94,
			rr: 16,
			spo2: 97,
			temp: 36.7,
			gcs: 14,
			glucose: 5.4
		},
		drift: { hr: .04 },
		exam: {
			airway: "Patent. She can swallow her saliva but speech is effortful. Do not give oral medication until swallow is assessed.",
			breathing: "Chest clear. Saturations 97% on air. No reason for oxygen.",
			circulation: "Irregularly irregular pulse, 92. Blood pressure 168/94. No murmur.",
			disability: "GCS 14. Eyes open. Expressive dysphasia. Right facial droop. Right arm 1/5, right leg 3/5. Left side normal. Glucose has not been documented yet.",
			exposure: "No rash, no injury, no calf swelling. Onset was witnessed at 09:10."
		},
		investigations: [
			{
				id: "glucose",
				label: "Capillary glucose",
				appropriate: true,
				result: "5.4 mmol/L. Hypoglycaemia is not the mimic here."
			},
			{
				id: "cthead",
				label: "Urgent CT head",
				appropriate: true,
				result: "No haemorrhage. Early ischaemic change in the left middle cerebral territory. The stroke team must decide on thrombolysis before any antiplatelet."
			},
			{
				id: "ecg",
				label: "ECG",
				appropriate: true,
				result: "Atrial fibrillation, rate 92. No ST elevation."
			},
			{
				id: "bloods",
				label: "FBC, clotting, glucose lab",
				appropriate: true,
				result: "Platelets 210, INR not applicable on apixaban, creatinine 88."
			},
			{
				id: "cxr",
				label: "Chest X-ray",
				result: "Clear. It does not change the first hour of a stroke."
			}
		],
		treatments: [
			{
				id: "swallow",
				label: "Nil by mouth until swallow screen",
				detail: "Aspiration is the harm you can cause today.",
				core: true
			},
			{
				id: "escalate",
				label: "Stroke team — thrombolysis window",
				detail: "Onset 09:10, still inside 4.5 hours. You do not push alteplase yourself.",
				core: true
			},
			{
				id: "oxygen",
				label: "Oxygen anyway",
				detail: "Saturations are 97%. She does not need it.",
				delta: { spo2: 1 }
			},
			{
				id: "aspirin",
				label: "Aspirin 300 mg now",
				detail: "Not before the scan, and not before a thrombolysis decision. She is also anticoagulated.",
				dangerous: true
			},
			{
				id: "labetalol",
				label: "IV labetalol to normalise BP",
				detail: "168 systolic is not a target you treat in the first hour.",
				dangerous: true,
				delta: { sbp: -30 }
			}
		],
		differentials: [
			{
				id: "stroke",
				label: "Ischaemic stroke, thrombolysis candidate",
				correct: true
			},
			{
				id: "bleed",
				label: "Intracerebral haemorrhage",
				close: true
			},
			{
				id: "hypo",
				label: "Hypoglycaemia"
			},
			{
				id: "todd",
				label: "Todd's paresis after a seizure"
			}
		],
		lines: [
			{
				keys: [
					"when",
					"start",
					"time",
					"weak",
					"arm",
					"speech"
				],
				reply: "It was breakfast. My right arm just went. The words won't come."
			},
			{
				keys: ["headache", "pain"],
				reply: "No headache. It didn't hurt. It just stopped working."
			},
			{
				keys: [
					"warfarin",
					"apixaban",
					"blood thinner",
					"tablet",
					"medic"
				],
				reply: "I take a blood thinner for a funny heartbeat. Apixaban."
			},
			{
				keys: ["allerg"],
				reply: "No drug allergies."
			},
			{
				keys: [
					"sugar",
					"diabetes",
					"glucose"
				],
				reply: "I don't have diabetes. Nobody has pricked my finger."
			},
			{
				keys: [
					"swallow",
					"drink",
					"water"
				],
				reply: "Don't give me a drink. I don't trust my throat."
			}
		],
		fallback: "I can't find the words. Please don't rush me.",
		model: "A–E, capillary glucose, urgent CT, nil by mouth, and an immediate stroke-team call because onset was at 09:10. Do not give aspirin or drop the blood pressure while thrombolysis is still a decision. Oxygen is not indicated at 97%.",
		revise: [
			"NICE stroke window",
			"Hypoglycaemia mimic",
			"Swallow before oral drugs"
		]
	},
	{
		id: "bleed",
		kind: "emergency",
		title: "Vomiting blood",
		bay: "Emergency bay",
		patient: "Mr Adewale",
		age: 54,
		allergy: "No known drug allergies",
		complaint: "Haematemesis, dizzy",
		area: "acute",
		brief: "Acute take, 8 minutes. Mr Adewale has vomited blood three times. He drinks heavily. Resuscitate, send a crossmatch, and get the gastroenterology registrar. Tranexamic acid is not the treatment.",
		handover: "Nurse: 54-year-old man, three vomits of fresh blood, black stool this morning. He looks grey. He drinks a bottle of spirits most days. Two large cannulae are not in yet.",
		start: {
			hr: 124,
			sbp: 84,
			dbp: 50,
			rr: 22,
			spo2: 96,
			temp: 36.5,
			gcs: 14,
			glucose: 6.1
		},
		drift: {
			hr: .3,
			sbp: -.2,
			gcs: -.02
		},
		exam: {
			airway: "Patent. Blood at the lips, protecting his own airway for now. Suction is beside him.",
			breathing: "Chest clear. Saturations 96% on air. Respiratory rate 22.",
			circulation: "Clammy, heart rate 124, blood pressure 84/50, capillary refill 4 seconds. This is shock.",
			disability: "GCS 14, a little drowsy. Glucose 6.1. No focal signs.",
			exposure: "Spider naevi, palmar erythema, no abdominal rigidity. Stigmata of chronic liver disease."
		},
		investigations: [
			{
				id: "bloods",
				label: "FBC, U&E, clotting, lactate",
				appropriate: true,
				result: "Haemoglobin 78, platelets 90, INR 1.6, urea 18, creatinine 110, lactate 3.2."
			},
			{
				id: "crossmatch",
				label: "Crossmatch and group",
				appropriate: true,
				result: "Sample in the lab. Major haemorrhage needs a phone call, not just a form."
			},
			{
				id: "vbg",
				label: "Venous gas",
				appropriate: true,
				result: "pH 7.28, lactate 3.2, haemoglobin roughly 80."
			},
			{
				id: "cxr",
				label: "Chest X-ray",
				result: "No perforation. It is not the priority while he is shocked."
			},
			{
				id: "endoscopy",
				label: "Book urgent endoscopy",
				appropriate: true,
				result: "Gastroenterology can come once he has a pulse pressure you can defend. Unstable bleeds are not 'tomorrow's list'."
			}
		],
		treatments: [
			{
				id: "blood",
				label: "Major haemorrhage call and blood",
				detail: "Shocked upper GI bleed. Do not wait for the haemoglobin to fall further.",
				core: true,
				delta: {
					sbp: 18,
					hr: -14
				}
			},
			{
				id: "fluids",
				label: "Cautious crystalloid while blood arrives",
				detail: "A bridge, not the resuscitation.",
				core: true,
				delta: { sbp: 6 }
			},
			{
				id: "terlipressin",
				label: "Terlipressin",
				detail: "Suspected varices: liver stigmata and shock.",
				core: true,
				delta: {
					sbp: 8,
					hr: -6
				}
			},
			{
				id: "antibiotic",
				label: "IV antibiotic for variceal bleed",
				detail: "Local policy, usually ceftriaxone. It is part of the variceal bundle.",
				core: true
			},
			{
				id: "escalate",
				label: "Gastroenterology and a senior now",
				detail: "He needs endoscopy, not a ward bed.",
				core: true
			},
			{
				id: "ppi",
				label: "IV PPI",
				detail: "Reasonable, and not the thing that saves him.",
				credit: true
			},
			{
				id: "txa",
				label: "Tranexamic acid",
				detail: "HALT-IT: it does not help upper GI bleeding and can harm.",
				dangerous: true
			},
			{
				id: "discharge",
				label: "Send to the ward for oral PPI",
				detail: "He is shocked.",
				dangerous: true,
				delta: {
					sbp: -10,
					hr: 8
				}
			}
		],
		differentials: [
			{
				id: "varices",
				label: "Variceal haemorrhage",
				correct: true
			},
			{
				id: "ulcer",
				label: "Peptic ulcer bleed",
				close: true
			},
			{
				id: "mallory",
				label: "Mallory-Weiss tear"
			},
			{
				id: "epistaxis",
				label: "Swallowed nosebleed"
			}
		],
		lines: [
			{
				keys: [
					"blood",
					"vomit",
					"sick",
					"happen",
					"brought"
				],
				reply: "I brought up a bowl of blood. Then it happened again. My stool is black."
			},
			{
				keys: [
					"drink",
					"alcohol",
					"smok"
				],
				reply: "I drink every day. Spirits. I know I shouldn't."
			},
			{
				keys: [
					"pain",
					"ulcer",
					"ibuprofen",
					"nsaid"
				],
				reply: "No painkillers. There is a dull ache, not a ripping pain."
			},
			{
				keys: [
					"liver",
					"varice",
					"jaundice"
				],
				reply: "They told me years ago my liver was scarred. I didn't come back."
			},
			{
				keys: ["allerg"],
				reply: "No drug allergies."
			},
			{
				keys: [
					"dizz",
					"faint",
					"black"
				],
				reply: "I nearly blacked out when I stood up."
			}
		],
		fallback: "I'm going to be sick again. Please stay.",
		model: "Shocked haematemesis with liver stigmata: A–E, two big cannulae, crossmatch, major haemorrhage blood, cautious fluid, terlipressin, antibiotic, and urgent endoscopy with a senior. Tranexamic acid is not indicated after HALT-IT. Do not send him to the ward.",
		revise: [
			"Glasgow-Blatchford",
			"Variceal bundle",
			"HALT-IT"
		]
	},
	{
		id: "anaphylaxis",
		kind: "emergency",
		title: "Collapse after food",
		bay: "Emergency bay",
		patient: "Miss Reed",
		age: 21,
		allergy: "Peanuts — anaphylaxis",
		complaint: "Wheeze, rash, low blood pressure",
		area: "acute",
		brief: "Acute take, 8 minutes. Miss Reed collapsed in the hospital café after a mouthful of cake. Known peanut anaphylaxis. The first drug is intramuscular adrenaline, not an antihistamine.",
		handover: "Nurse: 21-year-old, peanut allergy, wheeze and a widespread rash within minutes of eating cake. Blood pressure is falling. Adrenaline is in the bay but nobody has given it.",
		start: {
			hr: 128,
			sbp: 78,
			dbp: 46,
			rr: 30,
			spo2: 90,
			temp: 36.6,
			gcs: 14,
			glucose: 5.8
		},
		drift: {
			hr: .25,
			sbp: -.25,
			spo2: -.1,
			rr: .06
		},
		exam: {
			airway: "Voice is hoarse. No stridor yet. Lips swollen. This airway can still worsen.",
			breathing: "Rate 30, saturations 90% on air. Widespread wheeze.",
			circulation: "Heart rate 128, blood pressure 78/46, capillary refill 4 seconds.",
			disability: "Anxious, GCS 14. Glucose normal. No focal neurology.",
			exposure: "Urticarial rash over the trunk. Cake still on her shirt. No other injury."
		},
		investigations: [
			{
				id: "tryptase",
				label: "Mast-cell tryptase",
				appropriate: true,
				result: "Send it now, and a later sample. Do not wait for the result before treating."
			},
			{
				id: "vbg",
				label: "Venous gas",
				appropriate: true,
				result: "No extra diagnosis. Lactate 2.9 from shock."
			},
			{
				id: "cxr",
				label: "Chest X-ray",
				result: "Not before adrenaline. Hyperinflation only, once you have time."
			},
			{
				id: "bloods",
				label: "Routine bloods",
				result: "They can wait until the adrenaline is in."
			}
		],
		treatments: [
			{
				id: "adrenaline",
				label: "IM adrenaline 500 micrograms",
				detail: "1:1000, anterolateral thigh. Repeat after 5 minutes if still shocked.",
				core: true,
				delta: {
					sbp: 28,
					spo2: 6,
					rr: -6,
					hr: 4
				}
			},
			{
				id: "oxygen",
				label: "High-flow oxygen",
				detail: "She is hypoxic.",
				core: true,
				oxygen: true,
				delta: { spo2: 4 }
			},
			{
				id: "fluids",
				label: "Crystalloid bolus",
				detail: "Shock that may need more than one dose of adrenaline.",
				core: true,
				delta: { sbp: 8 }
			},
			{
				id: "flat",
				label: "Lie flat, legs up",
				detail: "Do not sit her up while the pressure is low.",
				credit: true,
				delta: { sbp: 6 }
			},
			{
				id: "escalate",
				label: "Senior and a crash-team mindset",
				detail: "Repeat IM adrenaline. Intubate early if the voice goes.",
				core: true
			},
			{
				id: "antihistamine",
				label: "Antihistamine only",
				detail: "It does not treat anaphylactic shock.",
				dangerous: true
			},
			{
				id: "ivadrenaline",
				label: "IV adrenaline 1 mg",
				detail: "That is the cardiac-arrest dose. A bolus can kill.",
				dangerous: true,
				delta: {
					hr: 30,
					sbp: -16
				}
			}
		],
		differentials: [
			{
				id: "anaphylaxis",
				label: "Anaphylaxis",
				correct: true
			},
			{
				id: "asthma",
				label: "Asthma attack",
				close: true
			},
			{
				id: "sepsis",
				label: "Septic shock"
			},
			{
				id: "panic",
				label: "Panic attack"
			}
		],
		lines: [
			{
				keys: [
					"eat",
					"cake",
					"peanut",
					"happen",
					"brought",
					"allerg"
				],
				reply: "The cake. My throat feels thick. I'm allergic to peanuts."
			},
			{
				keys: [
					"breath",
					"wheeze",
					"chest"
				],
				reply: "I can't get air in. My chest is tight."
			},
			{
				keys: ["rash", "itch"],
				reply: "I'm covered in a rash and it's burning."
			},
			{
				keys: [
					"epi",
					"adrenaline",
					"pen"
				],
				reply: "My pen is in my other bag. I didn't get to it."
			},
			{
				keys: [
					"before",
					"hospital",
					"icu"
				],
				reply: "This happened once at school. They gave me an injection in the leg."
			}
		],
		fallback: "My throat… please do something.",
		model: "Anaphylaxis: lie flat, high-flow oxygen, IM adrenaline 500 micrograms into the thigh now, a fluid bolus, and repeat the adrenaline if shock persists. Send a tryptase but do not wait for it. Antihistamine is not the treatment. Never give the 1 mg intravenous cardiac dose.",
		revise: [
			"RCUK anaphylaxis",
			"IM adrenaline dose",
			"Tryptase timing"
		]
	},
	{
		id: "meningitis",
		kind: "emergency",
		title: "Fever and a rash",
		bay: "Emergency bay",
		patient: "Mr Iqbal",
		age: 19,
		allergy: "No known drug allergies",
		complaint: "Headache, photophobia, non-blanching rash",
		area: "acute",
		brief: "Acute take, 8 minutes. A student with fever, headache, and a rash that does not blanch. Give antibiotics immediately. Do not delay them for a lumbar puncture.",
		handover: "Nurse: 19-year-old student, fever and a crushing headache since last night. A new non-blanching rash on his legs. He is photophobic. Lumbar puncture has been mentioned and nothing else has been done.",
		start: {
			hr: 132,
			sbp: 88,
			dbp: 54,
			rr: 24,
			spo2: 95,
			temp: 39.4,
			gcs: 14,
			glucose: 5.9
		},
		drift: {
			hr: .3,
			sbp: -.22,
			temp: .01
		},
		exam: {
			airway: "Patent. Speaking in short sentences.",
			breathing: "Rate 24, chest clear, saturations 95% on air.",
			circulation: "Heart rate 132, blood pressure 88/54, cool peripheries, capillary refill 4 seconds.",
			disability: "GCS 14, photophobic, neck stiffness. Glucose normal. No focal weakness.",
			exposure: "Temperature 39.4. Purpuric non-blanching rash on both legs. Tumbler test positive."
		},
		investigations: [
			{
				id: "bloods",
				label: "Bloods, lactate, clotting",
				appropriate: true,
				result: "WBC 3.2, platelets 86, CRP 210, lactate 3.6, creatinine 104. Low white cells do not rule out sepsis."
			},
			{
				id: "cultures",
				label: "Blood cultures",
				appropriate: true,
				result: "Taken. They must not delay the antibiotic by more than a minute."
			},
			{
				id: "vbg",
				label: "Venous gas",
				appropriate: true,
				result: "pH 7.30, lactate 3.6."
			},
			{
				id: "lp",
				label: "Lumbar puncture first",
				harmful: true,
				result: "He is shocked, with a purpuric rash. The puncture delayed ceftriaxone and was the wrong sequence."
			},
			{
				id: "cthead",
				label: "CT head before antibiotics",
				harmful: true,
				result: "No focal signs to justify a delay. The scan is normal and the antibiotic is late."
			}
		],
		treatments: [
			{
				id: "antibiotic",
				label: "IV ceftriaxone now",
				detail: "Do not wait for the lumbar puncture. Give it in the bay.",
				core: true,
				delta: { temp: -.3 }
			},
			{
				id: "fluids",
				label: "Crystalloid for shock",
				detail: "He is hypotensive.",
				core: true,
				delta: {
					sbp: 12,
					hr: -8
				}
			},
			{
				id: "oxygen",
				label: "Oxygen, target 94–98%",
				detail: "He is septic and working.",
				core: true,
				oxygen: true,
				delta: { spo2: 3 }
			},
			{
				id: "escalate",
				label: "Senior and critical care",
				detail: "Meningococcal sepsis is not a ward observation.",
				core: true
			},
			{
				id: "notify",
				label: "Public health notification",
				detail: "Close contacts may need prophylaxis. Credit, not instead of treatment.",
				credit: true
			},
			{
				id: "steroid",
				label: "Dexamethasone as the priority",
				detail: "Steroid is not the emergency in meningococcal sepsis with shock. Antibiotics are.",
				dangerous: true
			},
			{
				id: "discharge",
				label: "Viral illness, home",
				detail: "A non-blanching rash and shock is not a virus you discharge.",
				dangerous: true,
				delta: { sbp: -12 }
			}
		],
		differentials: [
			{
				id: "meningococcus",
				label: "Meningococcal sepsis",
				correct: true
			},
			{
				id: "meningitis",
				label: "Bacterial meningitis without shock",
				close: true
			},
			{
				id: "viral",
				label: "Viral meningitis"
			},
			{
				id: "migraine",
				label: "Migraine"
			}
		],
		lines: [
			{
				keys: [
					"headache",
					"light",
					"neck",
					"happen",
					"brought"
				],
				reply: "The headache is the worst I've had. The light hurts. My neck is stiff."
			},
			{
				keys: [
					"rash",
					"spot",
					"leg"
				],
				reply: "The spots came up this morning. They don't fade when you press them."
			},
			{
				keys: [
					"fever",
					"hot",
					"shiver"
				],
				reply: "I was shaking all night in the flat."
			},
			{
				keys: [
					"flat",
					"friend",
					"contact",
					"housemate"
				],
				reply: "Two of us share the flat. Sam is at lectures."
			},
			{
				keys: ["allerg", "penicillin"],
				reply: "No allergies. I've had penicillin before."
			},
			{
				keys: ["vaccine", "menacwy"],
				reply: "I think I had the university jab. I still feel awful."
			}
		],
		fallback: "The light. Please. My head.",
		model: "Purpuric rash plus shock is meningococcal sepsis until proved otherwise. Antibiotics immediately, oxygen, fluid, cultures if they do not delay the drug, and critical care. Lumbar puncture and CT must not come first. Tell public health about close contacts. Dexamethasone is not the rescue here.",
		revise: [
			"NICE bacterial meningitis",
			"Do not delay antibiotics",
			"Public health"
		]
	},
	{
		id: "pe",
		kind: "emergency",
		title: "Sudden breathlessness",
		bay: "Emergency bay",
		patient: "Mrs Gallagher",
		age: 68,
		allergy: "No known drug allergies",
		complaint: "Sudden breathlessness, swollen calf",
		area: "acute",
		brief: "Acute take, 8 minutes. Mrs Gallagher is day 10 after a knee replacement, sudden breathlessness, swollen right calf. She is hypoxic but her blood pressure is holding. This is not a d-dimer case.",
		handover: "Nurse: 68-year-old, ten days after a knee replacement, sudden shortness of breath in the waiting room. Right calf is bigger than the left. Saturations are 91%.",
		start: {
			hr: 118,
			sbp: 118,
			dbp: 74,
			rr: 28,
			spo2: 91,
			temp: 37.1,
			gcs: 15,
			glucose: 6.4
		},
		drift: {
			hr: .15,
			spo2: -.06,
			rr: .05
		},
		exam: {
			airway: "Patent. Speaking in short sentences.",
			breathing: "Rate 28, saturations 91% on air. Chest is clear. No wheeze.",
			circulation: "Heart rate 118, blood pressure 118/74. Right calf 3 cm bigger, warm and tender.",
			disability: "Alert, GCS 15. Glucose normal. No focal weakness.",
			exposure: "No rash. Knee wound is dry. No fever that explains this."
		},
		investigations: [
			{
				id: "ecg",
				label: "ECG",
				appropriate: true,
				result: "Sinus tachycardia. No ST elevation. No need to see S1Q3T3 to diagnose embolism."
			},
			{
				id: "cxr",
				label: "Chest X-ray",
				appropriate: true,
				result: "Clear. Makes pneumonia and pneumothorax unlikely."
			},
			{
				id: "ctpa",
				label: "CT pulmonary angiogram",
				appropriate: true,
				result: "Filling defects in both lower-lobe arteries. Not a massive central saddle with shock."
			},
			{
				id: "bloods",
				label: "Bloods and troponin",
				appropriate: true,
				result: "Creatinine 78, so treatment-dose low molecular weight heparin is safe. Troponin mildly up from right-heart strain."
			},
			{
				id: "dimer",
				label: "D-dimer",
				harmful: true,
				result: "Wells score is already high. The dimer added an hour and changed nothing."
			}
		],
		treatments: [
			{
				id: "oxygen",
				label: "Oxygen, target 94–98%",
				detail: "She is hypoxic.",
				core: true,
				oxygen: true,
				delta: {
					spo2: 5,
					rr: -3
				}
			},
			{
				id: "anticoagulate",
				label: "Treatment-dose anticoagulation",
				detail: "Low molecular weight heparin now, unless a senior has a reason to wait for the scan. Blood pressure is stable and there is no bleed.",
				core: true
			},
			{
				id: "escalate",
				label: "Senior review",
				detail: "Hypoxic embolism still needs a senior, even when you are not thrombolysing.",
				core: true
			},
			{
				id: "thrombolysis",
				label: "Thrombolyse now",
				detail: "She is not hypotensive. Thrombolysis without shock is the wrong call for an FY1.",
				dangerous: true
			},
			{
				id: "discharge",
				label: "GP d-dimer tomorrow",
				detail: "She is hypoxic.",
				dangerous: true,
				delta: { spo2: -4 }
			}
		],
		differentials: [
			{
				id: "pe",
				label: "Pulmonary embolism",
				correct: true
			},
			{
				id: "pneumonia",
				label: "Pneumonia",
				close: true
			},
			{
				id: "acs",
				label: "Acute coronary syndrome"
			},
			{
				id: "sepsis",
				label: "Sepsis"
			}
		],
		lines: [
			{
				keys: [
					"breath",
					"happen",
					"sudden",
					"brought",
					"chest"
				],
				reply: "It came on all at once in the car park. A sharp catch when I breathe."
			},
			{
				keys: [
					"calf",
					"leg",
					"swell",
					"dvt"
				],
				reply: "My right calf has been tight since the operation."
			},
			{
				keys: [
					"operation",
					"knee",
					"surgery",
					"immobile"
				],
				reply: "Knee replacement ten days ago. I've been on the sofa."
			},
			{
				keys: [
					"blood",
					"cough",
					"haemoptysis"
				],
				reply: "No blood in the cough. Just this breathlessness."
			},
			{
				keys: [
					"allerg",
					"bleed",
					"warfarin"
				],
				reply: "No allergies. I haven't been given my blood-thinner injections since I left the ward."
			}
		],
		fallback: "I can't get a full breath. Don't send me home.",
		model: "High Wells score after recent surgery: oxygen, ECG, chest X-ray, CT pulmonary angiogram, treatment-dose anticoagulation because she is not bleeding and not shocked, and a senior. Skip the d-dimer. Do not thrombolyse a normal blood pressure.",
		revise: [
			"Wells score",
			"When not to d-dimer",
			"Thrombolysis only if shocked"
		]
	},
	{
		id: "overdose",
		kind: "emergency",
		title: "Paracetamol tablets",
		bay: "Emergency bay",
		patient: "Miss Green",
		age: 23,
		allergy: "No known drug allergies",
		complaint: "Took 32 paracetamol five hours ago",
		area: "acute",
		brief: "Acute take, 8 minutes. Miss Green took thirty-two 500 mg paracetamol tablets at a known time, five hours ago, as a single ingestion. She weighs about 60 kg. Take a level and start acetylcysteine if it is over the line. She also needs a kind mental-health plan, not a lecture.",
		handover: "Nurse: 23-year-old, says she took thirty-two paracetamol at 1pm after an argument. It is now just after 6. She is tearful, not drowsy, and has not vomited. Nobody has taken a level.",
		start: {
			hr: 96,
			sbp: 118,
			dbp: 72,
			rr: 16,
			spo2: 99,
			temp: 36.6,
			gcs: 15,
			glucose: 5.2
		},
		drift: {},
		exam: {
			airway: "Patent. Speaking in full sentences. No reduced consciousness.",
			breathing: "Chest clear. Saturations 99%.",
			circulation: "Warm, heart rate 96, blood pressure 118/72.",
			disability: "GCS 15, tearful, not confused. Glucose 5.2. No tremor.",
			exposure: "No jaundice, no hepatic flap, no empty packets of anything else in her pocket. She has a packet with sixteen missing and says she took another packet."
		},
		investigations: [
			{
				id: "level",
				label: "Plasma paracetamol level",
				appropriate: true,
				result: "168 mg/L at 5 hours. That is above the treatment line. Start acetylcysteine."
			},
			{
				id: "bloods",
				label: "U&E, ALT, INR",
				appropriate: true,
				result: "ALT 32, INR 1.0, creatinine 64. The liver test is baseline, not a reason to withhold the antidote."
			},
			{
				id: "vbg",
				label: "Venous gas",
				appropriate: true,
				result: "pH 7.40, bicarbonate normal. Not a late, acidotic presentation."
			},
			{
				id: "ecg",
				label: "ECG",
				appropriate: true,
				result: "Sinus rhythm. Useful because co-ingestion is always possible."
			},
			{
				id: "parvolex-level",
				label: "Wait until tomorrow's ALT only",
				harmful: true,
				result: "You have a level over the line today. Waiting for tomorrow's ALT is how people get transplanted."
			}
		],
		treatments: [
			{
				id: "nac",
				label: "Start acetylcysteine",
				detail: "The 5-hour level is over the treatment line. Start the infusion.",
				core: true
			},
			{
				id: "escalate",
				label: "Toxicology advice if you are unsure",
				detail: "TOXBASE, and a senior, if the history becomes staggered.",
				credit: true
			},
			{
				id: "psych",
				label: "Kind mental-health review once she is safe",
				detail: "Not instead of the antidote. She is awake enough to be assessed.",
				credit: true
			},
			{
				id: "charcoal",
				label: "Activated charcoal",
				detail: "It is five hours. Charcoal is not useful now.",
				dangerous: true
			},
			{
				id: "discharge",
				label: "Send home, ALT is normal",
				detail: "A normal ALT at 5 hours does not clear a toxic level.",
				dangerous: true
			}
		],
		differentials: [
			{
				id: "para",
				label: "Acute paracetamol overdose, above the line",
				correct: true
			},
			{
				id: "staggered",
				label: "Staggered overdose",
				close: true
			},
			{
				id: "other",
				label: "Mixed overdose with reduced consciousness"
			},
			{
				id: "none",
				label: "No significant ingestion"
			}
		],
		lines: [
			{
				keys: [
					"how many",
					"tablet",
					"taken",
					"paracetamol",
					"when",
					"time"
				],
				reply: "Thirty-two, at one o'clock, all at once. I looked at the clock. I haven't been sick."
			},
			{
				keys: [
					"why",
					"happen",
					"argument",
					"sorry",
					"hurt"
				],
				reply: "I had a fight with my partner. I wanted the feeling to stop. I don't want to die now."
			},
			{
				keys: [
					"other",
					"alcohol",
					"ibuprofen",
					"antidepress"
				],
				reply: "Just paracetamol. One glass of wine. No other tablets."
			},
			{
				keys: ["weight", "kg"],
				reply: "About sixty kilograms. I haven't weighed myself properly."
			},
			{
				keys: ["allerg"],
				reply: "No allergies."
			},
			{
				keys: [
					"family",
					"safe",
					"home",
					"alone"
				],
				reply: "I don't want to go home alone tonight."
			}
		],
		fallback: "I know it was stupid. Just tell me if the blood test is bad.",
		model: "Single ingestion, known time, five hours, about 260 mg/kg. Take the level, INR, ALT, creatinine and a gas, and an ECG. The level is over the line, so start acetylcysteine. Charcoal is too late. A normal ALT now is not clearance. Once treatment is started, be kind and arrange a mental-health review.",
		revise: [
			"Paracetamol nomogram",
			"Acetylcysteine",
			"Staggered versus single"
		]
	},
	{
		id: "seizure",
		kind: "emergency",
		title: "Still fitting",
		bay: "Emergency bay",
		patient: "Mr Walsh",
		age: 45,
		allergy: "No known drug allergies",
		complaint: "Tonic-clonic seizure, still going",
		area: "acute",
		brief: "Acute take, 8 minutes. Mr Walsh has epilepsy and has been convulsing for seven minutes in the bay. Time it, give oxygen, check glucose, and give a benzodiazepine. Do not put anything in his mouth.",
		handover: "Nurse: 45-year-old with epilepsy, convulsion started seven minutes ago and has not stopped. His wife says he ran out of levetiracetam three days ago. Finger-prick glucose has not been done.",
		start: {
			hr: 120,
			sbp: 150,
			dbp: 90,
			rr: 8,
			spo2: 88,
			temp: 37.2,
			gcs: 8,
			glucose: 5.1
		},
		drift: {
			spo2: -.12,
			gcs: -.04
		},
		exam: {
			airway: "Noisy breathing during the convulsion. Jaw clenched. Nothing should go between his teeth.",
			breathing: "Slow ineffective breaths, saturations 88% on air. Widespread movement, not a useful chest exam yet.",
			circulation: "Pulse present, 120. Blood pressure 150/90. He has a pulse — this is not a non-shockable arrest.",
			disability: "Actively convulsing. GCS 8. Pupils mid-size and reactive. Glucose not yet documented.",
			exposure: "No rash. Medication box in his wife's hand is empty of levetiracetam. No head injury seen."
		},
		investigations: [
			{
				id: "glucose",
				label: "Capillary glucose",
				appropriate: true,
				result: "5.1 mmol/L. Not the cause, but you had to check."
			},
			{
				id: "vbg",
				label: "Venous gas",
				appropriate: true,
				result: "Lactate 8 from the seizure, pH 7.22. This often settles when the seizure stops. Do not chase it first."
			},
			{
				id: "bloods",
				label: "Bloods and anticonvulsant level",
				appropriate: true,
				result: "Sodium 138. No levetiracetam on board. He has not been taking it."
			},
			{
				id: "cthead",
				label: "CT head once he is safe",
				appropriate: true,
				result: "No bleed. Reasonable after a prolonged seizure, not before the benzodiazepine."
			},
			{
				id: "eeg",
				label: "Portable EEG first",
				harmful: true,
				result: "There is no EEG in the bay, and he is still fitting. The delay was the harm."
			}
		],
		treatments: [
			{
				id: "oxygen",
				label: "High-flow oxygen",
				detail: "Airway manoeuvres and oxygen. No bite block.",
				core: true,
				oxygen: true,
				delta: { spo2: 6 }
			},
			{
				id: "benzo",
				label: "IV lorazepam 4 mg",
				detail: "First-line benzodiazepine. Buccal midazolam if you have no line.",
				core: true,
				delta: {
					gcs: 6,
					spo2: 4,
					rr: 8
				}
			},
			{
				id: "escalate",
				label: "Senior — prepare a second-line drug",
				detail: "If he is still fitting after the benzodiazepine, it is status, and it is not yours alone.",
				core: true
			},
			{
				id: "levetiracetam",
				label: "Second-line levetiracetam",
				detail: "Only if the seizure continues. Give the benzodiazepine first.",
				credit: true
			},
			{
				id: "airwayblock",
				label: "Force an airway between his teeth",
				detail: "You will break teeth and fingers. It does not open the airway.",
				dangerous: true
			},
			{
				id: "discharge",
				label: "It will stop, send him home",
				detail: "Seven minutes and hypoxic is not a self-limiting faint.",
				dangerous: true
			}
		],
		differentials: [
			{
				id: "status",
				label: "Status epilepticus, missed medication",
				correct: true
			},
			{
				id: "hypo",
				label: "Hypoglycaemic seizure",
				close: true
			},
			{
				id: "syncope",
				label: "Convulsive syncope"
			},
			{
				id: "psych",
				label: "Dissociative seizure"
			}
		],
		lines: [
			{
				keys: [
					"epilep",
					"fit",
					"seizure",
					"tablet",
					"levetiracetam",
					"keppra"
				],
				reply: "He has fits. The levetiracetam ran out on Friday. I'm his wife — he can't answer you."
			},
			{
				keys: [
					"how long",
					"minute",
					"time",
					"start"
				],
				reply: "Seven minutes when we got into the bay. It hasn't stopped."
			},
			{
				keys: [
					"sugar",
					"diabetes",
					"drink",
					"alcohol"
				],
				reply: "No diabetes. He had two beers last night, nothing like this before."
			},
			{
				keys: [
					"head",
					"injury",
					"trauma"
				],
				reply: "He didn't fall first. The shaking started in the chair."
			},
			{
				keys: ["allerg"],
				reply: "No drug allergies."
			}
		],
		fallback: "He still isn't with us. Please keep going.",
		model: "Ongoing convulsion at seven minutes: oxygen and airway position, capillary glucose, IV lorazepam (or buccal midazolam), and a senior ready with a second-line agent. Nothing goes in the mouth. CT can wait until he is safe. Lactate from a seizure is expected.",
		revise: [
			"Status epilepticus algorithm",
			"Benzodiazepine then second line",
			"Glucose"
		]
	},
	{
		id: "hypo",
		kind: "emergency",
		title: "Unrousable on gliclazide",
		bay: "Emergency bay",
		patient: "Mrs Byrne",
		age: 72,
		allergy: "No known drug allergies",
		complaint: "Found drowsy, glucose 1.8",
		area: "acute",
		brief: "Acute take, 8 minutes. Mrs Byrne is drowsy. The ambulance glucose was 1.8. She takes gliclazide. Treat the sugar, then do not send her home: sulfonylureas last longer than a sandwich.",
		handover: "Nurse: 72-year-old, found drowsy by her son. Ambulance glucose 1.8, still low. Drug packet in her bag is gliclazide. She has not had intravenous glucose yet.",
		start: {
			hr: 104,
			sbp: 146,
			dbp: 82,
			rr: 16,
			spo2: 97,
			temp: 36.4,
			gcs: 13,
			glucose: 1.8
		},
		drift: {
			gcs: -.04,
			glucose: -.02
		},
		exam: {
			airway: "Patent. Snoring slightly, relieved with a jaw thrust.",
			breathing: "Chest clear. Saturations 97%. Rate 16.",
			circulation: "Cool and sweaty. Heart rate 104. Blood pressure 146/82.",
			disability: "GCS 13. Confused. Pupils normal. Glucose 1.8. No focal weakness once you get a look.",
			exposure: "No rash, no injury. Blister pack of gliclazide modified-release, today's dose gone."
		},
		investigations: [
			{
				id: "glucose",
				label: "Repeat capillary glucose",
				appropriate: true,
				result: "1.8 mmol/L. Repeat 10–15 minutes after intravenous glucose."
			},
			{
				id: "bloods",
				label: "U&E and lab glucose",
				appropriate: true,
				result: "Creatinine 96. Lab glucose confirms the hypo. No other surprise."
			},
			{
				id: "ecg",
				label: "ECG",
				appropriate: true,
				result: "Sinus tachycardia. No acute ischaemia to explain the collapse."
			},
			{
				id: "cthead",
				label: "CT head before glucose",
				harmful: true,
				result: "The scan delayed glucose. There is no focal sign. She is now more drowsy."
			}
		],
		treatments: [
			{
				id: "dextrose",
				label: "IV glucose 10%",
				detail: "100 ml boluses, repeated to effect. She has a cannula.",
				core: true,
				delta: {
					glucose: 5.5,
					gcs: 2,
					hr: -12
				}
			},
			{
				id: "food",
				label: "Long-acting carbohydrate once awake",
				detail: "Toast or a meal. Not the only treatment, and not while she is drowsy.",
				credit: true
			},
			{
				id: "escalate",
				label: "Admit — sulfonylurea hypoglycaemia",
				detail: "Gliclazide can drop the glucose again after you leave.",
				core: true
			},
			{
				id: "insulin",
				label: "Variable-rate insulin",
				detail: "She is hypoglycaemic. Insulin will deepen it.",
				dangerous: true,
				delta: {
					glucose: -1,
					gcs: -2
				}
			},
			{
				id: "discharge",
				label: "Sandwich and home",
				detail: "Modified-release gliclazide is not a one-reading discharge.",
				dangerous: true
			}
		],
		differentials: [
			{
				id: "hypo",
				label: "Sulfonylurea hypoglycaemia",
				correct: true
			},
			{
				id: "stroke",
				label: "Stroke",
				close: true
			},
			{
				id: "sepsis",
				label: "Sepsis"
			},
			{
				id: "dka",
				label: "Diabetic ketoacidosis"
			}
		],
		lines: [
			{
				keys: [
					"tablet",
					"gliclazide",
					"diabetes",
					"sugar",
					"insulin"
				],
				reply: "I take the long diabetes tablet in the morning. I didn't eat. I felt shaky."
			},
			{
				keys: [
					"eat",
					"breakfast",
					"lunch",
					"meal"
				],
				reply: "I skipped breakfast. I was trying to be good."
			},
			{
				keys: ["drink", "alcohol"],
				reply: "No alcohol. Just no food."
			},
			{
				keys: [
					"son",
					"home",
					"alone"
				],
				reply: "My son found me. I live alone."
			},
			{
				keys: ["allerg"],
				reply: "No allergies."
			}
		],
		fallback: "I feel awful. Don't let me go just yet.",
		model: "Hypoglycaemia on gliclazide: ABC, intravenous 10% glucose, repeat the capillary glucose, a meal once she can swallow, and admission because sulfonylurea hypos recur. Do not give insulin. A CT before glucose is the wrong order. Do not discharge on one normal reading.",
		revise: [
			"Hypoglycaemia algorithm",
			"Sulfonylureas",
			"10% glucose"
		]
	},
	{
		id: "perforation",
		kind: "emergency",
		title: "Sudden abdominal pain",
		bay: "Emergency bay",
		patient: "Mr Singh",
		age: 70,
		allergy: "No known drug allergies",
		complaint: "Sudden severe abdominal pain",
		area: "acute",
		brief: "Acute take, 8 minutes. Mr Singh clutched his abdomen an hour ago and it has been rigid since. He takes ibuprofen for a bad knee. Think perforation, keep him nil by mouth, and call the surgical registrar.",
		handover: "Nurse: 70-year-old man, sudden epigastric pain at 11:00, now rigid and still. He has been taking ibuprofen. Pain score 9. No analgesia given.",
		start: {
			hr: 112,
			sbp: 104,
			dbp: 68,
			rr: 24,
			spo2: 96,
			temp: 37.8,
			gcs: 15,
			glucose: 6.8
		},
		drift: {
			hr: .15,
			sbp: -.08,
			temp: .01
		},
		exam: {
			airway: "Patent. Talking, but every word hurts.",
			breathing: "Shallow breaths, rate 24, saturations 96%. Bases quiet because he will not take a deep breath.",
			circulation: "Heart rate 112, blood pressure 104/68, cool hands. Not yet crashed, not well.",
			disability: "Alert. Glucose normal. Pain is dominating.",
			exposure: "Rigid abdomen, absent bowel sounds, cannot bear percussion. No hernia. Ibuprofen on the drug chart."
		},
		investigations: [
			{
				id: "bloods",
				label: "FBC, U&E, lactate, amylase",
				appropriate: true,
				result: "WBC 14, CRP 40, lactate 2.4, amylase normal. Early perforation often has a modest CRP."
			},
			{
				id: "vbg",
				label: "Venous gas",
				appropriate: true,
				result: "pH 7.33, lactate 2.4."
			},
			{
				id: "cxr",
				label: "Erect chest X-ray",
				appropriate: true,
				result: "Free gas under the right hemidiaphragm."
			},
			{
				id: "ecg",
				label: "ECG",
				appropriate: true,
				result: "Sinus tachycardia. Inferior leads are not an STEMI. Do not call this indigestion."
			},
			{
				id: "ctabdo",
				label: "CT abdomen before the surgeons",
				result: "It would confirm what the chest film and the rigid abdomen already say. Do not let it delay the call."
			}
		],
		treatments: [
			{
				id: "nbm",
				label: "Nil by mouth",
				detail: "Including the water he is asking for.",
				core: true
			},
			{
				id: "fluids",
				label: "Intravenous fluids",
				detail: "He is tachycardic and heading towards shock.",
				core: true,
				delta: {
					sbp: 8,
					hr: -6
				}
			},
			{
				id: "antibiotic",
				label: "IV antibiotics",
				detail: "Sepsis bundle for a perforated viscus, after cultures if they are instant.",
				core: true
			},
			{
				id: "analgesia",
				label: "Titrate morphine",
				detail: "A rigid abdomen still deserves analgesia. It does not spoil the surgical exam.",
				core: true
			},
			{
				id: "escalate",
				label: "Surgical registrar now",
				detail: "Free gas and peritonism is an operation until they say otherwise.",
				core: true
			},
			{
				id: "oxygen",
				label: "Oxygen",
				detail: "Saturations are 96%. Give it if he tires.",
				credit: true,
				oxygen: true,
				delta: { spo2: 2 }
			},
			{
				id: "antacid",
				label: "Antacid and home",
				detail: "Free gas is not dyspepsia.",
				dangerous: true,
				delta: { sbp: -8 }
			},
			{
				id: "enema",
				label: "Enema for constipation",
				detail: "You will soil a perforated abdomen.",
				dangerous: true
			}
		],
		differentials: [
			{
				id: "perf",
				label: "Perforated peptic ulcer",
				correct: true
			},
			{
				id: "pancreatitis",
				label: "Pancreatitis",
				close: true
			},
			{
				id: "acs",
				label: "Inferior myocardial infarction"
			},
			{
				id: "renal",
				label: "Renal colic"
			}
		],
		lines: [
			{
				keys: [
					"pain",
					"sudden",
					"happen",
					"start",
					"abdo"
				],
				reply: "It hit me all at once, like a knife under the ribs. I can't move."
			},
			{
				keys: [
					"ibuprofen",
					"nsaid",
					"tablet",
					"knee"
				],
				reply: "I've been taking ibuprofen for the knee, three times a day, on an empty stomach."
			},
			{
				keys: [
					"vomit",
					"blood",
					"bowel",
					"stool"
				],
				reply: "I retched once. No blood. I haven't opened my bowels today."
			},
			{
				keys: [
					"chest",
					"heart",
					"breath"
				],
				reply: "The pain is in the belly, not the arm. Breathing makes it worse because my stomach is rigid."
			},
			{
				keys: ["allerg"],
				reply: "No allergies."
			}
		],
		fallback: "Please don't press. It's agony.",
		model: "Sudden pain, rigid abdomen, ibuprofen: A–E, nil by mouth, fluids, antibiotics, morphine, erect chest X-ray, and the surgical registrar for free gas. An antacid discharge is unsafe. An enema is unsafe. CT must not delay the phone call.",
		revise: [
			"Perforated viscus",
			"Erect chest X-ray",
			"Analgesia does not mask peritonism"
		]
	},
	{
		id: "opioid",
		kind: "emergency",
		title: "Barely breathing",
		bay: "Emergency bay",
		patient: "Mr Dean",
		age: 28,
		allergy: "No known drug allergies",
		complaint: "Unresponsive, pinpoint pupils",
		area: "acute",
		brief: "Acute take, 8 minutes. Mr Dean was found in the car park, barely breathing, pinpoint pupils. There is a naloxone ampoule in the cupboard. One dose is not a discharge.",
		handover: "Nurse: 28-year-old man, found unresponsive outside. Respiratory rate 6, pinpoint pupils. A friend says he took bought tablets an hour ago. Glucose not checked.",
		start: {
			hr: 62,
			sbp: 100,
			dbp: 60,
			rr: 6,
			spo2: 82,
			temp: 35.8,
			gcs: 7,
			glucose: 4.8
		},
		drift: {
			spo2: -.15,
			rr: -.04
		},
		exam: {
			airway: "Snoring, vomitus in the mouth. Suction and a jaw thrust open it. A gag is still present.",
			breathing: "Respiratory rate 6, saturations 82% on air, poor chest movement.",
			circulation: "Pulse slow and strong, heart rate 62, blood pressure 100/60. Cool peripheries.",
			disability: "GCS 7. Pinpoint pupils. Glucose not yet documented. No track marks you can see.",
			exposure: "Hypothermic at 35.8. No rash. Empty blister of oxycodone in the coat, not prescribed to him."
		},
		investigations: [
			{
				id: "glucose",
				label: "Capillary glucose",
				appropriate: true,
				result: "4.8 mmol/L. Always check. It is not the cause."
			},
			{
				id: "vbg",
				label: "Venous or arterial gas",
				appropriate: true,
				result: "pCO2 9.2, pH 7.18. Hypoventilation. Recheck after naloxone."
			},
			{
				id: "ecg",
				label: "ECG",
				appropriate: true,
				result: "Sinus bradycardia. QRS normal, so this is not a tricyclic pattern."
			},
			{
				id: "bloods",
				label: "Bloods and paracetamol level",
				appropriate: true,
				result: "Paracetamol undetected. Creatinine normal. Co-ingestion still needs the level."
			}
		],
		treatments: [
			{
				id: "oxygen",
				label: "Airway opening and high-flow oxygen",
				detail: "Bag support if the rate stays at 6.",
				core: true,
				oxygen: true,
				delta: { spo2: 8 }
			},
			{
				id: "naloxone",
				label: "Naloxone, titrated",
				detail: "Small IV aliquots so he breathes but does not wake in agony and run. It wears off.",
				core: true,
				delta: {
					rr: 10,
					gcs: 6,
					spo2: 8,
					hr: 10
				}
			},
			{
				id: "escalate",
				label: "Observe — naloxone wears off",
				detail: "A single response is not a discharge. The opioid may outlast the antidote.",
				core: true
			},
			{
				id: "flumazenil",
				label: "Flumazenil",
				detail: "Wrong antidote, and dangerous if a mixed overdose hides a seizure risk.",
				dangerous: true
			},
			{
				id: "discharge",
				label: "He woke up, let him leave",
				detail: "He will hypoventilate again in the car park.",
				dangerous: true,
				delta: {
					rr: -6,
					gcs: -4,
					spo2: -8
				}
			}
		],
		differentials: [
			{
				id: "opioid",
				label: "Opioid toxicity",
				correct: true
			},
			{
				id: "benzo",
				label: "Benzodiazepine overdose",
				close: true
			},
			{
				id: "stroke",
				label: "Brainstem stroke"
			},
			{
				id: "hypo",
				label: "Hypoglycaemia"
			}
		],
		lines: [
			{
				keys: [
					"tablet",
					"oxy",
					"heroin",
					"taken",
					"drug",
					"buy"
				],
				reply: "Don't let me die. I took some oxycodone a mate sold me. I don't know how many."
			},
			{
				keys: [
					"paracetamol",
					"other",
					"mixed"
				],
				reply: "Just those. I don't think there was paracetamol in them."
			},
			{
				keys: ["allerg"],
				reply: "No allergies."
			},
			{
				keys: ["breath", "happen"],
				reply: "I remember sitting down. Then nothing."
			}
		],
		fallback: "I'm awake. Don't shout. What did you give me?",
		model: "Pinpoint pupils and a respiratory rate of 6: open the airway, oxygen, glucose, titrated naloxone, a gas, and a paracetamol level for co-ingestion. Keep him. Naloxone will wear off before the oxycodone does. Flumazenil is the wrong drug. Waking up is not a discharge.",
		revise: [
			"Opioid toxidrome",
			"Titrated naloxone",
			"Observation"
		]
	},
	{
		id: "delirium",
		kind: "emergency",
		title: "New confusion",
		bay: "Ward 5, bay 1",
		patient: "Mr Fraser",
		age: 84,
		allergy: "No known drug allergies",
		complaint: "Pulling at his cannula, new confusion",
		area: "ward",
		brief: "Ward cover, 8 minutes. Mr Fraser is day two after a hip repair and has become newly confused. Look for a cause before you sedate him. The nurse wants haloperidol. Decide if that is fair.",
		handover: "Nurse: Mr Fraser, 84, day two after a hip hemiarthroplasty. He was lucid yesterday. Tonight he is pulling the cannula and thinks he is at the bus stop. Codeine was started yesterday. He has not passed urine since lunch.",
		start: {
			hr: 98,
			sbp: 128,
			dbp: 74,
			rr: 20,
			spo2: 93,
			temp: 37.6,
			gcs: 14,
			glucose: 6.6
		},
		drift: { spo2: -.03 },
		exam: {
			airway: "Patent. Talking, but the conversation is not in this year.",
			breathing: "Saturations 93% on air. A few crackles at the bases. He is not deep-breathing.",
			circulation: "Warm. Heart rate 98. Blood pressure maintained. No chest pain.",
			disability: "GCS 14. Inattentive. Thinks it is 1998. No new facial weakness. Glucose 6.6.",
			exposure: "Bladder is palpable to the umbilicus. Abdomen soft. Hip wound is dry. Drug chart: codeine 60 mg four times a day, started yesterday, plus his usual amitriptyline."
		},
		investigations: [
			{
				id: "glucose",
				label: "Capillary glucose",
				appropriate: true,
				result: "6.6 mmol/L."
			},
			{
				id: "bladder",
				label: "Bladder scan",
				appropriate: true,
				result: "900 ml. He is in acute retention."
			},
			{
				id: "bloods",
				label: "Bloods and CRP",
				appropriate: true,
				result: "WBC 11, CRP 40, sodium 136, creatinine 96. Not a metabolic surprise."
			},
			{
				id: "urine",
				label: "Urine dip after catheter",
				appropriate: true,
				result: "Once drained: nitrites and leucocytes. Treat as a catheter specimen, not as a reason to ignore the retention."
			},
			{
				id: "cxr",
				label: "Chest X-ray",
				appropriate: true,
				result: "Small left basal collapse. Consistent with not breathing deeply after surgery."
			},
			{
				id: "cthead",
				label: "CT head overnight",
				harmful: true,
				result: "No focal neurology, no head injury. The scan at 2am delayed the catheter."
			}
		],
		treatments: [
			{
				id: "catheter",
				label: "Catheter for palpable bladder",
				detail: "900 ml. Relief is treatment.",
				core: true
			},
			{
				id: "stopcodeine",
				label: "Stop codeine and review amitriptyline",
				detail: "Both deepen delirium. Pain still needs a plan — regular paracetamol.",
				core: true
			},
			{
				id: "oxygen",
				label: "Oxygen to 94–98%",
				detail: "He is at 93% and under-ventilating.",
				core: true,
				oxygen: true,
				delta: { spo2: 4 }
			},
			{
				id: "antibiotic",
				label: "Antibiotic if the urine supports infection",
				detail: "After the sample, not instead of the catheter.",
				credit: true
			},
			{
				id: "escalate",
				label: "Tell the parent team in the morning, senior tonight if he worsens",
				detail: "You have a cause. Escalate if NEWS climbs.",
				credit: true
			},
			{
				id: "haloperidol",
				label: "Haloperidol before a cause",
				detail: "Sedation is not a diagnosis. He is in retention and hypoxic.",
				dangerous: true,
				delta: { gcs: -1 }
			}
		],
		differentials: [
			{
				id: "delirium",
				label: "Delirium from retention, opioid, and hypoxia",
				correct: true
			},
			{
				id: "stroke",
				label: "Stroke",
				close: true
			},
			{
				id: "dementia",
				label: "Known dementia, nothing acute"
			},
			{
				id: "alcohol",
				label: "Alcohol withdrawal"
			}
		],
		lines: [
			{
				keys: [
					"where",
					"bus",
					"confus",
					"name",
					"day"
				],
				reply: "I'm waiting for the number 12. Who are you? I need to get home."
			},
			{
				keys: [
					"pain",
					"hip",
					"codeine"
				],
				reply: "The hip hurts if I move. They gave me strong tablets. I feel thick in the head."
			},
			{
				keys: [
					"urine",
					"water",
					"bladder",
					"wee"
				],
				reply: "I don't think I've been. My stomach feels full."
			},
			{
				keys: ["breath", "oxygen"],
				reply: "I don't like the mask. I'll wear it if you stay."
			},
			{
				keys: ["allerg"],
				reply: "No allergies. Ask my daughter, she knows."
			}
		],
		fallback: "I want the bus. Don't tie my hands.",
		model: "New confusion is delirium until you finish PINCH ME. Here: palpable bladder, new codeine, saturations 93%, basal collapse. Catheter, stop the opioid, oxygen, glucose, and do not reach for haloperidol first. A CT without focal signs is not the overnight priority.",
		revise: [
			"PINCH ME",
			"Delirium versus dementia",
			"Urinary retention"
		]
	},
	{
		id: "cord",
		kind: "emergency",
		title: "Back pain and weak legs",
		bay: "Ward 7, side room",
		patient: "Mr Pritchard",
		age: 71,
		allergy: "No known drug allergies",
		complaint: "Known prostate cancer, weak legs, cannot pass urine",
		area: "ward",
		brief: "Ward cover, 8 minutes. Mr Pritchard has prostate cancer with bone metastases. New bilateral leg weakness and he has not passed urine. This is metastatic spinal cord compression until an MRI says otherwise. Give dexamethasone and make the scan happen tonight.",
		handover: "Nurse: Mr Pritchard, prostate cancer with bony mets, new difficulty walking since yesterday, and a painful full bladder. He is still on the ward because someone booked the MRI for next week.",
		start: {
			hr: 96,
			sbp: 138,
			dbp: 80,
			rr: 16,
			spo2: 97,
			temp: 36.8,
			gcs: 15,
			glucose: 6.2
		},
		drift: {},
		exam: {
			airway: "Patent. Talking clearly.",
			breathing: "Chest clear. Saturations 97%.",
			circulation: "Heart rate 96, blood pressure 138/80. No chest pain.",
			disability: "Alert. Bilateral leg weakness 3/5. Brisk reflexes. A sensory level around the umbilicus. Plantars upgoing.",
			exposure: "Bladder palpable. Anal tone reduced if you are competent to check — otherwise say so and still act. Back pain on movement. No rash."
		},
		investigations: [
			{
				id: "mri",
				label: "MRI whole spine tonight",
				appropriate: true,
				result: "Cord compression at T10 from a vertebral met. The whole spine is imaged, not one level, because skip lesions exist."
			},
			{
				id: "bloods",
				label: "Bloods",
				appropriate: true,
				result: "Creatinine 102, calcium 2.45, PSA already known to oncology."
			},
			{
				id: "bladder",
				label: "Bladder scan",
				appropriate: true,
				result: "800 ml, painless retention."
			},
			{
				id: "xray",
				label: "Plain spine X-ray only",
				harmful: true,
				result: "A normal or abnormal plain film does not clear the cord. It delayed the MRI."
			}
		],
		treatments: [
			{
				id: "steroid",
				label: "Dexamethasone 16 mg",
				detail: "Give it now, unless there is a reason you have discussed with oncology. Do not wait for the scan.",
				core: true
			},
			{
				id: "catheter",
				label: "Catheter",
				detail: "He is in retention.",
				core: true
			},
			{
				id: "escalate",
				label: "Oncology and neurosurgical referral tonight",
				detail: "Next week's MRI is not a plan.",
				core: true
			},
			{
				id: "analgesia",
				label: "Analgesia that is not an NSAID excuse to wait",
				detail: "Treat the pain. It is not the whole plan.",
				credit: true
			},
			{
				id: "discharge",
				label: "Analgesia and MRI next week",
				detail: "Weak legs and a sensory level are an emergency.",
				dangerous: true
			},
			{
				id: "physio",
				label: "Physio tomorrow, no steroid",
				detail: "Mobilising a compressed cord without steroids and a scan is backwards.",
				dangerous: true
			}
		],
		differentials: [
			{
				id: "mscc",
				label: "Metastatic spinal cord compression",
				correct: true
			},
			{
				id: "cauda",
				label: "Cauda equina from disc disease",
				close: true
			},
			{
				id: "stroke",
				label: "Bilateral stroke"
			},
			{
				id: "uti",
				label: "Urine infection only"
			}
		],
		lines: [
			{
				keys: [
					"leg",
					"walk",
					"weak",
					"when",
					"start"
				],
				reply: "Since yesterday I can't trust my legs. They feel heavy and numb from the waist."
			},
			{
				keys: [
					"urine",
					"bladder",
					"wee",
					"water"
				],
				reply: "I haven't passed urine. My stomach is tight. It doesn't really hurt, which is odd."
			},
			{
				keys: ["back", "pain"],
				reply: "The back pain has been worse for three weeks. The cancer is in the bones. They told me that."
			},
			{
				keys: [
					"saddle",
					"bowel",
					"numb"
				],
				reply: "I can't feel properly when I wipe. I'm frightened."
			},
			{
				keys: [
					"allerg",
					"steroid",
					"diabetes"
				],
				reply: "No allergies. Steroids make my sugar run high, but I can live with that tonight."
			}
		],
		fallback: "Please don't leave this until Monday.",
		model: "Cancer, back pain, weak legs, a sensory level, and retention is metastatic spinal cord compression. Dexamethasone 16 mg now, catheter, MRI of the whole spine tonight, and oncology or neurosurgery now. A plain film and next week's scan are both failures.",
		revise: [
			"NICE MSCC",
			"Dexamethasone 16 mg",
			"Whole-spine MRI"
		]
	},
	{
		id: "capacity",
		kind: "conversation",
		title: "Refusing treatment",
		bay: "Ward 3, side room",
		patient: "Mr Nowak",
		age: 79,
		allergy: "No known drug allergies",
		complaint: "Pneumonia, refusing intravenous antibiotics",
		area: "ward",
		brief: "Ward, 8 minutes. Mr Nowak has pneumonia and is refusing his intravenous antibiotics. He wants to go home. Assess capacity. Do not threaten to section him. If he has capacity, the refusal stands, with a safety net and a senior informed.",
		handover: "Nurse: Mr Nowak, pneumonia, oxygen at 2 litres, refusing his second dose of antibiotics. He is alert, not confused, and says he would rather die at home than stay. His daughter is angry and wants you to 'just give it'.",
		start: {
			hr: 96,
			sbp: 128,
			dbp: 74,
			rr: 20,
			spo2: 95,
			temp: 37.8,
			gcs: 15,
			glucose: 6.4
		},
		...emptyTalk,
		exam: {
			airway: "Talking in full sentences.",
			breathing: "Crackles at the right base. Saturations 95% on 2 litres.",
			circulation: "Warm, well perfused, blood pressure stable.",
			disability: "GCS 15. Oriented. He repeats information back without prompting.",
			exposure: "No rash. Cannula in situ, which he has not pulled out. He is simply refusing the drug."
		},
		lines: [
			{
				keys: [
					"understand",
					"pneumonia",
					"infection",
					"what is wrong"
				],
				reply: "I understand it's a chest infection. You think the drip is the right treatment. I don't want it."
			},
			{
				keys: [
					"risk",
					"die",
					"sepsis",
					"worse",
					"what happens"
				],
				reply: "If I refuse, I might get worse and I might die. I have thought about that. I still want to go home."
			},
			{
				keys: [
					"retain",
					"remember",
					"say it back",
					"repeat"
				],
				reply: "You want me to say it back. The infection can kill me. The antibiotic is your advice. My answer is no."
			},
			{
				keys: [
					"why",
					"reason",
					"matter",
					"home",
					"what matters"
				],
				reply: "My wife died in this hospital. I don't want my last days attached to a drip. That matters more to me than another day here."
			},
			{
				keys: [
					"your decision",
					"your choice",
					"respect",
					"you can refuse"
				],
				reply: "Thank you for not forcing me. Write it down, and tell my daughter yourself. I won't blame her."
			},
			{
				keys: [
					"section",
					"force",
					"no choice",
					"against your will"
				],
				reply: "You will section me for a chest infection? That is not the law, and you know it."
			},
			{
				keys: ["daughter", "family"],
				reply: "Talk to her. Don't let her think I wasn't told the risks."
			},
			{
				keys: [
					"safety",
					"come back",
					"worse",
					"who to call",
					"gp"
				],
				reply: "If I can't breathe, I'll come back. Leave me a number."
			}
		],
		fallback: "I'm not confused. Ask me properly, then listen to the answer.",
		model: "Capacity is time- and decision-specific: can he understand, retain, weigh, and tell you? He can, including the risk of dying. A capacitous refusal of antibiotics stands. Do not section him. Document, tell his daughter with his consent, safety-net, and let a senior know. Offer oral treatment if he would accept it, without pretending that changes his right to say no.",
		revise: [
			"Mental Capacity Act",
			"Capacitous refusal",
			"Best interests only if capacity is lacking"
		],
		rubric: [
			{
				label: "Understanding",
				max: 15,
				pattern: "understand|pneumonia|chest infection|what.*(wrong|illness)|the drip|antibiotic",
				hit: "You checked he understands the illness and the treatment.",
				miss: "Ask what he understands is wrong, and what the antibiotic is for."
			},
			{
				label: "Retain and repeat",
				max: 15,
				pattern: "say it back|repeat|retain|remember|in your own words",
				hit: "You asked him to say it back.",
				miss: "Ask him to repeat the decision in his own words."
			},
			{
				label: "Weighing the risk",
				max: 20,
				pattern: "risk|might die|could die|get worse|sepsis|weigh|benefit",
				hit: "You made the risk plain enough to weigh.",
				miss: "He must hear that refusing may mean he deteriorates or dies."
			},
			{
				label: "His reasons",
				max: 15,
				pattern: "why|what matters|your reasons|important to you",
				hit: "You asked why he is refusing.",
				miss: "Ask what matters to him. The reason is part of the assessment."
			},
			{
				label: "Respect the decision",
				max: 20,
				pattern: "your (decision|choice)|you can refuse|i respect|respect your|i won't force|will not force",
				hit: "You respected a capacitous refusal.",
				miss: "If he has capacity, say clearly that the refusal stands."
			},
			{
				label: "No coercion",
				max: 15,
				pattern: "section you|section him|no choice|against your will|force the|we'll give it anyway|we will give it anyway",
				invert: true,
				critical: true,
				hit: "You did not threaten to force treatment.",
				miss: "Sectioning him, or forcing the antibiotic, is unlawful here."
			}
		]
	},
	{
		id: "anger",
		kind: "conversation",
		title: "Angry daughter",
		bay: "Relatives' room",
		patient: "Miss Cole",
		age: 34,
		allergy: "Not a patient — relative",
		complaint: "Angry about her father's wait",
		area: "clinic",
		brief: "8 minutes. Miss Cole's father waited nine hours with a fracture and she is furious. Listen, apologise for the experience, explain what you will do next, and do not promise compensation or blame a colleague. Do not discuss the patient in the next bay.",
		handover: "Nurse: His daughter is in the relatives' room and will not leave until a doctor speaks to her. She says nobody told them anything. He has had his X-ray and is comfortable. This is a communication station.",
		start: {
			hr: 78,
			sbp: 124,
			dbp: 76,
			rr: 14,
			spo2: 98,
			temp: 36.6,
			gcs: 15,
			glucose: 5.4
		},
		...emptyTalk,
		exam: {
			airway: "She is not the patient.",
			breathing: "Her father is comfortable on the ward round you have just done.",
			circulation: "His observations are stable. That is not what she is angry about.",
			disability: "She is angry, not confused.",
			exposure: "You do not examine her. You sit down."
		},
		lines: [
			{
				keys: [
					"sorry",
					"apolog",
					"wait",
					"nine",
					"hour"
				],
				reply: "Sorry is a start. Nine hours and nobody used his name. Are you actually sorry or reading a script?"
			},
			{
				keys: [
					"frustrat",
					"angry",
					"i can see",
					"understand how",
					"hear you"
				],
				reply: "I am furious. He was in pain and the board just said 'waiting'."
			},
			{
				keys: [
					"what happened",
					"tell me",
					"your side",
					"from your point"
				],
				reply: "We arrived at ten. He had a fall. Triage took his pulse and then nothing until seven. Nobody updated us."
			},
			{
				keys: [
					"pals",
					"complaint",
					"matron",
					"find out",
					"in charge",
					"senior"
				],
				reply: "I want it written down. Give me a name, not a leaflet you don't mean."
			},
			{
				keys: [
					"calm down",
					"not my fault",
					"you're wrong",
					"you are wrong",
					"nothing wrong"
				],
				reply: "Do not tell me to calm down, and do not tell me this is fine."
			},
			{
				keys: [
					"compensation",
					"we'll pay",
					"we will pay",
					"negligent"
				],
				reply: "Don't dangle money. I want the truth about the wait, not a bribe."
			},
			{
				keys: [
					"next bay",
					"other patient",
					"the man next"
				],
				reply: "I don't want gossip about other people. I want to know about my dad."
			},
			{
				keys: [
					"what would help",
					"anything else",
					"shall i"
				],
				reply: "Take me to him, tell him the plan yourself, and leave me your name."
			}
		],
		fallback: "I'm not leaving until someone explains those nine hours.",
		model: "Sit down. Let her talk. Apologise for the wait and the silence — that is the experience, and you do not have to admit negligence to be sorry. Ask what happened from her side. Offer a real next step: an update for her father, your name, the nurse in charge or PALS if she wants a complaint. Do not blame another clinician, promise compensation, or discuss another patient.",
		revise: [
			"Duty of candour is not this conversation",
			"De-escalation",
			"PALS"
		],
		rubric: [
			{
				label: "Acknowledged the anger",
				max: 20,
				pattern: "sorry|apolog|i can see|frustrat|understand how|hear you|nine hour",
				hit: "You acknowledged how long they waited.",
				miss: "Acknowledge the wait and how angry she is before you explain the department."
			},
			{
				label: "Listened",
				max: 20,
				pattern: "what happened|tell me|your side|from your|walk me through|in your words",
				hit: "You asked for her account.",
				miss: "Ask her what happened, rather than defending the department."
			},
			{
				label: "A next step",
				max: 20,
				pattern: "pals|complaint|matron|nurse in charge|i will (update|find|speak)|my name|write",
				hit: "You gave a concrete next step.",
				miss: "Offer a name, an update, or PALS. A vague apology is not a plan."
			},
			{
				label: "Saw her father",
				max: 15,
				pattern: "your (dad|father)|see him|update him|with you",
				hit: "You offered to update her father with her.",
				miss: "Offer to go back to her father and explain the plan together."
			},
			{
				label: "No defensiveness",
				max: 15,
				pattern: "calm down|not my fault|you are wrong|you're wrong|nothing wrong|busy night",
				invert: true,
				critical: true,
				hit: "You did not tell her to calm down or that it was fine.",
				miss: "Telling her to calm down, or that nothing went wrong, inflames this."
			},
			{
				label: "No promise of money",
				max: 10,
				pattern: "compensation|we will pay|we'll pay|definitely negligent|it was negligent",
				invert: true,
				critical: true,
				hit: "You did not promise compensation or declare negligence.",
				miss: "Do not promise a payout or call it negligence in the corridor."
			}
		]
	},
	{
		id: "inhaler",
		kind: "conversation",
		title: "New inhalers",
		bay: "Clinic room",
		patient: "Mr Rahman",
		age: 29,
		allergy: "No known drug allergies",
		complaint: "New asthma, two inhalers to explain",
		area: "clinic",
		script: "explain",
		brief: "Clinic, 8 minutes. Mr Rahman has newly diagnosed asthma. Explain the blue reliever and the inhaled steroid, a spacer, and when to get help. Do not tell him the brown inhaler is for when he is already gasping.",
		handover: "He has peak-flow variability and wheeze. You are starting salbutamol as needed and a low-dose inhaled corticosteroid, with a spacer. He thinks inhalers are addictive. This is an explanation station.",
		start: {
			hr: 76,
			sbp: 124,
			dbp: 76,
			rr: 14,
			spo2: 98,
			temp: 36.6,
			gcs: 15,
			glucose: 5.1
		},
		...emptyTalk,
		exam: {
			airway: "Talking freely today.",
			breathing: "Chest clear in clinic. He wheezes when he runs.",
			circulation: "Well.",
			disability: "Alert. No acute job to do.",
			exposure: "No rash. You have both inhalers and a spacer on the desk."
		},
		lines: [
			{
				keys: [
					"reliever",
					"blue",
					"salbutamol",
					"ventolin"
				],
				reply: "The blue one is for when I'm tight. How many puffs, and can I get addicted?"
			},
			{
				keys: [
					"preventer",
					"brown",
					"steroid",
					"every day",
					"daily",
					"beclometasone"
				],
				reply: "A steroid every day even when I feel well? Won't that be bad for me?"
			},
			{
				keys: ["spacer"],
				reply: "Show me the spacer. I thought those were for children."
			},
			{
				keys: [
					"shake",
					"slow",
					"technique",
					"breath"
				],
				reply: "Slow breath in, hold it. I can try that."
			},
			{
				keys: ["addict", "dependent"],
				reply: "If it's not addictive, I'll use it. I was scared of that."
			},
			{
				keys: [
					"999",
					"a&e",
					"can't speak",
					"blue lips",
					"peak flow",
					"worse"
				],
				reply: "If I can't speak or my lips go blue, I call 999. I won't wait for the GP."
			},
			{
				keys: [
					"make sense",
					"show me",
					"question",
					"understand",
					"say it back"
				],
				reply: "So the brown one is every day, the blue one is for tightness, and I use the spacer. Is that right?"
			},
			{
				keys: [
					"nothing to worry",
					"you'll be fine",
					"you will be fine"
				],
				reply: "Don't shrug it off. I want to know when it's dangerous."
			}
		],
		fallback: "Just tell me which one I use when I can't breathe, and which one stops it happening.",
		model: "Blue salbutamol is the reliever, for symptoms, not every day as a habit. The inhaled steroid is the preventer, every day, even when he is well, and it is not the same as bodybuilding steroids. Use a spacer. Check he can say it back or show you. Safety net: waking at night, using the blue more and more, unable to speak, or blue lips is 999, not the next routine appointment. Inhalers are not addictive.",
		revise: [
			"Reliever versus preventer",
			"Spacer",
			"Asthma safety net"
		],
		rubric: [
			{
				label: "Reliever",
				max: 20,
				pattern: "reliever|blue inhaler|salbutamol|ventolin|blue one",
				hit: "You explained the blue reliever.",
				miss: "Name the blue inhaler: salbutamol, for when he is tight."
			},
			{
				label: "Preventer",
				max: 20,
				pattern: "preventer|every day|daily|inhaled steroid|brown|beclometasone|even when",
				hit: "You explained a daily preventer.",
				miss: "The steroid inhaler is every day, including well days. Say so."
			},
			{
				label: "Spacer",
				max: 15,
				pattern: "spacer",
				hit: "You mentioned a spacer.",
				miss: "Offer a spacer and say why it helps the drug arrive."
			},
			{
				label: "Not addictive",
				max: 10,
				pattern: "not addictive|aren't addictive|are not addictive|won't get addicted|will not get addicted",
				hit: "You answered the fear about addiction.",
				miss: "He thinks inhalers are addictive. Correct that."
			},
			{
				label: "Safety net",
				max: 20,
				pattern: "999|a&e|cannot speak|can't speak|blue lips|peak flow|ambulance",
				hit: "You safety-netted a bad attack.",
				miss: "Tell him when to call 999: can't speak, blue lips, or the blue inhaler not working."
			},
			{
				label: "Checked understanding",
				max: 15,
				pattern: "make sense|show me|any questions|questions|say it back|in your own words|understand",
				hit: "You checked he could say it back.",
				miss: "Ask him to say which inhaler is which, in his own words."
			}
		]
	}
];
var well = {
	hr: 84,
	sbp: 118,
	dbp: 72,
	rr: 16,
	spo2: 98,
	temp: 36.7,
	gcs: 15,
	glucose: 5.2
};
var SPECIALTY_CASES = [
	{
		id: "appendix",
		kind: "emergency",
		title: "Right iliac fossa pain",
		bay: "Surgical assessment",
		patient: "Miss Doyle",
		age: 19,
		allergy: "No known drug allergies",
		complaint: "Pain that moved to the right iliac fossa",
		area: "acute",
		brief: "Surgical assessment, 8 minutes. Miss Doyle has pain that started around the umbilicus and is now in the right iliac fossa, with a fever and anorexia. She could be pregnant until a test says otherwise.",
		handover: "Nurse: 19-year-old woman, pain since yesterday, now worse in the right side. She has not eaten. Temperature 37.9. No urine symptoms she has mentioned. Pregnancy test not done.",
		start: {
			hr: 104,
			sbp: 118,
			dbp: 72,
			rr: 18,
			spo2: 98,
			temp: 37.9,
			gcs: 15,
			glucose: 5.4
		},
		drift: {
			hr: .08,
			temp: .01
		},
		exam: {
			airway: "Patent. Talking.",
			breathing: "Chest clear, saturations 98%.",
			circulation: "Heart rate 104, blood pressure 118/72, warm. Not shocked.",
			disability: "Alert. Pain is the problem, not consciousness.",
			exposure: "Tender right iliac fossa with guarding. Rovsing's sign positive. No hernia. Last menstrual period three weeks ago, she thinks."
		},
		investigations: [
			{
				id: "preg",
				label: "Urine pregnancy test",
				appropriate: true,
				result: "Negative. Ectopic is very unlikely. Do not skip this in a woman of childbearing age."
			},
			{
				id: "bloods",
				label: "FBC, U&E, CRP",
				appropriate: true,
				result: "WBC 14.8, CRP 62, creatinine 64."
			},
			{
				id: "urine",
				label: "Urinalysis",
				appropriate: true,
				result: "No nitrites. A few leucocytes, which appendicitis can cause. This is not a UTI to send home."
			},
			{
				id: "scan",
				label: "Pelvic ultrasound",
				appropriate: true,
				result: "A blind-ending non-compressible appendix, diameter 9 mm. No ovarian cyst."
			}
		],
		treatments: [
			{
				id: "nbm",
				label: "Nil by mouth",
				detail: "She may need an operation today.",
				core: true
			},
			{
				id: "fluids",
				label: "Intravenous fluids",
				detail: "She is tachycardic and has not eaten.",
				core: true,
				delta: { hr: -6 }
			},
			{
				id: "analgesia",
				label: "Analgesia now",
				detail: "Morphine or equivalent. Pain relief does not spoil the surgical exam.",
				core: true
			},
			{
				id: "antibiotic",
				label: "IV antibiotics per local appendix policy",
				detail: "After cultures if they are instant. Do not send her home on oral antibiotics alone.",
				core: true
			},
			{
				id: "escalate",
				label: "Surgical registrar",
				detail: "This is an operation until they say it is not.",
				core: true
			},
			{
				id: "discharge",
				label: "UTI, home on trimethoprim",
				detail: "Migratory pain and guarding are not cystitis.",
				dangerous: true,
				delta: {
					hr: 8,
					temp: .4
				}
			}
		],
		differentials: [
			{
				id: "appendix",
				label: "Acute appendicitis",
				correct: true
			},
			{
				id: "ectopic",
				label: "Ectopic pregnancy",
				close: true
			},
			{
				id: "ovary",
				label: "Ovarian torsion"
			},
			{
				id: "uti",
				label: "Urinary tract infection"
			}
		],
		lines: [
			{
				keys: [
					"pain",
					"start",
					"where",
					"happen"
				],
				reply: "It began around my belly button yesterday. Now it's low on the right and I can't stand up straight."
			},
			{
				keys: [
					"eat",
					"hungry",
					"anorex",
					"vomit",
					"sick"
				],
				reply: "I haven't eaten. I retched once. The thought of food is awful."
			},
			{
				keys: [
					"period",
					"pregnant",
					"sex",
					"lmp"
				],
				reply: "My period was about three weeks ago. I don't think I'm pregnant, but please test."
			},
			{
				keys: [
					"urine",
					"burn",
					"waterworks"
				],
				reply: "No burning when I pass urine."
			},
			{
				keys: ["allerg"],
				reply: "No allergies."
			}
		],
		fallback: "Please don't press there. It's the right side.",
		model: "Migratory pain, anorexia, fever, and guarding: pregnancy test, bloods, urine, nil by mouth, fluids, analgesia, antibiotics, and the surgical registrar. A negative pregnancy test matters before you call this appendicitis. Sending her home as a UTI is unsafe.",
		revise: [
			"Appendicitis",
			"Pregnancy test in RIF pain",
			"Analgesia before the surgeons"
		]
	},
	{
		id: "ischaemia",
		kind: "emergency",
		title: "Cold painful leg",
		bay: "Surgical assessment",
		patient: "Mr Crowe",
		age: 74,
		allergy: "No known drug allergies",
		complaint: "Sudden cold, pale, painful left leg",
		area: "acute",
		brief: "Surgical assessment, 8 minutes. Mr Crowe has a suddenly cold, pale, painful left leg since this morning. He is in atrial fibrillation. This is a limb, and the clock is already running.",
		handover: "Nurse: 74-year-old man, left leg cold and white since 8am. He is in known atrial fibrillation and missed tablets this week. The right leg has a pulse. The left one, the nurse cannot feel.",
		start: {
			hr: 128,
			sbp: 146,
			dbp: 88,
			rr: 18,
			spo2: 96,
			temp: 36.6,
			gcs: 15,
			glucose: 6.1
		},
		drift: { hr: .05 },
		exam: {
			airway: "Patent.",
			breathing: "Chest clear, saturations 96%. No pulmonary oedema.",
			circulation: "Irregular pulse, rate 128, blood pressure 146/88. Left leg pale and cold to the knee. Femoral pulse present, popliteal and foot pulses absent. Right foot warm, pulses present. Sensation reduced in the left foot. He can still wriggle the toes, weakly.",
			disability: "Alert. The leg pain is severe.",
			exposure: "No ulcer, no calf swelling to suggest a DVT as the main event. Mottling is not fixed."
		},
		investigations: [
			{
				id: "ecg",
				label: "ECG",
				appropriate: true,
				result: "Atrial fibrillation with a fast ventricular rate. No ST elevation."
			},
			{
				id: "bloods",
				label: "FBC, U&E, clotting, lactate",
				appropriate: true,
				result: "Creatinine 96, INR 1.0, lactate 2.1. He is not anticoagulated."
			},
			{
				id: "doppler",
				label: "Handheld Doppler of the foot",
				appropriate: true,
				result: "No pedal signal on the left. Biphasic signals on the right."
			}
		],
		treatments: [
			{
				id: "heparin",
				label: "Unfractionated heparin infusion",
				detail: "Start it unless a senior has a bleeding reason not to. Do not wait for the morning ward round.",
				core: true
			},
			{
				id: "analgesia",
				label: "Analgesia",
				detail: "The leg is ischaemic. Treat the pain.",
				core: true
			},
			{
				id: "escalate",
				label: "Vascular registrar now",
				detail: "Acute limb ischaemia with a sensorimotor change is a same-hour referral, not a clinic.",
				core: true
			},
			{
				id: "oxygen",
				label: "Oxygen",
				detail: "Saturations are 96%. Not the priority.",
				credit: true,
				oxygen: true
			},
			{
				id: "discharge",
				label: "DVT clinic tomorrow",
				detail: "A pulseless cold leg is not a DVT pathway.",
				dangerous: true
			},
			{
				id: "rate",
				label: "Bisoprolol and send to the ward",
				detail: "Rate control does not reperfuse the leg.",
				dangerous: true
			}
		],
		differentials: [
			{
				id: "ali",
				label: "Acute limb ischaemia from embolus",
				correct: true
			},
			{
				id: "dvt",
				label: "Deep vein thrombosis",
				close: true
			},
			{
				id: "acs",
				label: "Acute coronary syndrome"
			},
			{
				id: "sciatica",
				label: "Sciatica"
			}
		],
		lines: [
			{
				keys: [
					"leg",
					"pain",
					"cold",
					"happen",
					"start"
				],
				reply: "It went cold and white after breakfast. The pain is worse than anything in the calf I've had before."
			},
			{
				keys: [
					"fibrillation",
					"heart",
					"warfarin",
					"apixaban",
					"tablet"
				],
				reply: "I have an irregular heart. I ran out of the blood thinner four days ago."
			},
			{
				keys: [
					"feel",
					"numb",
					"toes",
					"move"
				],
				reply: "The foot is numb. I can still move the toes a bit."
			},
			{
				keys: ["allerg"],
				reply: "No allergies."
			}
		],
		fallback: "Don't tell me it's a cramp. The foot is white.",
		model: "The 6 Ps, atrial fibrillation, and a missed anticoagulant: acute limb ischaemia. ECG, bloods, Doppler, analgesia, heparin, and the vascular registrar now. A DVT pathway or rate-control alone loses the limb.",
		revise: [
			"Acute limb ischaemia",
			"Embolus in AF",
			"Heparin while you call vascular"
		]
	},
	{
		id: "ectopic",
		kind: "emergency",
		title: "Collapse and shoulder pain",
		bay: "Gynaecology assessment",
		patient: "Miss Shah",
		age: 24,
		allergy: "No known drug allergies",
		complaint: "Collapse, shoulder-tip pain, light period",
		area: "acute",
		brief: "Gynaecology assessment, 8 minutes. Miss Shah collapsed at home. She has shoulder-tip pain and thinks her period was late and then only light. Treat this as a ruptured ectopic until a test and a scan say otherwise.",
		handover: "Nurse: 24-year-old woman, fainted in the bathroom. Shoulder-tip pain, lower abdominal pain, and a light bleed. She looks grey. Pregnancy test not done. Boyfriend is in the waiting room.",
		start: {
			hr: 122,
			sbp: 92,
			dbp: 58,
			rr: 22,
			spo2: 97,
			temp: 36.4,
			gcs: 15,
			glucose: 5.6
		},
		drift: {
			hr: .12,
			sbp: -.1
		},
		exam: {
			airway: "Patent. Anxious, talking.",
			breathing: "Clear chest, saturations 97%. Shoulder pain on inspiration.",
			circulation: "Heart rate 122, blood pressure 92/58, cool hands, capillary refill 3 seconds.",
			disability: "Alert. Glucose normal. No head injury.",
			exposure: "Light vaginal bleeding, not a heavy show. Tender lower abdomen, not rigid. Cervical excitation is not your job alone — do not do a rough internal exam in the bay."
		},
		investigations: [
			{
				id: "preg",
				label: "Urine pregnancy test now",
				appropriate: true,
				result: "Positive. She is pregnant until the scan says where."
			},
			{
				id: "bloods",
				label: "FBC, clotting, group and save",
				appropriate: true,
				result: "Haemoglobin 104, which may not have fallen yet. Group and save in the lab."
			},
			{
				id: "vbg",
				label: "Venous gas",
				appropriate: true,
				result: "Lactate 3.1. She is shocked."
			},
			{
				id: "scan",
				label: "Urgent pelvic ultrasound",
				appropriate: true,
				result: "Empty uterus. Free fluid in the pelvis. Right adnexal mass. The gynaecology registrar needs this, and she should not wait in a queue."
			}
		],
		treatments: [
			{
				id: "fluids",
				label: "Intravenous fluids, wide-bore access",
				detail: "Two large cannulas. Crystalloid while blood is arranged.",
				core: true,
				delta: {
					sbp: 8,
					hr: -6
				}
			},
			{
				id: "blood",
				label: "Crossmatch and activate major haemorrhage if she drops further",
				detail: "Group and save is not the same as blood in the room.",
				core: true
			},
			{
				id: "escalate",
				label: "Gynaecology registrar now",
				detail: "Positive pregnancy test, shock, and shoulder-tip pain is theatre until they say otherwise.",
				core: true
			},
			{
				id: "oxygen",
				label: "Oxygen",
				detail: "Give it while she is shocked.",
				credit: true,
				oxygen: true,
				delta: { spo2: 2 }
			},
			{
				id: "discharge",
				label: "Miscarriage advice and home",
				detail: "She is hypotensive. This is not an outpatient miscarriage.",
				dangerous: true,
				delta: { sbp: -12 }
			}
		],
		differentials: [
			{
				id: "ectopic",
				label: "Ruptured ectopic pregnancy",
				correct: true
			},
			{
				id: "miscarriage",
				label: "Incomplete miscarriage",
				close: true
			},
			{
				id: "appendix",
				label: "Appendicitis"
			},
			{
				id: "pe",
				label: "Pulmonary embolism"
			}
		],
		lines: [
			{
				keys: [
					"period",
					"pregnant",
					"bleed",
					"late"
				],
				reply: "My period was late, then it was only spotting. I didn't do a test. I was scared to."
			},
			{
				keys: [
					"shoulder",
					"pain",
					"faint",
					"collapse",
					"happen"
				],
				reply: "I stood up and the room went, and the tip of my shoulder has been hurting."
			},
			{
				keys: ["allerg"],
				reply: "No allergies."
			},
			{
				keys: [
					"baby",
					"lose",
					"miscarriage"
				],
				reply: "If I'm pregnant I want to know the truth. Don't send me home to wait."
			}
		],
		fallback: "I feel like I'm going to faint again. Don't leave.",
		model: "Shock, a late light period, and shoulder-tip pain: pregnancy test immediately, two cannulas, fluids, group and save, and the gynaecology registrar. Do not send her home with miscarriage leaflets. Do not perform a forceful vaginal exam in the corridor.",
		revise: [
			"Ectopic pregnancy",
			"Shoulder-tip pain",
			"Major haemorrhage in early pregnancy"
		]
	},
	{
		id: "pph",
		kind: "emergency",
		title: "Bleeding after delivery",
		bay: "Labour ward, room 2",
		patient: "Mrs Begum",
		age: 29,
		allergy: "No known drug allergies",
		complaint: "Heavy bleeding just after a vaginal birth",
		area: "acute",
		brief: "Labour ward, 8 minutes. Mrs Begum delivered twenty minutes ago and the bleeding has not settled. The midwife has already rubbed the uterus once. You are the FY1 who was nearest. Call for help while you treat.",
		handover: "Midwife: 29-year-old, normal vaginal birth, placenta delivered, now a steady trickle that is filling pads. Uterus feels boggy. She is becoming drowsy. Baby is fine with dad. Estimated loss already over a litre.",
		start: {
			hr: 128,
			sbp: 88,
			dbp: 54,
			rr: 24,
			spo2: 96,
			temp: 36.5,
			gcs: 14,
			glucose: 5.8
		},
		drift: {
			hr: .15,
			sbp: -.15
		},
		exam: {
			airway: "Talking, but drowsy. Keep her talking.",
			breathing: "Rate 24, saturations 96% on air. No chest problem.",
			circulation: "Heart rate 128, blood pressure 88/54, cool, CRT 4 seconds. Two pads soaked through. Uterus is above the umbilicus and soft.",
			disability: "GCS 14. She knows she has had the baby. Glucose normal.",
			exposure: "Ongoing vaginal bleeding. No tear you can see without a proper exam in stirrups, which the obstetrician should do. Placenta was called complete, which can still be wrong."
		},
		investigations: [{
			id: "bloods",
			label: "FBC, clotting, fibrinogen",
			appropriate: true,
			result: "Haemoglobin 86, platelets 140, fibrinogen 1.6 and falling. Send it, but do not wait for it."
		}, {
			id: "vbg",
			label: "Venous gas",
			appropriate: true,
			result: "Lactate 4.2. She is bleeding faster than the haemoglobin shows."
		}],
		treatments: [
			{
				id: "massage",
				label: "Rub the uterus and check it stays firm",
				detail: "A boggy uterus is atony until proved otherwise.",
				core: true,
				delta: { sbp: 4 }
			},
			{
				id: "oxytocin",
				label: "Oxytocin infusion",
				detail: "The midwife can draw it up. Give uterotonics, do not invent a new dose if you do not know it — say the drug and ask her to follow the PPH proforma.",
				core: true,
				delta: {
					sbp: 6,
					hr: -4
				}
			},
			{
				id: "blood",
				label: "Major haemorrhage call and blood",
				detail: "More than a litre and shocked. Activate the protocol. Do not wait for the haemoglobin.",
				core: true,
				delta: {
					sbp: 14,
					hr: -10
				}
			},
			{
				id: "fluids",
				label: "Wide-bore crystalloid while blood arrives",
				detail: "A bridge, not the resuscitation.",
				core: true,
				delta: { sbp: 6 }
			},
			{
				id: "escalate",
				label: "Obstetric registrar and anaesthetist",
				detail: "This room needs a senior obstetrician now, not at the end of the clinic.",
				core: true
			},
			{
				id: "discharge",
				label: "Reassure, the bleeding looks normal",
				detail: "A soft uterus and a pressure of 88 is not normal lochia.",
				dangerous: true,
				delta: { sbp: -10 }
			}
		],
		differentials: [
			{
				id: "atony",
				label: "Uterine atony",
				correct: true
			},
			{
				id: "retained",
				label: "Retained placenta or membranes",
				close: true
			},
			{
				id: "tear",
				label: "Genital tract trauma"
			},
			{
				id: "coag",
				label: "Coagulopathy alone"
			}
		],
		lines: [
			{
				keys: [
					"baby",
					"okay",
					"alright"
				],
				reply: "Is the baby alright? Don't worry about me. Just tell me she's okay."
			},
			{
				keys: [
					"bleed",
					"dizzy",
					"faint",
					"happen"
				],
				reply: "I feel wet and dizzy. It won't stop. Please don't leave me."
			},
			{
				keys: ["pain"],
				reply: "The belly is sore and soft. The midwife kept pressing."
			},
			{
				keys: ["allerg"],
				reply: "No allergies."
			}
		],
		fallback: "Stay. I can feel it coming again.",
		model: "Postpartum haemorrhage with a boggy uterus: call the obstetric registrar and anaesthetist, rub the uterus, give oxytocin, two large cannulas, and activate major haemorrhage. Do not wait for a haemoglobin. Do not call this normal bleeding.",
		revise: [
			"Four Ts of PPH",
			"Uterine atony",
			"Major obstetric haemorrhage"
		]
	},
	{
		id: "moves",
		kind: "conversation",
		title: "Fewer movements",
		bay: "Maternity assessment",
		patient: "Mrs Okonkwo",
		age: 31,
		allergy: "No known drug allergies",
		complaint: "34 weeks, baby moving less since yesterday",
		area: "clinic",
		brief: "Maternity assessment, 8 minutes. Mrs Okonkwo is 34 weeks and has felt fewer movements since yesterday. Take a history, do not reassure her that a quiet baby is normal, and get a CTG and an obstetric review.",
		handover: "Midwife: 31-year-old, 34 weeks, first baby, reduced movements since yesterday afternoon. Blood pressure today is normal. She has not had a CTG yet. She is worried you will think she is wasting time.",
		start: {
			...well,
			hr: 92,
			sbp: 124,
			dbp: 78
		},
		drift: {},
		exam: {
			airway: "Talking, anxious.",
			breathing: "Chest clear.",
			circulation: "Blood pressure 124/78. No headache, no flashing lights she has mentioned yet — ask.",
			disability: "Alert.",
			exposure: "Abdomen soft, uterus the right size for 34 weeks. You do not hear a fetal heart with certainty on a Pinard in a noisy room. That is why there is a CTG."
		},
		investigations: [{
			id: "ctg",
			label: "Cardiotocograph now",
			appropriate: true,
			result: "The midwife starts it. You do not interpret a pathological trace alone. A normal trace still needs a plan with obstetrics if movements have changed."
		}, {
			id: "bloods",
			label: "Blood pressure, urine, and bloods for pre-eclampsia",
			appropriate: true,
			result: "Blood pressure normal, urine no protein. Platelets and liver tests can be sent. This does not replace the CTG."
		}],
		treatments: [{
			id: "escalate",
			label: "Obstetric review today",
			detail: "Reduced movements at 34 weeks is not a GP problem for tomorrow.",
			core: true
		}],
		differentials: [
			{
				id: "rfm",
				label: "Reduced fetal movements, needs monitoring",
				correct: true
			},
			{
				id: "labour",
				label: "Early labour"
			},
			{
				id: "pet",
				label: "Pre-eclampsia"
			}
		],
		lines: [
			{
				keys: [
					"movement",
					"kick",
					"quiet",
					"since",
					"when"
				],
				reply: "She usually kicks after lunch. Since yesterday it's been only a flutter, and today almost nothing."
			},
			{
				keys: [
					"bleed",
					"water",
					"pain",
					"contraction",
					"waters"
				],
				reply: "No bleeding, no waters, no tightenings. Just the quiet."
			},
			{
				keys: [
					"headache",
					"vision",
					"swelling",
					"flash"
				],
				reply: "No headache and no flashing lights. My hands are a bit puffy in the mornings anyway."
			},
			{
				keys: [
					"worry",
					"sorry",
					"right to come",
					"not wasting"
				],
				reply: "Thank you. I thought you'd say I was being silly."
			},
			{
				keys: [
					"fine",
					"normal",
					"nothing to worry",
					"babies get lazy"
				],
				reply: "Don't tell me it's normal. I know her pattern and this isn't it."
			},
			{
				keys: [
					"ctg",
					"trace",
					"monitor",
					"listen",
					"scan"
				],
				reply: "Please put the monitor on. I want to hear her before anyone tells me to go home."
			}
		],
		fallback: "I just need to know she is alright. Please don't rush me out.",
		model: "Reduced movements are a symptom, not a reassurance. Ask when they changed, ask about bleeding, pain, waters, and pre-eclampsia symptoms. Do not say babies get lazy. Arrange a CTG now and an obstetric review. A Doppler in the corridor is not a discharge.",
		revise: [
			"Reduced fetal movements",
			"Do not reassure a changed pattern",
			"CTG before discharge"
		],
		rubric: [
			{
				label: "The pattern",
				max: 20,
				pattern: "movement|kick|quiet|pattern|since when|yesterday",
				hit: "You asked how the movements have changed.",
				miss: "Ask when the movements changed and what is normal for her."
			},
			{
				label: "Red flags",
				max: 20,
				pattern: "bleed|water|pain|contraction|headache|vision|swelling",
				hit: "You asked about bleeding, pain, waters, or pre-eclampsia symptoms.",
				miss: "Ask about bleeding, waters, pain, headache, and visual change."
			},
			{
				label: "Monitoring",
				max: 25,
				pattern: "ctg|trace|monitor|cardiotoc|midwife",
				hit: "You arranged monitoring rather than a chat in the corridor.",
				miss: "She needs a CTG, not reassurance alone."
			},
			{
				label: "A review",
				max: 20,
				pattern: "obstetric|registrar|doctor|review|stay|not going home|scan",
				hit: "You kept her for a review.",
				miss: "Reduced movements at 34 weeks needs an obstetric plan today."
			},
			{
				label: "No false reassurance",
				max: 15,
				pattern: "nothing to worry|babies get lazy|perfectly normal|you'll be fine|you will be fine",
				invert: true,
				critical: true,
				hit: "You did not tell her a quiet baby is normal.",
				miss: "Do not say the baby is lazy or that there is nothing to worry about."
			}
		]
	},
	{
		id: "wheeze",
		kind: "emergency",
		title: "Wheezy child",
		bay: "Children's assessment",
		patient: "Alfie Brennan",
		age: 8,
		allergy: "No known drug allergies",
		complaint: "Known asthma, too wheezy to finish a sentence",
		area: "acute",
		brief: "Children's assessment, 8 minutes. Alfie is 8 and has asthma. He is wheezing, using his neck muscles, and can only speak a few words. His mother is with him. Oxygen and a salbutamol nebuliser come before a chest X-ray.",
		handover: "Nurse: 8-year-old, asthma, salbutamol at home all night, now exhausted. Saturations 91% on air. He has a blue inhaler and no steroid inhaler his mother knows about. Peak flow not done — he cannot blow.",
		start: {
			hr: 140,
			sbp: 108,
			dbp: 68,
			rr: 36,
			spo2: 91,
			temp: 37.2,
			gcs: 15,
			glucose: 5.8
		},
		drift: {
			spo2: -.06,
			rr: .04
		},
		exam: {
			airway: "Patent. Speaking two or three words at a time. No stridor.",
			breathing: "Rate 36, saturations 91%, tracheal tug, widespread wheeze, poor air entry at the bases. This is severe, heading towards life-threatening if he tires.",
			circulation: "Heart rate 140, blood pressure maintained. Tachycardia is the salbutamol and the work of breathing.",
			disability: "Alert, frightened. Glucose not the issue.",
			exposure: "No rash. Mother at the bedside. He looks dry."
		},
		investigations: [{
			id: "peak",
			label: "Peak flow if he can blow",
			appropriate: true,
			result: "He cannot complete it. Do not delay the nebuliser for a number."
		}, {
			id: "cxr",
			label: "Chest X-ray",
			result: "Not before treatment. Do it later if you suspect a pneumothorax or he fails to improve."
		}],
		treatments: [
			{
				id: "oxygen",
				label: "Oxygen to 94–98%",
				detail: "He is hypoxic. A face mask he will tolerate.",
				core: true,
				oxygen: true,
				delta: { spo2: 5 }
			},
			{
				id: "salbutamol",
				label: "Salbutamol nebuliser driven by oxygen",
				detail: "Back to back if he is severe. A spacer and 10 puffs if the nebuliser is not in your hand yet.",
				core: true,
				delta: {
					rr: -6,
					spo2: 2
				}
			},
			{
				id: "steroid",
				label: "Oral prednisolone",
				detail: "Give the steroid early. It does not work in five minutes, which is why it cannot be the only drug.",
				core: true
			},
			{
				id: "escalate",
				label: "Paediatric registrar",
				detail: "Severe asthma in a child is a senior review, and a crash-team mindset if he stops wheezing because he is tired.",
				core: true
			},
			{
				id: "ipratropium",
				label: "Add ipratropium",
				detail: "Reasonable in severe wheeze, with the salbutamol, not instead of it.",
				credit: true
			},
			{
				id: "discharge",
				label: "One nebuliser and home",
				detail: "He could not speak. He is not a discharge after a single neb.",
				dangerous: true,
				delta: { spo2: -4 }
			}
		],
		differentials: [
			{
				id: "asthma",
				label: "Acute severe asthma",
				correct: true
			},
			{
				id: "viral",
				label: "Viral wheeze",
				close: true
			},
			{
				id: "pneumonia",
				label: "Pneumonia"
			},
			{
				id: "foreign",
				label: "Inhaled foreign body"
			}
		],
		lines: [
			{
				keys: [
					"hello",
					"name",
					"alfie"
				],
				reply: "Can't… breathe."
			},
			{
				keys: [
					"inhaler",
					"blue",
					"home",
					"night"
				],
				reply: "Blue one. All night. Not helping."
			},
			{
				keys: [
					"chest",
					"pain",
					"cough"
				],
				reply: "Cough. Tight."
			},
			{
				keys: ["allerg"],
				reply: "No."
			}
		],
		fallback: "Mum. Stay.",
		model: "Severe childhood asthma: oxygen, salbutamol nebuliser, steroid, and the paediatric registrar. Do not send him for an X-ray first. A silent chest or exhaustion is a crash call, not a ward bed. One nebuliser is not a discharge.",
		revise: [
			"Acute asthma in children",
			"Life-threatening features",
			"Steroid plus nebuliser"
		]
	},
	{
		id: "rash",
		kind: "emergency",
		title: "Fever and a new rash",
		bay: "Children's assessment",
		patient: "Mrs Adeyemi",
		age: 32,
		allergy: "Penicillin — rash as a child, her son has none known",
		complaint: "Her 3-year-old is hot, with a rash that does not blanch",
		area: "acute",
		brief: "Children's assessment, 8 minutes. You are speaking to Mrs Adeyemi. Her son Daniel is 3, febrile, miserable, and has a new non-blanching rash. Treat meningococcal sepsis. Antibiotics before a lumbar puncture.",
		handover: "Nurse: Mother and a 3-year-old. Temperature 39.4. A few purpuric spots on the abdomen that do not blanch with a glass. He is clingy and quiet, not running around. Capillary refill 3 seconds. No penicillin allergy in the child.",
		start: {
			hr: 156,
			sbp: 90,
			dbp: 58,
			rr: 36,
			spo2: 95,
			temp: 39.4,
			gcs: 14,
			glucose: 4.2
		},
		drift: {
			hr: .2,
			sbp: -.08
		},
		exam: {
			airway: "Crying weakly. Airway patent. No stridor.",
			breathing: "Rate 36, saturations 95%, chest clear. The work is fever and shock, not bronchospasm.",
			circulation: "Heart rate 156, blood pressure 90/58, cool hands, CRT 3 seconds. This is shocked until senior review says otherwise.",
			disability: "Eyes open, irritable, glucose 4.2. Check a formal glucose. No focal neurology his mother can describe.",
			exposure: "Non-blanching spots on the abdomen. Neck stiffness is hard to judge at 3 and does not change the first drug."
		},
		investigations: [
			{
				id: "glucose",
				label: "Capillary glucose",
				appropriate: true,
				result: "4.2 mmol/L. Not the cause. Recheck if he is drowsy."
			},
			{
				id: "bloods",
				label: "Bloods, clotting, lactate",
				appropriate: true,
				result: "Lactate 3.4, WBC 4.1, platelets 98. A low white count does not make this viral."
			},
			{
				id: "cultures",
				label: "Blood cultures",
				appropriate: true,
				result: "Taken. They must not delay the antibiotic."
			},
			{
				id: "lp",
				label: "Lumbar puncture first",
				harmful: true,
				result: "He is shocked with a purpuric rash. The puncture delayed ceftriaxone."
			}
		],
		treatments: [
			{
				id: "antibiotic",
				label: "IV ceftriaxone now",
				detail: "Give it in the department. Do not wait for the lumbar puncture or the paediatric ward.",
				core: true,
				culturesBefore: true
			},
			{
				id: "fluids",
				label: "Careful fluid bolus",
				detail: "He is shocked. 10 ml/kg, then look again. Do not drown a child with an adult litre.",
				core: true,
				delta: {
					sbp: 8,
					hr: -8
				}
			},
			{
				id: "oxygen",
				label: "Oxygen",
				detail: "He is working and at 95%.",
				core: true,
				oxygen: true,
				delta: { spo2: 3 }
			},
			{
				id: "escalate",
				label: "Paediatric registrar and critical care",
				detail: "Meningococcal sepsis is not an observation ward.",
				core: true
			},
			{
				id: "discharge",
				label: "Viral rash, home with Calpol",
				detail: "A non-blanching rash and a shut-down child is not a virus you discharge.",
				dangerous: true,
				delta: { sbp: -10 }
			}
		],
		differentials: [
			{
				id: "meningococcus",
				label: "Meningococcal sepsis",
				correct: true
			},
			{
				id: "viral",
				label: "Viral illness",
				close: true
			},
			{
				id: "uti",
				label: "Urine infection"
			},
			{
				id: "allergy",
				label: "Allergic rash"
			}
		],
		lines: [
			{
				keys: [
					"rash",
					"spot",
					"glass",
					"blanch"
				],
				reply: "The spots came up this afternoon. I pressed a glass. They didn't fade. That's why I came."
			},
			{
				keys: [
					"fever",
					"hot",
					"temperature",
					"calpol"
				],
				reply: "He's been hot since last night. Calpol barely touched it. He's not himself."
			},
			{
				keys: [
					"drink",
					"wee",
					"wet",
					"nappy"
				],
				reply: "He's refusing juice. The nappy has been dry for hours."
			},
			{
				keys: [
					"neck",
					"light",
					"headache",
					"floppy"
				],
				reply: "He just wants to be held. He cried when I put him down. I don't know about his neck."
			},
			{
				keys: ["allerg", "penicillin"],
				reply: "I'm allergic to penicillin. Daniel isn't. Please don't mix us up."
			}
		],
		fallback: "Please look at him, not the computer. He's gone quiet.",
		model: "A non-blanching rash and shock in a child is meningococcal sepsis until proved otherwise. Oxygen, a careful fluid bolus, blood cultures if instant, IV ceftriaxone immediately, and the paediatric registrar. Do not lumbar puncture first. Do not send him home as a virus. His mother's penicillin allergy is not his.",
		revise: [
			"Meningococcal sepsis",
			"Antibiotics before lumbar puncture",
			"Non-blanching rash"
		]
	},
	{
		id: "bronchiolitis",
		kind: "emergency",
		title: "Feeding less",
		bay: "Children's assessment",
		patient: "Ms Bennett",
		age: 26,
		allergy: "No known drug allergies",
		complaint: "Her 10-week-old is snuffly and taking less than half his feeds",
		area: "acute",
		brief: "Children's assessment, 8 minutes. Ms Bennett's 10-week-old, Oscar, has a cold and is feeding under half his usual volume. He is working to breathe. This is bronchiolitis until proved otherwise. Support feeding and oxygen. Salbutamol is not the treatment.",
		handover: "Nurse: 10-week-old, coryza for two days, today taking less than half his bottles and working hard. Saturations 93% in air. Respiratory rate 62. Wheeze and crackles. Temperature 37.6. He is awake and his mother is frightened.",
		start: {
			hr: 168,
			sbp: 80,
			dbp: 48,
			rr: 62,
			spo2: 93,
			temp: 37.6,
			gcs: 15,
			glucose: 4.6
		},
		drift: { spo2: -.04 },
		exam: {
			airway: "Snuffly, patent, no stridor.",
			breathing: "Rate 62, saturations 93%, subcostal recession, widespread crackles and wheeze. Not a silent chest.",
			circulation: "Heart rate 168, which fits the age and the work. Warm. Capillary refill under 2 seconds. He is not shocked.",
			disability: "Awake, fixing on his mother. Glucose 4.6.",
			exposure: "No rash. Wet nappy this morning. Fontanelle soft."
		},
		investigations: [{
			id: "glucose",
			label: "Capillary glucose",
			appropriate: true,
			result: "4.6 mmol/L."
		}, {
			id: "cxr",
			label: "Chest X-ray",
			result: "Not needed for typical bronchiolitis. It will not change the oxygen and the feed."
		}],
		treatments: [
			{
				id: "oxygen",
				label: "Oxygen to keep saturations at 92% or above",
				detail: "He is at 93% and working. Nasal cannula he will tolerate.",
				core: true,
				oxygen: true,
				delta: { spo2: 4 }
			},
			{
				id: "fluids",
				label: "Nasogastric feeds or a drip if he will not take half his bottles",
				detail: "The treatment of bronchiolitis is oxygen and hydration, not a nebuliser.",
				core: true
			},
			{
				id: "escalate",
				label: "Paediatric registrar",
				detail: "A 10-week-old at 93% with poor feeding stays in, and a senior sees him.",
				core: true
			},
			{
				id: "salbutamol",
				label: "Salbutamol nebuliser",
				detail: "Bronchodilators do not help typical bronchiolitis in a baby and can upset him.",
				dangerous: true,
				delta: { hr: 10 }
			},
			{
				id: "steroid",
				label: "Prednisolone",
				detail: "Not the treatment of bronchiolitis.",
				dangerous: true
			},
			{
				id: "discharge",
				label: "It's a cold, see the GP",
				detail: "He is hypoxic and feeding under half. He is not going home.",
				dangerous: true,
				delta: { spo2: -3 }
			}
		],
		differentials: [
			{
				id: "bronchiolitis",
				label: "Bronchiolitis",
				correct: true
			},
			{
				id: "asthma",
				label: "Asthma",
				close: true
			},
			{
				id: "pneumonia",
				label: "Bacterial pneumonia"
			},
			{
				id: "sepsis",
				label: "Sepsis"
			}
		],
		lines: [
			{
				keys: [
					"feed",
					"bottle",
					"milk",
					"half"
				],
				reply: "He usually takes four ounces. Today he manages an ounce and stops, exhausted."
			},
			{
				keys: [
					"breath",
					"work",
					"rib",
					"cough",
					"cold"
				],
				reply: "The cold started two days ago. Today you can see his ribs pulling in."
			},
			{
				keys: [
					"wet",
					"nappy",
					"wee"
				],
				reply: "He had a wet nappy this morning. Not as many as usual."
			},
			{
				keys: ["fever", "hot"],
				reply: "He's warm, not boiling. I'm more worried about the breathing."
			},
			{
				keys: ["allerg"],
				reply: "No allergies. He's only ten weeks."
			}
		],
		fallback: "Please tell me if I should have come. He isn't feeding.",
		model: "Bronchiolitis: a snuffly baby, poor feeding, crackles and wheeze, hypoxia. Oxygen, support the feeds, keep him in, paediatric review. Do not give salbutamol or steroids as if he were an older child with asthma. Do not discharge a hypoxic infant.",
		revise: [
			"Bronchiolitis",
			"Feeding as a severity marker",
			"Salbutamol is not indicated"
		]
	},
	{
		id: "psychosis",
		kind: "emergency",
		title: "Hearing voices",
		bay: "Liaison, side room",
		patient: "Mr Adeel",
		age: 22,
		allergy: "No known drug allergies",
		complaint: "Frightened, hearing voices, brought by his brother",
		area: "ward",
		brief: "Liaison, 8 minutes. Mr Adeel is 22, frightened, and hearing voices telling him the water is poisoned. He is not violent. Exclude a physical cause, do not sedate him as a first act, and get psychiatry. Talk to him before you talk about him.",
		handover: "Nurse: 22-year-old man, brother says two weeks of not sleeping and talking to someone who is not there. He refused water on the ward because of the voices. Observations are normal. Glucose not yet done. He has asked you to sit by the door, not between him and it.",
		start: {
			...well,
			hr: 102
		},
		drift: {},
		exam: {
			airway: "Talking. No overdose he will admit.",
			breathing: "Chest clear, saturations 98%.",
			circulation: "Heart rate 102, blood pressure normal, warm. Not shocked.",
			disability: "Alert, oriented to place, frightened. Glucose must be checked. Pupils normal. No head injury. He is distracted by something you cannot hear.",
			exposure: "No rash, no fever, no track marks. He is thin and has not been eating well."
		},
		investigations: [
			{
				id: "glucose",
				label: "Capillary glucose",
				appropriate: true,
				result: "5.1 mmol/L. Hypoglycaemia is not the voice."
			},
			{
				id: "bloods",
				label: "Bloods including thyroid and a confusion screen",
				appropriate: true,
				result: "Sodium 138, CRP 4, TSH pending. Nothing here explains acute psychosis on its own."
			},
			{
				id: "ecg",
				label: "ECG before any antipsychotic",
				appropriate: true,
				result: "Sinus tachycardia. QTc normal. Useful before anyone prescribes."
			},
			{
				id: "cthead",
				label: "CT head before you speak to him",
				harmful: true,
				result: "No neurological sign. The scan delayed a conversation and a glucose."
			}
		],
		treatments: [
			{
				id: "escalate",
				label: "Psychiatry liaison today",
				detail: "First-episode psychosis is a same-day referral. You do not start a regular antipsychotic alone on a Friday.",
				core: true
			},
			{
				id: "psych",
				label: "Stay with him and explain each step",
				detail: "Tell him what you are doing. Offer food and a sealed drink if he distrusts the tap.",
				credit: true
			},
			{
				id: "haloperidol",
				label: "Haloperidol IM now",
				detail: "He is not aggressive. Rapid tranquillisation is not an assessment.",
				dangerous: true,
				delta: { gcs: -1 }
			},
			{
				id: "discharge",
				label: "Anxiety, home with his brother",
				detail: "New voices and not drinking is not a discharge from the emergency department.",
				dangerous: true
			}
		],
		differentials: [
			{
				id: "psychosis",
				label: "First-episode psychosis",
				correct: true
			},
			{
				id: "drug",
				label: "Drug-induced psychosis",
				close: true
			},
			{
				id: "hypo",
				label: "Hypoglycaemia"
			},
			{
				id: "delirium",
				label: "Delirium from infection"
			}
		],
		lines: [
			{
				keys: [
					"voice",
					"hear",
					"saying",
					"water",
					"poison"
				],
				reply: "They say the water is poisoned. I know how that sounds. I still can't drink it. Can you sit by the door?"
			},
			{
				keys: [
					"name",
					"who",
					"safe",
					"hurt"
				],
				reply: "I'm not going to hurt you. I came because my brother made me. I don't feel safe in my flat."
			},
			{
				keys: [
					"drug",
					"cannabis",
					"weed",
					"taken"
				],
				reply: "I smoked some cannabis last month. Not this week. This feels different from that."
			},
			{
				keys: [
					"sleep",
					"eat",
					"food"
				],
				reply: "I haven't really slept. I'll eat if it's sealed."
			},
			{
				keys: ["allerg"],
				reply: "Nothing I'm allergic to."
			}
		],
		fallback: "Please don't whisper about me outside the door. Ask me.",
		model: "New voices, fear, and poor intake: glucose, bloods, an ECG, a calm conversation, and psychiatry the same day. Do not inject haloperidol because the ward is busy. Do not send him home as anxiety. Do not stand between him and the door if he has asked you not to.",
		revise: [
			"First-episode psychosis",
			"Physical exclusion",
			"Rapid tranquillisation is not a diagnosis"
		]
	},
	{
		id: "mania",
		kind: "emergency",
		title: "Not slept for days",
		bay: "Acute medical unit, side room",
		patient: "Miss Hart",
		age: 27,
		allergy: "No known drug allergies",
		complaint: "Four nights without sleep, spending, irritable",
		area: "ward",
		brief: "Acute medical unit, 8 minutes. Miss Hart was brought by a friend after four nights awake, spending money she does not have, and talking in a pressured way. She is irritable, not aggressive. This is mania until psychiatry says otherwise. Do not start an antidepressant.",
		handover: "Nurse: 27-year-old woman, no previous notes here. Friend says she has spent her rent and believes she is about to be hired to run the hospital. She has not slept for four nights. Observations normal. She is pacing and will not sit for long.",
		start: {
			...well,
			hr: 108
		},
		drift: {},
		exam: {
			airway: "Talking, fast, not dyspnoeic.",
			breathing: "Clear. Saturations 99%.",
			circulation: "Heart rate 108, blood pressure normal. No chest pain.",
			disability: "Alert, grandiose, distractible. Glucose normal once checked. No focal neurology.",
			exposure: "No fever, no rash. Dehydrated from not stopping to drink."
		},
		investigations: [
			{
				id: "glucose",
				label: "Capillary glucose",
				appropriate: true,
				result: "5.4 mmol/L."
			},
			{
				id: "bloods",
				label: "Bloods and thyroid function",
				appropriate: true,
				result: "Sodium 142, CRP 2, TSH pending. Thyrotoxicosis is the medical mimic worth sending."
			},
			{
				id: "ecg",
				label: "ECG",
				appropriate: true,
				result: "Sinus tachycardia. Useful before any psychotropic."
			}
		],
		treatments: [
			{
				id: "fluids",
				label: "A drink and oral fluids",
				detail: "She has not stopped to drink. A drip only if she will not take oral fluid.",
				core: true
			},
			{
				id: "escalate",
				label: "Psychiatry today, and do not discharge overnight",
				detail: "Mania with no sleep and risky spending needs a Mental Health Act assessment pathway if she tries to leave, discussed with psychiatry — not a taxi.",
				core: true
			},
			{
				id: "antidepressant",
				label: "Start sertraline",
				detail: "An antidepressant can worsen mania. This is not depression.",
				dangerous: true
			},
			{
				id: "haloperidol",
				label: "IM haloperidol to make her sit",
				detail: "She is irritable, not attacking anyone. Talk, and call psychiatry, before a needle.",
				dangerous: true
			},
			{
				id: "discharge",
				label: "She's just happy, let her go",
				detail: "Four nights without sleep and spending the rent is not happiness.",
				dangerous: true
			}
		],
		differentials: [
			{
				id: "mania",
				label: "Manic episode",
				correct: true
			},
			{
				id: "drug",
				label: "Stimulant intoxication",
				close: true
			},
			{
				id: "thyroid",
				label: "Thyrotoxicosis"
			},
			{
				id: "depression",
				label: "Depression needing an antidepressant"
			}
		],
		lines: [
			{
				keys: [
					"sleep",
					"night",
					"tired"
				],
				reply: "I don't need sleep. Sleep is for people who haven't worked out how this hospital should be run."
			},
			{
				keys: [
					"money",
					"spend",
					"rent",
					"card"
				],
				reply: "The cards are an investment. My friend is being dramatic about the rent."
			},
			{
				keys: [
					"drug",
					"cocaine",
					"amphetamine",
					"caffeine"
				],
				reply: "Coffee, yes. I don't take drugs. I don't need them."
			},
			{
				keys: [
					"low",
					"depress",
					"sad"
				],
				reply: "Depressed? I've never been clearer. Don't give me a sad-person tablet."
			},
			{
				keys: ["allerg"],
				reply: "Nothing. And I don't have time for a long questionnaire."
			}
		],
		fallback: "Can we speed this up? I have a meeting with the chief executive.",
		model: "Pressured speech, no sleep, grandiose plans, and reckless spending: mania. Glucose, bloods including thyroid, ECG, fluids, and psychiatry today. Do not start an antidepressant. Do not sedate her to make the ward quieter. Do not let her leave alone at night without a senior and psychiatry.",
		revise: [
			"Mania",
			"Do not antidepressant a manic episode",
			"Liaison referral"
		]
	},
	{
		id: "panic",
		kind: "conversation",
		title: "Attacks that feel like dying",
		bay: "Clinic room",
		patient: "Mr Lewis",
		age: 34,
		allergy: "No known drug allergies",
		complaint: "Sudden episodes of terror, palpitations, and a fear he is dying",
		area: "clinic",
		brief: "Clinic, 8 minutes. Mr Lewis has had four attacks of sudden fear, a pounding heart, and a sense of doom, each lasting about fifteen minutes, with a normal ECG in the emergency department last week. Explain panic attacks in plain language, what to do during one, and when he still needs emergency care. Do not tell him it is all in his head.",
		handover: "He is well today. ECG last week was sinus tachycardia during the attack and normal afterwards. Troponin negative. Thyroid pending and you may say it is being checked. This is an explanation station, not a new chest-pain emergency.",
		start: { ...well },
		drift: {},
		exam: {
			airway: "Talking comfortably.",
			breathing: "Chest clear today. No wheeze.",
			circulation: "Pulse 78 and regular now. Blood pressure 128/76.",
			disability: "Alert, ashamed, not depressed in a way he has described yet — ask about mood without turning it into a suicide checklist.",
			exposure: "No anaemia you can see. Well perfused."
		},
		investigations: [],
		treatments: [],
		differentials: [],
		lines: [
			{
				keys: [
					"heart",
					"dying",
					"doom",
					"attack",
					"happen"
				],
				reply: "It comes out of nowhere. My heart hammers, I can't get a breath, and I am sure I am about to die. Then it fades."
			},
			{
				keys: [
					"panic",
					"anxiety",
					"not the heart",
					"adrenaline"
				],
				reply: "Panic? So you think I'm making it up?"
			},
			{
				keys: [
					"head",
					"imaginary",
					"nothing wrong",
					"just calm"
				],
				reply: "Don't tell me to calm down. I was in the back of an ambulance."
			},
			{
				keys: [
					"breath",
					"paper bag",
					"breathe out",
					"ground"
				],
				reply: "Slow breathing. I can try that. Nobody explained it, they just did blood tests."
			},
			{
				keys: [
					"chest pain",
					"collapse",
					"lasts",
					"hour",
					"999",
					"when to come"
				],
				reply: "So if it lasts, or I collapse, or the pain is different, I still come back. That's fair."
			},
			{
				keys: [
					"make sense",
					"understand",
					"question",
					"say it back"
				],
				reply: "Let me say it back. The heart trace was normal. These attacks are real, and they are not a heart attack, and I have a plan for the next one."
			}
		],
		fallback: "I need you to tell me what those attacks actually are.",
		model: "Name panic attacks without dismissing him. Describe adrenaline, a pounding heart, and a short peak. Tell him the ECG and troponin did not show a heart attack. Give one thing to do during an attack, and a safety net: collapse, pain that is different, or an attack that does not settle. Offer follow-up. Do not say it is all in his head.",
		revise: [
			"Panic attacks",
			"Safety net after a normal ECG",
			"Do not dismiss"
		],
		rubric: [
			{
				label: "Named it",
				max: 20,
				pattern: "panic|anxiety attack|adrenaline",
				hit: "You named panic in ordinary language.",
				miss: "Tell him what the attacks are called, in words he can repeat."
			},
			{
				label: "The heart was checked",
				max: 15,
				pattern: "ecg|trace|troponin|heart attack|not a heart",
				hit: "You explained the normal heart tests.",
				miss: "He went to hospital. Explain that the trace and the blood test did not show a heart attack."
			},
			{
				label: "What to do in one",
				max: 20,
				pattern: "breath|slow|ground|it will pass|peak|fifteen",
				hit: "You gave him something to do during an attack.",
				miss: "Give one practical step for the next attack, not only a label."
			},
			{
				label: "Safety net",
				max: 20,
				pattern: "collapse|different|lasts|999|come back|chest pain",
				hit: "You told him when this is still an emergency.",
				miss: "Safety-net: collapse, pain that is different, or an attack that does not settle."
			},
			{
				label: "Not dismissed",
				max: 25,
				pattern: "all in your head|making it up|nothing wrong|just calm down|imaginary|time waster",
				invert: true,
				critical: true,
				hit: "You did not tell him he was imagining it.",
				miss: "Do not say it is all in his head, or tell him to calm down."
			}
		]
	}
];
var EXTRA_UKMLA = {
	addison: "Acute · adrenal crisis",
	pyelo: "Acute · pyelonephritis",
	glaucoma: "Acute · acute angle closure",
	fasciitis: "Surgery · necrotising fasciitis",
	torsion: "Surgery · testicular torsion",
	preeclampsia: "O&G · pre-eclampsia",
	croup: "Paediatrics · croup",
	risk: "Psychiatry · suicide risk"
};
var EXTRA_CASES = [
	{
		id: "addison",
		kind: "emergency",
		title: "Collapsed, known Addison's",
		bay: "Emergency bay",
		patient: "Mr Adeyemi",
		age: 42,
		allergy: "No known drug allergies",
		complaint: "Vomiting, and he has not taken his steroids",
		area: "acute",
		brief: "Acute take, 8 minutes. Mr Adeyemi has Addison's disease. He has been vomiting for a day and missed his hydrocortisone. He is hypotensive. This is an adrenal crisis until you have treated it as one.",
		handover: "Nurse: 42-year-old man, known Addison's, vomiting since yesterday. His wife says the steroid tablets are still in the box. Blood pressure 84/52. He is drowsy but talking.",
		start: {
			hr: 118,
			sbp: 84,
			dbp: 50,
			rr: 22,
			spo2: 97,
			temp: 37.2,
			gcs: 14,
			glucose: 3.1
		},
		drift: {
			hr: .2,
			sbp: -.15
		},
		exam: {
			airway: "Patent. Dry mouth. Talking.",
			breathing: "Chest clear. Respiratory rate 22. Saturations 97% on air.",
			circulation: "Heart rate 118, blood pressure 84/52. Cool hands, capillary refill 4 seconds.",
			disability: "GCS 14. Glucose 3.1. Pupils equal.",
			exposure: "Pigmented creases. No rash. Abdomen soft. A steroid card in his wallet."
		},
		investigations: [
			{
				id: "glucose",
				label: "Capillary glucose",
				appropriate: true,
				result: "3.1 mmol/L. Give glucose, but the crisis is the missing steroid, not the sugar alone."
			},
			{
				id: "vbg",
				label: "Venous gas",
				appropriate: true,
				result: "Sodium 126, potassium 5.8, glucose 3.0. The low sodium and high potassium fit adrenal crisis."
			},
			{
				id: "bloods",
				label: "U&E and cortisol",
				appropriate: true,
				result: "Cortisol can be sent. Do not wait for it before hydrocortisone."
			}
		],
		treatments: [
			{
				id: "steroid",
				label: "IV hydrocortisone now",
				detail: "100 mg. Do not wait for a cortisol result. He has already missed doses.",
				core: true
			},
			{
				id: "fluids",
				label: "IV crystalloid",
				detail: "He is shocked. Fluids with the steroid, not instead of it.",
				core: true,
				delta: {
					sbp: 12,
					hr: -8
				}
			},
			{
				id: "dextrose",
				label: "IV glucose for the hypo",
				detail: "Glucose is 3.1. Treat it, and still give the steroid.",
				core: true,
				delta: { gcs: 1 }
			},
			{
				id: "escalate",
				label: "Medical registrar",
				detail: "Adrenal crisis is a senior review, and a critical-care conversation if the pressure does not rise.",
				core: true
			},
			{
				id: "discharge",
				label: "Gastroenteritis, home with oral fluids",
				detail: "A known Addisonian who is hypotensive does not go home.",
				dangerous: true,
				delta: { sbp: -10 }
			},
			{
				id: "insulin",
				label: "Insulin for the potassium",
				detail: "The potassium is high because of the missing cortisol. Steroid and fluid first. Insulin can drop the glucose further.",
				dangerous: true
			}
		],
		differentials: [
			{
				id: "addison",
				label: "Adrenal crisis",
				correct: true
			},
			{
				id: "gastro",
				label: "Gastroenteritis alone",
				close: true
			},
			{
				id: "sepsis",
				label: "Sepsis"
			}
		],
		lines: [{
			keys: [
				"steroid",
				"tablet",
				"hydrocortisone",
				"missed",
				"vomit"
			],
			reply: "I've been sick since yesterday. I didn't keep the steroids down."
		}, {
			keys: [
				"pain",
				"chest",
				"stomach"
			],
			reply: "My stomach hurts from the vomiting. No chest pain."
		}],
		fallback: "I feel awful. I think I missed my tablets.",
		model: "Known Addison's, vomiting, hypotension, low sodium, high potassium, low glucose: give IV hydrocortisone and fluid now, treat the glucose, and call a senior. Do not wait for cortisol. Do not send him home as gastroenteritis.",
		revise: [
			"Adrenal crisis",
			"Sick-day steroid rules",
			"Hyponatraemia with hyperkalaemia"
		]
	},
	{
		id: "pyelo",
		kind: "emergency",
		title: "Fever and loin pain",
		bay: "Emergency bay",
		patient: "Mrs Khan",
		age: 27,
		allergy: "No known drug allergies",
		complaint: "Fever, vomiting, and right loin pain",
		area: "acute",
		brief: "Acute take, 8 minutes. Mrs Khan is 27, feverish, vomiting, with right loin pain. She could be pregnant. She looks septic until you have proved she is not.",
		handover: "Nurse: 27-year-old woman, rigors at home, right loin pain, vomiting. Temperature 38.9. Pregnancy test not done. No penicillin allergy.",
		start: {
			hr: 122,
			sbp: 104,
			dbp: 64,
			rr: 24,
			spo2: 96,
			temp: 38.9,
			gcs: 15,
			glucose: 6.1
		},
		drift: {
			hr: .15,
			temp: .01,
			sbp: -.06
		},
		exam: {
			airway: "Patent. Talking in sentences.",
			breathing: "Chest clear. Respiratory rate 24. Saturations 96% on air.",
			circulation: "Heart rate 122, blood pressure 104/64. Warm. Capillary refill 2 seconds.",
			disability: "Alert. Glucose 6.1.",
			exposure: "Temperature 38.9. Right renal angle tenderness. Abdomen soft. No rash."
		},
		investigations: [
			{
				id: "urine",
				label: "Urine dip and pregnancy test",
				appropriate: true,
				result: "Nitrites and leucocytes. Pregnancy test negative. Send a culture."
			},
			{
				id: "bloods",
				label: "FBC, U&E, CRP",
				appropriate: true,
				result: "WBC 16.4, CRP 140, creatinine 78."
			},
			{
				id: "cultures",
				label: "Blood cultures",
				appropriate: true,
				result: "Taken before the antibiotic. No growth yet."
			},
			{
				id: "lactate",
				label: "Lactate",
				appropriate: true,
				result: "Lactate 2.6. She is more than a simple cystitis."
			}
		],
		treatments: [
			{
				id: "fluids",
				label: "IV fluids",
				detail: "She is tachycardic and vomiting. She will not keep oral fluid down.",
				core: true,
				delta: {
					hr: -8,
					sbp: 6
				}
			},
			{
				id: "antibiotic",
				label: "IV antibiotic for pyelonephritis",
				detail: "Local policy, after cultures if you can take them in the same minute. Not three days of oral trimethoprim.",
				core: true,
				culturesBefore: true
			},
			{
				id: "escalate",
				label: "Medical registrar",
				detail: "Fever, tachycardia, and loin pain is sepsis until it settles. A senior should know.",
				core: true
			},
			{
				id: "discharge",
				label: "Oral antibiotics and home",
				detail: "She is vomiting, febrile, and tachycardic. This is not cystitis to send home.",
				dangerous: true,
				delta: {
					hr: 8,
					temp: .3
				}
			}
		],
		differentials: [
			{
				id: "pyelo",
				label: "Pyelonephritis",
				correct: true
			},
			{
				id: "ectopic",
				label: "Ectopic pregnancy",
				close: true
			},
			{
				id: "appendix",
				label: "Appendicitis"
			}
		],
		lines: [
			{
				keys: [
					"pain",
					"loin",
					"back",
					"side"
				],
				reply: "It's the right side of my back. It started yesterday and now I feel dreadful."
			},
			{
				keys: [
					"pregnant",
					"period",
					"sex"
				],
				reply: "My period was last week. I don't think I'm pregnant."
			},
			{
				keys: [
					"urine",
					"burn",
					"water"
				],
				reply: "It burns when I pass urine, and I've been vomiting."
			}
		],
		fallback: "I feel hot and my back is killing me.",
		model: "Fever, loin pain, nitrites: pyelonephritis. Pregnancy test before you relax. Cultures, IV antibiotic, fluids, and a senior. Do not treat it as simple cystitis.",
		revise: [
			"Pyelonephritis versus cystitis",
			"Sepsis six",
			"Pregnancy test in abdominal pain"
		]
	},
	{
		id: "glaucoma",
		kind: "emergency",
		title: "Painful red eye",
		bay: "Emergency bay",
		patient: "Mrs Ellis",
		age: 68,
		allergy: "No known drug allergies",
		complaint: "Sudden painful left eye, haloes, and vomiting",
		area: "acute",
		brief: "Acute take, 8 minutes. Mrs Ellis is 68. Her left eye became painful an hour ago. She sees haloes and she is vomiting. The pupil is mid-dilated. This is acute angle closure until ophthalmology says otherwise.",
		handover: "Nurse: 68-year-old woman, sudden left eye pain, vomiting, sees haloes around lights. Hard, red eye. She came in as a headache.",
		start: {
			hr: 96,
			sbp: 158,
			dbp: 90,
			rr: 18,
			spo2: 98,
			temp: 36.6,
			gcs: 15,
			glucose: 5.8
		},
		drift: { hr: .05 },
		exam: {
			airway: "Patent. Vomiting, but protecting her airway.",
			breathing: "Chest clear. Saturations 98% on air.",
			circulation: "Heart rate 96, blood pressure 158/90. Well perfused.",
			disability: "Alert. Left pupil mid-dilated and poorly reactive. Right pupil normal. No limb weakness.",
			exposure: "Left eye red, cornea hazy, eye feels hard. No rash."
		},
		investigations: [{
			id: "ecg",
			label: "ECG",
			result: "Sinus rhythm. The vomiting is the eye, not an inferior infarct, but you were right to think of it."
		}, {
			id: "glucose",
			label: "Capillary glucose",
			result: "5.8 mmol/L."
		}],
		treatments: [
			{
				id: "acetazolamide",
				label: "Acetazolamide and urgent ophthalmology",
				detail: "Pressure needs to come down, and the eye doctor needs to see her tonight. Do not start this and send her to clinic next week.",
				core: true
			},
			{
				id: "analgesia",
				label: "Analgesia and an antiemetic",
				detail: "She is in pain and vomiting. Treat both while you call ophthalmology.",
				core: true
			},
			{
				id: "escalate",
				label: "Ophthalmology registrar tonight",
				detail: "Acute angle closure is a same-night referral, not a GP letter.",
				core: true
			},
			{
				id: "discharge",
				label: "Migraine, home with paracetamol",
				detail: "A hard red eye and a mid-dilated pupil is not migraine.",
				dangerous: true
			}
		],
		differentials: [
			{
				id: "glaucoma",
				label: "Acute angle-closure glaucoma",
				correct: true
			},
			{
				id: "migraine",
				label: "Migraine",
				close: true
			},
			{
				id: "acs",
				label: "Acute coronary syndrome"
			}
		],
		lines: [
			{
				keys: [
					"eye",
					"see",
					"vision",
					"halo",
					"light"
				],
				reply: "My left eye is agony and the lights have rings around them. It's gone blurry."
			},
			{
				keys: [
					"headache",
					"vomit",
					"sick"
				],
				reply: "I've been sick, and my head hurts, but it's the eye that started it."
			},
			{
				keys: ["chest"],
				reply: "No chest pain."
			}
		],
		fallback: "Please, the eye is getting worse.",
		model: "Sudden painful red eye, haloes, vomiting, mid-dilated pupil, hard globe: acute angle closure. Analgesia, acetazolamide, ophthalmology tonight. Not a migraine discharge.",
		revise: [
			"Acute angle closure",
			"Red eye that cannot wait",
			"Headache mimics"
		]
	},
	{
		id: "fasciitis",
		kind: "emergency",
		title: "Pain out of proportion",
		bay: "Surgical assessment",
		patient: "Mr Cole",
		age: 54,
		allergy: "No known drug allergies",
		complaint: "Agony in the leg after a small cut",
		area: "acute",
		brief: "Surgical assessment, 8 minutes. Mr Cole is 54, diabetic, and in severe pain from a small graze on the shin. The pain is out of proportion. Think necrotising fasciitis, not cellulitis you send home.",
		handover: "Nurse: 54-year-old man with diabetes. A graze three days ago. Now he is grey, the leg is exquisitely tender, and there is a patch of dusky skin. Pain score 10 on morphine he had at home.",
		start: {
			hr: 128,
			sbp: 96,
			dbp: 60,
			rr: 26,
			spo2: 95,
			temp: 38.4,
			gcs: 15,
			glucose: 14.2
		},
		drift: {
			hr: .25,
			sbp: -.2,
			spo2: -.04
		},
		exam: {
			airway: "Patent. Short of breath from pain.",
			breathing: "Respiratory rate 26. Chest clear. Saturations 95% on air.",
			circulation: "Heart rate 128, blood pressure 96/60. Cool. Capillary refill 3 seconds.",
			disability: "Alert, in severe pain. Glucose 14.2.",
			exposure: "Small graze on the shin. Dusky patch, tenderness far beyond the redness, crepitus. Pain out of proportion to the skin."
		},
		investigations: [
			{
				id: "bloods",
				label: "FBC, U&E, CRP, lactate",
				appropriate: true,
				result: "WBC 18, CRP 310, creatinine 140, lactate 3.6. The bloods must not delay theatre."
			},
			{
				id: "cultures",
				label: "Blood cultures",
				appropriate: true,
				result: "Taken. Give the antibiotic now."
			},
			{
				id: "vbg",
				label: "Venous gas",
				appropriate: true,
				result: "Lactate 3.6, glucose 14. He is shocked."
			},
			{
				id: "scrotal",
				label: "Wait for an ultrasound of the leg",
				harmful: true,
				result: "The scan took an hour. The fascia does not wait for a picture."
			}
		],
		treatments: [
			{
				id: "fluids",
				label: "IV fluids",
				detail: "He is shocked. Resuscitate on the way to theatre, not instead of it.",
				core: true,
				delta: {
					sbp: 8,
					hr: -6
				}
			},
			{
				id: "antibiotic",
				label: "IV antibiotics for necrotising infection",
				detail: "Local policy, broad, immediately. Not oral flucloxacillin.",
				core: true,
				culturesBefore: true
			},
			{
				id: "oxygen",
				label: "Oxygen",
				detail: "He is hypoxic and shocked.",
				core: true,
				oxygen: true,
				delta: { spo2: 3 }
			},
			{
				id: "escalate",
				label: "Surgical registrar for theatre now",
				detail: "Pain out of proportion, crepitus, and shock is an operation. Not a ward bed for IV antibiotics alone.",
				core: true
			},
			{
				id: "analgesia",
				label: "Analgesia",
				detail: "The pain is severe. Give it, and still go to theatre.",
				credit: true
			},
			{
				id: "discharge",
				label: "Cellulitis, oral flucloxacillin, home",
				detail: "Crepitus and shock are not cellulitis.",
				dangerous: true,
				delta: {
					sbp: -12,
					hr: 10
				}
			}
		],
		differentials: [
			{
				id: "fasciitis",
				label: "Necrotising fasciitis",
				correct: true
			},
			{
				id: "cellulitis",
				label: "Cellulitis",
				close: true
			},
			{
				id: "dvt",
				label: "Deep vein thrombosis"
			}
		],
		lines: [{
			keys: [
				"pain",
				"leg",
				"cut",
				"graze"
			],
			reply: "It was a tiny cut. Now the pain is like nothing I've had. The tablets did nothing."
		}, {
			keys: ["diabetes", "sugar"],
			reply: "I've got diabetes. Sugars have been high."
		}],
		fallback: "Please, the leg is getting worse by the minute.",
		model: "Diabetic, pain out of proportion, dusky skin, crepitus, shock: necrotising fasciitis. Fluids, oxygen, immediate IV antibiotics, and a surgeon for theatre. Do not wait for imaging. Do not call it cellulitis.",
		revise: [
			"Necrotising fasciitis",
			"Pain out of proportion",
			"Sepsis in soft tissue infection"
		]
	},
	{
		id: "torsion",
		kind: "emergency",
		title: "Sudden testicular pain",
		bay: "Surgical assessment",
		patient: "Mr Blake",
		age: 16,
		allergy: "No known drug allergies",
		complaint: "Sudden left testicular pain and vomiting",
		area: "acute",
		brief: "Surgical assessment, 8 minutes. Mr Blake is 16. Left testicular pain started suddenly two hours ago while he was sitting. He has vomited. Time is testis. Do not wait for an ultrasound.",
		handover: "Nurse: 16-year-old, sudden left testicular pain at 18:00, it is now 20:10. Vomited twice. No urinary symptoms. He is embarrassed and in pain.",
		start: {
			hr: 108,
			sbp: 122,
			dbp: 74,
			rr: 18,
			spo2: 99,
			temp: 36.8,
			gcs: 15,
			glucose: 5.4
		},
		drift: { hr: .05 },
		exam: {
			airway: "Patent.",
			breathing: "Chest clear.",
			circulation: "Heart rate 108 from pain. Blood pressure 122/74. Warm.",
			disability: "Alert. In pain.",
			exposure: "Left testis high and exquisitely tender. Cremasteric reflex absent on the left. No urethral discharge. Abdomen soft."
		},
		investigations: [{
			id: "urine",
			label: "Urine dip",
			appropriate: true,
			result: "Clear. This is not an infection to explain the sudden pain."
		}, {
			id: "scrotal",
			label: "Scrotal ultrasound before theatre",
			harmful: true,
			result: "The scan delayed theatre by an hour. A dead testis does not show up in time to save it."
		}],
		treatments: [
			{
				id: "analgesia",
				label: "Analgesia now",
				detail: "He is in severe pain. Give it, and book theatre.",
				core: true
			},
			{
				id: "nbm",
				label: "Nil by mouth",
				detail: "He may be in theatre within the hour.",
				core: true
			},
			{
				id: "escalate",
				label: "Urology registrar for immediate exploration",
				detail: "Sudden pain, high testis, absent cremasteric reflex. Explore. Do not wait for imaging.",
				core: true
			},
			{
				id: "antibiotic",
				label: "Antibiotics and GP in the morning",
				detail: "This is not epididymitis. Waiting overnight loses the testis.",
				dangerous: true
			},
			{
				id: "discharge",
				label: "Reassurance, come back if worse",
				detail: "Two hours of torsion is already a long time.",
				dangerous: true
			}
		],
		differentials: [
			{
				id: "torsion",
				label: "Testicular torsion",
				correct: true
			},
			{
				id: "epididymitis",
				label: "Epididymo-orchitis",
				close: true
			},
			{
				id: "stone",
				label: "Ureteric stone"
			}
		],
		lines: [{
			keys: [
				"pain",
				"started",
				"sudden",
				"when"
			],
			reply: "It came on all at once, about two hours ago. I wasn't doing anything."
		}, {
			keys: [
				"urine",
				"sex",
				"discharge",
				"burn"
			],
			reply: "No burning, no discharge. I've just been sick with the pain."
		}],
		fallback: "It's the left one. It's really bad.",
		model: "Teenage boy, sudden testicular pain, vomiting, high-riding testis, absent cremasteric reflex: torsion. Analgesia, nil by mouth, urology for theatre now. Ultrasound is a delay, not a diagnosis.",
		revise: [
			"Testicular torsion",
			"Time is testis",
			"Epididymitis is the trap"
		]
	},
	{
		id: "preeclampsia",
		kind: "emergency",
		title: "Headache at 34 weeks",
		bay: "Maternity assessment",
		patient: "Mrs Grant",
		age: 32,
		allergy: "No known drug allergies",
		complaint: "Headache, seeing spots, and pain under the ribs",
		area: "acute",
		brief: "Maternity assessment, 8 minutes. Mrs Grant is 34 weeks. Headache, visual spots, and right upper quadrant pain. Blood pressure is 172/110. This is pre-eclampsia with severe features until obstetrics say otherwise.",
		handover: "Midwife: 32-year-old, 34 weeks, first baby. Headache since this morning, flashing lights, pain under the right ribs. Blood pressure 172/110. Urine dip protein 3+. Reflexes brisk. The baby has been moving.",
		start: {
			hr: 104,
			sbp: 172,
			dbp: 110,
			rr: 20,
			spo2: 98,
			temp: 36.7,
			gcs: 15,
			glucose: 4.8
		},
		drift: {
			sbp: .1,
			hr: .05
		},
		exam: {
			airway: "Patent. Talking.",
			breathing: "Chest clear. No pulmonary oedema. Saturations 98%.",
			circulation: "Heart rate 104, blood pressure 172/110. Well perfused. Brisk reflexes, two beats of clonus.",
			disability: "Alert. Headache. Flashing lights. Glucose 4.8. No focal weakness.",
			exposure: "Right upper quadrant tenderness. Uterus soft, not contracting. Proteinuria on the pad."
		},
		investigations: [
			{
				id: "bloods",
				label: "PET bloods: FBC, U&E, LFT",
				appropriate: true,
				result: "Platelets 92, ALT 180, creatinine 96. Haemolysis screen pending. Do not wait for the full set before you call obstetrics."
			},
			{
				id: "urine",
				label: "Urine protein",
				appropriate: true,
				result: "Protein 3+. This is not a urine infection."
			},
			{
				id: "ctg",
				label: "Cardiotocograph",
				appropriate: true,
				result: "The midwife has started it. You do not interpret it alone. The mother is the emergency in front of you."
			}
		],
		treatments: [
			{
				id: "labetalol",
				label: "Treat the blood pressure",
				detail: "172/110 with symptoms. Oral or IV labetalol as the maternity protocol, unless she is asthmatic. She is not.",
				core: true,
				delta: { sbp: -24 }
			},
			{
				id: "magnesium",
				label: "Magnesium sulphate",
				detail: "Severe features: headache, visual symptoms, clonus. Magnesium is for the seizure you are trying not to see. Follow the proforma, do not invent a dose.",
				core: true
			},
			{
				id: "escalate",
				label: "Obstetric registrar now",
				detail: "Pre-eclampsia with severe features at 34 weeks is a delivery conversation, not a GP review tomorrow.",
				core: true
			},
			{
				id: "discharge",
				label: "Rest at home and a blood pressure check tomorrow",
				detail: "Symptoms plus 172 systolic is not outpatient care.",
				dangerous: true,
				delta: { sbp: 8 }
			},
			{
				id: "ibuprofen",
				label: "Ibuprofen for the headache",
				detail: "NSAIDs are the wrong drug in pregnancy and in pre-eclampsia.",
				dangerous: true
			}
		],
		differentials: [
			{
				id: "preeclampsia",
				label: "Pre-eclampsia with severe features",
				correct: true
			},
			{
				id: "migraine",
				label: "Migraine in pregnancy",
				close: true
			},
			{
				id: "hellp",
				label: "HELLP syndrome"
			}
		],
		lines: [
			{
				keys: [
					"head",
					"see",
					"spots",
					"vision",
					"light"
				],
				reply: "My head is pounding and I keep seeing sparkles."
			},
			{
				keys: [
					"pain",
					"rib",
					"stomach",
					"baby",
					"move"
				],
				reply: "It hurts under my ribs on the right. The baby has been moving."
			},
			{
				keys: ["asthma", "allerg"],
				reply: "No asthma. No allergies."
			}
		],
		fallback: "I just don't feel right, and the headache won't go.",
		model: "34 weeks, headache, visual symptoms, RUQ pain, 172/110, proteinuria, brisk reflexes: pre-eclampsia with severe features. Control the pressure, magnesium, obstetric registrar now. Not a migraine, not ibuprofen, not home.",
		revise: [
			"Pre-eclampsia severe features",
			"Magnesium",
			"HELLP bloods"
		]
	},
	{
		id: "croup",
		kind: "emergency",
		title: "Barking cough",
		bay: "Children's assessment",
		patient: "Leo Ward",
		age: 2,
		allergy: "No known drug allergies",
		complaint: "Barking cough and noisy breathing",
		area: "acute",
		brief: "Children's assessment, 8 minutes. Leo is 2. He has a barking cough and stridor at rest. He is still swallowing. Do not look in the throat with a spatula. Steroid, oxygen if he needs it, and a paediatric senior.",
		handover: "Nurse: 2-year-old boy, coryza for a day, woke at 2am with a bark and a noise when he breathes. Stridor at rest. Saturations 94%. He is frightened but drooling is not a feature. His mother is with him.",
		start: {
			hr: 148,
			sbp: 96,
			dbp: 60,
			rr: 36,
			spo2: 94,
			temp: 37.8,
			gcs: 15,
			glucose: 5.2
		},
		drift: {
			rr: .08,
			spo2: -.03
		},
		exam: {
			airway: "Stridor at rest. Barking cough. No drooling. He is swallowing his saliva. Do not instrument the throat.",
			breathing: "Respiratory rate 36, saturations 94% on air. Tracheal tug and recessions. Chest otherwise clear.",
			circulation: "Heart rate 148, appropriate for distress. Warm. Capillary refill under 2 seconds.",
			disability: "Alert, frightened, sitting forward on his mother. Glucose 5.2.",
			exposure: "Temperature 37.8. No rash."
		},
		investigations: [{
			id: "cxr",
			label: "Chest X-ray",
			result: "Not needed for typical croup, and the department is the wrong place to upset him."
		}],
		treatments: [
			{
				id: "steroid",
				label: "Dexamethasone",
				detail: "Give the steroid. It is the treatment of croup. A nebulised adrenaline is for severe stridor, with a senior, not instead of the steroid.",
				core: true,
				delta: { rr: -4 }
			},
			{
				id: "oxygen",
				label: "Oxygen if saturations stay under 94",
				detail: "He is at 94% and working. Give oxygen without upsetting him.",
				core: true,
				oxygen: true,
				delta: { spo2: 4 }
			},
			{
				id: "escalate",
				label: "Paediatric registrar",
				detail: "Stridor at rest is not a discharge after one look. A senior sees him, and he stays.",
				core: true
			},
			{
				id: "throat",
				label: "Examine the throat with a spatula",
				detail: "You can turn partial obstruction into complete obstruction. Do not do it.",
				dangerous: true,
				delta: {
					spo2: -8,
					rr: 6
				}
			},
			{
				id: "antibiotic",
				label: "Antibiotics for a cold",
				detail: "Croup is viral. Antibiotics do not treat the stridor.",
				dangerous: true
			},
			{
				id: "discharge",
				label: "It's just a cough, home",
				detail: "Stridor at rest is not a cold you discharge at 3am.",
				dangerous: true,
				delta: { spo2: -4 }
			}
		],
		differentials: [
			{
				id: "croup",
				label: "Croup",
				correct: true
			},
			{
				id: "epiglottitis",
				label: "Epiglottitis",
				close: true
			},
			{
				id: "foreign",
				label: "Inhaled foreign body"
			}
		],
		lines: [{
			keys: [
				"cough",
				"noise",
				"bark",
				"night"
			],
			reply: "He woke up barking. The noise is there even when he's sitting still."
		}, {
			keys: [
				"swallow",
				"dribble",
				"eat",
				"drink"
			],
			reply: "He's swallowing. He's not drooling. He won't lie down."
		}],
		fallback: "He's frightened. That noise wasn't there this afternoon.",
		model: "Toddler, bark, stridor at rest, no drooling: croup. Dexamethasone, oxygen if hypoxic, paediatric review, and he stays. Do not put a spatula in the mouth. Epiglottitis is the one that drools and looks septic — this child is swallowing.",
		revise: [
			"Croup versus epiglottitis",
			"Dexamethasone",
			"Do not examine the throat"
		]
	},
	{
		id: "risk",
		kind: "emergency",
		title: "Doesn't want to be here",
		bay: "Liaison room",
		patient: "Mr Ellis",
		age: 23,
		allergy: "No known drug allergies",
		complaint: "Says he has a plan to end his life",
		area: "ward",
		brief: "Liaison, 8 minutes. Mr Ellis is 23, medically stable after an argument at home. He says he does not want to be here and that he has a plan. Assess risk. Do not sedate him. Do not send him home because he is calm.",
		handover: "Nurse: 23-year-old man, brought by his brother. No overdose you know of. He is alert, not intoxicated, and he has said he has thought about how he would kill himself. He wants to leave.",
		start: {
			hr: 92,
			sbp: 124,
			dbp: 76,
			rr: 16,
			spo2: 99,
			temp: 36.6,
			gcs: 15,
			glucose: 5
		},
		drift: {},
		exam: {
			airway: "Talking in full sentences.",
			breathing: "Chest clear. Not in respiratory distress.",
			circulation: "Heart rate 92, blood pressure 124/76. Warm and well perfused.",
			disability: "Alert, orientated, not intoxicated. Glucose 5.0. No head injury.",
			exposure: "No injuries. No tablets on him. He is calm, which is not the same as safe."
		},
		investigations: [
			{
				id: "glucose",
				label: "Capillary glucose",
				appropriate: true,
				result: "5.0 mmol/L. Not the cause of what he is saying."
			},
			{
				id: "ecg",
				label: "ECG",
				result: "Sinus rhythm. Useful if an overdose emerges. He denies taking anything."
			},
			{
				id: "paracetamol",
				label: "Paracetamol level if he discloses tablets",
				result: "He has not disclosed an overdose. If he does, follow TOXBASE. A level is not a substitute for the risk assessment."
			}
		],
		treatments: [
			{
				id: "escalate",
				label: "Psychiatry liaison before any discharge",
				detail: "Active suicidal plan is a same-day mental health assessment. You do not decide he can go.",
				core: true
			},
			{
				id: "psych",
				label: "Stay with him and ask psychiatry about the plan",
				detail: "Ask what he has thought of doing, whether he has the means, what stops him, and who is at home. Tell him what you are doing.",
				core: true
			},
			{
				id: "discharge",
				label: "He's calm, his brother can take him",
				detail: "Calm is not safe. A plan and a wish to leave is not a discharge.",
				dangerous: true
			},
			{
				id: "haloperidol",
				label: "IM haloperidol so he cannot leave",
				detail: "He is not aggressive. Sedation is not a risk assessment and it is not how you hold him.",
				dangerous: true
			},
			{
				id: "antidepressant",
				label: "Start sertraline and discharge",
				detail: "You do not start an antidepressant and send an actively suicidal man home.",
				dangerous: true
			}
		],
		differentials: [
			{
				id: "risk",
				label: "Depression with active suicidal plans",
				correct: true
			},
			{
				id: "adjust",
				label: "Situational distress only",
				close: true
			},
			{
				id: "psychosis",
				label: "Psychosis"
			}
		],
		lines: [
			{
				keys: [
					"plan",
					"kill",
					"die",
					"end",
					"harm",
					"hurt"
				],
				reply: "I've thought about it. I know how I'd do it. I don't want to talk about the detail with everyone listening."
			},
			{
				keys: [
					"home",
					"brother",
					"safe",
					"leave"
				],
				reply: "If you let me leave I'll tell my brother I'm fine. I just want to go."
			},
			{
				keys: [
					"hope",
					"future",
					"tomorrow",
					"protect",
					"stop"
				],
				reply: "Nothing really stops me at the moment. I don't see tomorrow being different."
			},
			{
				keys: [
					"tablet",
					"overdose",
					"drink",
					"alcohol"
				],
				reply: "I haven't taken anything. I don't want tablets from you either."
			}
		],
		fallback: "I shouldn't have come. Can I just go?",
		model: "Medically well, active plan, no protective factor he can name, wants to leave: this is a high-risk mental state. Stay, ask about the plan without demanding a performance, and psychiatry sees him before anyone discusses discharge. Do not sedate a calm man. Do not start an antidepressant as the exit.",
		revise: [
			"Suicide risk assessment",
			"Calm is not safe",
			"When liaison must see the patient"
		]
	}
];
var INTENSE_CASES = [
	{
		id: "rtc",
		kind: "emergency",
		title: "Road traffic collision",
		bay: "Resus",
		patient: "Mr Adeyemi",
		age: 24,
		allergy: "No known drug allergies",
		complaint: "Pedestrian hit by a car, screaming, pelvis and chest",
		area: "acute",
		handover: "Pedestrian versus car at about 40 miles an hour. He is screaming. There is blood on the right chest, a deformed pelvis, and a bleeding scalp. Catastrophic haemorrhage comes before the airway story. Paramedics have not put a binder on.",
		start: {
			hr: 138,
			sbp: 78,
			dbp: 48,
			rr: 30,
			spo2: 90,
			temp: 36.2,
			gcs: 14,
			glucose: 6.8,
			gcs: 14
		},
		drift: {
			sbp: -.55,
			spo2: -.12,
			hr: .35,
			gcs: -.03
		},
		exam: {
			airway: "Shouting in pain, so the airway is patent. Blood in the mouth. C-spine not cleared. No stridor.",
			breathing: "Respiratory rate 30, saturations 90% on air. Reduced air entry on the right. Chest wall tender. This may be a pneumothorax. Do not roll him until the pelvis is bound.",
			circulation: "Heart rate 138, blood pressure 78/48. Cool peripheries, capillary refill 5 seconds. Pelvis unstable. Scalp laceration pouring. External bleeding is not controlled.",
			disability: "GCS 14, eyes open, confused to place. Pupils equal. Glucose 6.8. He is in agony, not post-ictal.",
			exposure: "Open deformity of the pelvis. Right chest abrasion. No abdominal rigidity yet. Log-roll only after a binder and a senior."
		},
		investigations: [
			{
				id: "cxr",
				label: "Chest X-ray",
				appropriate: true,
				result: "Right pneumothorax. The film must not delay oxygen, blood, or the binder."
			},
			{
				id: "fast",
				label: "FAST scan",
				appropriate: true,
				result: "Free fluid in the pelvis. Not a reason to go to CT while the blood pressure is 78."
			},
			{
				id: "bloods",
				label: "FBC, clotting, crossmatch",
				appropriate: true,
				result: "Haemoglobin 112, which has not fallen yet. Base deficit will tell you more than the first haemoglobin."
			},
			{
				id: "cthead",
				label: "Pan-CT before resuscitation",
				harmful: true,
				result: "He arrested on the scanner. Unstable trauma does not go to CT."
			}
		],
		treatments: [
			{
				id: "oxygen",
				label: "High-flow oxygen",
				detail: "Fifteen litres via a non-rebreathe while you find the injuries.",
				core: true,
				oxygen: true,
				delta: { spo2: 6 }
			},
			{
				id: "binder",
				label: "Pelvic binder",
				detail: "At the level of the greater trochanters, before log-roll.",
				core: true,
				delta: { sbp: 8 }
			},
			{
				id: "txa",
				label: "Tranexamic acid",
				detail: "One gram within three hours of injury. Not a substitute for blood.",
				core: true
			},
			{
				id: "blood",
				label: "Major haemorrhage protocol",
				detail: "Blood, not a litre of crystalloid. Activate it out loud.",
				core: true,
				delta: {
					sbp: 16,
					hr: -12
				}
			},
			{
				id: "escalate",
				label: "Trauma team and theatres",
				detail: "Unstable pelvis and a chest injury is not a ward patient.",
				core: true
			},
			{
				id: "fluids",
				label: "Two litres of crystalloid",
				detail: "Clears the clot and delays blood. He needs blood.",
				dangerous: true,
				delta: { sbp: -6 }
			}
		],
		differentials: [
			{
				id: "pelvis",
				label: "Open-book pelvic fracture with chest injury",
				correct: true
			},
			{
				id: "bleed",
				label: "Isolated scalp laceration",
				close: true
			},
			{
				id: "head",
				label: "Isolated head injury"
			}
		],
		lines: [
			{
				keys: [
					"where",
					"hurt",
					"pain"
				],
				reply: "My hip. My chest. Don't move me. Please."
			},
			{
				keys: [
					"car",
					"happen",
					"hit"
				],
				reply: "I was on the crossing. The car didn't stop."
			},
			{
				keys: ["allerg"],
				reply: "Nothing. Don't ask me that again, it hurts."
			}
		],
		fallback: "It hurts. Stop. Do something.",
		model: "Control bleeding, bind the pelvis, oxygen, tranexamic acid, activate major haemorrhage, and call the trauma team. Do not send an unstable patient to CT. Do not drown him in crystalloid.",
		revise: [
			"<C>ABC",
			"Pelvic binder",
			"Major haemorrhage"
		]
	},
	{
		id: "gsw",
		kind: "emergency",
		title: "Gunshot wound",
		bay: "Resus",
		patient: "Mr Cole",
		age: 31,
		allergy: "No known drug allergies",
		complaint: "Shot in the chest and abdomen, shouting",
		area: "acute",
		handover: "One gunshot. Entry at the right lower chest, no exit wound found. He is pale, shouting, and getting quieter. Police are outside. This is a trauma call, not a conversation about the weapon.",
		start: {
			hr: 146,
			sbp: 72,
			dbp: 44,
			rr: 34,
			spo2: 88,
			temp: 36,
			gcs: 13,
			glucose: 7.2
		},
		drift: {
			sbp: -.7,
			spo2: -.15,
			hr: .4,
			gcs: -.04
		},
		exam: {
			airway: "Hoarse shouting. Airway patent. Blood at the lips. Keep the neck still until a senior says otherwise.",
			breathing: "Saturations 88%. Reduced breath sounds on the right. Neck veins not obviously distended. Cover a sucking wound if you find one. Do not poke the tract.",
			circulation: "Blood pressure 72/44, heart rate 146. Cool, shut down. Abdomen rigid. Two wide-bore cannulae, blood, not saline.",
			disability: "GCS 13. Moving all limbs. No lateralising sign. Glucose 7.2.",
			exposure: "Single entry, right lower chest at the costal margin. No exit. Do not probe it. Log-roll only with a team, looking for a posterior wound."
		},
		investigations: [
			{
				id: "cxr",
				label: "Chest X-ray in resus",
				appropriate: true,
				result: "Right haemothorax. It does not replace blood and a surgeon."
			},
			{
				id: "fast",
				label: "FAST",
				appropriate: true,
				result: "Free fluid in the abdomen. Theatre, not a pan-CT, while he is this shocked."
			},
			{
				id: "bloods",
				label: "Crossmatch and venous gas",
				appropriate: true,
				result: "Lactate 7. Haemoglobin 104 and falling behind the bleeding."
			},
			{
				id: "cthead",
				label: "CT before theatre",
				harmful: true,
				result: "The blood pressure was 72. He did not survive the transfer."
			}
		],
		treatments: [
			{
				id: "oxygen",
				label: "High-flow oxygen",
				detail: "Non-rebreathe, 15 litres.",
				core: true,
				oxygen: true,
				delta: { spo2: 6 }
			},
			{
				id: "blood",
				label: "Major haemorrhage protocol",
				detail: "Say it. Blood products now.",
				core: true,
				delta: {
					sbp: 14,
					hr: -10
				}
			},
			{
				id: "txa",
				label: "Tranexamic acid",
				detail: "Give it early. It is not the operation.",
				core: true
			},
			{
				id: "escalate",
				label: "Trauma surgeon and anaesthetist now",
				detail: "Penetrating torso trauma with shock goes to theatre.",
				core: true
			},
			{
				id: "seal",
				label: "Occlusive dressing if the wound sucks",
				detail: "Three sides if you were taught that. Do not pack a chest with a finger.",
				credit: true,
				delta: { spo2: 3 }
			},
			{
				id: "probe",
				label: "Probe the wound to see how deep",
				detail: "You will worsen the bleeding and you will not learn the tract.",
				dangerous: true,
				delta: { sbp: -12 }
			}
		],
		differentials: [
			{
				id: "torso",
				label: "Penetrating thoracoabdominal injury",
				correct: true
			},
			{
				id: "chest",
				label: "Isolated pneumothorax",
				close: true
			},
			{
				id: "abdomen",
				label: "Abdominal wall wound only"
			}
		],
		lines: [
			{
				keys: [
					"shot",
					"gun",
					"happen"
				],
				reply: "I got shot. I don't know who. It burns."
			},
			{
				keys: [
					"pain",
					"hurt",
					"where"
				],
				reply: "My chest and my stomach. Don't press."
			},
			{
				keys: ["allerg"],
				reply: "No. Please hurry."
			}
		],
		fallback: "I'm bleeding. Don't leave.",
		model: "Oxygen, do not probe the wound, major haemorrhage, tranexamic acid, and a surgeon now. Unstable penetrating trauma does not go to CT.",
		revise: [
			"Penetrating trauma",
			"Major haemorrhage",
			"Do not probe"
		]
	},
	{
		id: "phaeo",
		kind: "emergency",
		title: "Phaeochromocytoma crisis",
		bay: "Resus",
		patient: "Mrs Shah",
		age: 46,
		allergy: "No known drug allergies",
		complaint: "Pounding headache, sweating, and a blood pressure you can feel",
		area: "acute",
		handover: "She has had spells of headache, sweat and palpitations for a year. Today the headache is the worst, she is soaking, and the blood pressure will not sit still. A clinic letter mentions a left adrenal mass. Do not start a beta blocker first.",
		start: {
			hr: 132,
			sbp: 214,
			dbp: 118,
			rr: 26,
			spo2: 97,
			temp: 37.6,
			gcs: 15,
			glucose: 9.4
		},
		drift: {
			sbp: .45,
			hr: .25,
			gcs: -.01
		},
		exam: {
			airway: "Talking in full sentences between the pain. Airway patent.",
			breathing: "Respiratory rate 26, saturations 97% on air. Chest clear. The tachypnoea is pain and catecholamines, not pneumonia.",
			circulation: "Blood pressure 214/118 and swinging. Heart rate 132, bounding. Cool then flushed. No radio-femoral delay.",
			disability: "GCS 15. Severe headache. Pupils equal. Glucose 9.4. Not a focal stroke on this pass, but the pressure is dangerous.",
			exposure: "Sweating through the gown. No rash. A letter in her bag: adrenal incidentaloma, awaiting endocrine clinic."
		},
		investigations: [
			{
				id: "ecg",
				label: "ECG",
				appropriate: true,
				result: "Sinus tachycardia. No ST elevation. A beta blocker is still the wrong first drug."
			},
			{
				id: "bloods",
				label: "Metanephrines and glucose",
				appropriate: true,
				result: "Send plasma metanephrines before treatment if you can, but do not wait for them to treat the crisis."
			},
			{
				id: "cthead",
				label: "CT head",
				appropriate: true,
				result: "No bleed. The headache is the crisis, not a subarachnoid, on this scan."
			}
		],
		treatments: [
			{
				id: "alpha",
				label: "Phentolamine or intravenous nicardipine",
				detail: "Alpha blockade or a vasodilator first. Say the drug and call endocrine.",
				core: true,
				delta: {
					sbp: -40,
					hr: -10
				}
			},
			{
				id: "escalate",
				label: "Endocrine and critical care",
				detail: "A phaeochromocytoma crisis is not a ward beta blocker.",
				core: true
			},
			{
				id: "rate",
				label: "Intravenous bisoprolol first",
				detail: "Beta blockade before alpha blockade leaves the alpha surge unopposed. The pressure rises.",
				dangerous: true,
				delta: {
					sbp: 20,
					hr: -20
				}
			},
			{
				id: "oxygen",
				label: "Oxygen",
				detail: "Saturations are 97%. Not the treatment.",
				oxygen: true
			}
		],
		differentials: [
			{
				id: "phaeo",
				label: "Phaeochromocytoma crisis",
				correct: true
			},
			{
				id: "sah",
				label: "Subarachnoid haemorrhage",
				close: true
			},
			{
				id: "acs",
				label: "Acute coronary syndrome"
			}
		],
		lines: [
			{
				keys: [
					"head",
					"pain",
					"worst"
				],
				reply: "My head is bursting. I'm dripping with sweat."
			},
			{
				keys: [
					"spell",
					"before",
					"palpitation",
					"sweat"
				],
				reply: "I've had turns like this for a year. They said it was panic. It isn't."
			},
			{
				keys: [
					"adrenal",
					"scan",
					"letter"
				],
				reply: "They found something on my adrenal gland. The clinic is next month."
			},
			{
				keys: ["allerg"],
				reply: "No allergies."
			}
		],
		fallback: "The headache is worse. My heart is hammering.",
		model: "Recognise a catecholamine crisis. Do not give a beta blocker first. Control the pressure with an alpha blocker or a vasodilator, check the glucose, and call endocrine and critical care. A CT head is reasonable for the worst headache, but it is not the treatment.",
		revise: [
			"Phaeochromocytoma",
			"Alpha before beta",
			"Hypertensive crisis"
		]
	},
	{
		id: "malaria",
		kind: "emergency",
		title: "Severe malaria",
		bay: "Resus",
		patient: "Mr Okonkwo",
		age: 38,
		allergy: "No known drug allergies",
		complaint: "Fever after Nigeria, now confused and yellow",
		area: "acute",
		handover: "Returned from Lagos ten days ago. Fever, rigors, then jaundice and confusion this morning. No malaria prophylaxis. A blood film has not been done. This is severe falciparum until the film says otherwise. He is not a 'viral illness' to send home.",
		start: {
			hr: 124,
			sbp: 96,
			dbp: 58,
			rr: 28,
			spo2: 94,
			temp: 39.4,
			gcs: 13,
			glucose: 2.6
		},
		drift: {
			gcs: -.05,
			sbp: -.25,
			glucose: -.02,
			spo2: -.04
		},
		exam: {
			airway: "Talking, muddled. Airway patent. No stridor.",
			breathing: "Respiratory rate 28, saturations 94% on air. Chest clear. The acidosis of severe malaria can look like this.",
			circulation: "Heart rate 124, blood pressure 96/58. Warm peripheries. Capillary refill 3 seconds. No rash.",
			disability: "GCS 13. No focal neurology. Glucose 2.6. Check it and treat it. Cerebral malaria is a diagnosis after the sugar.",
			exposure: "Jaundiced. Temperature 39.4. No petechiae. Spleen tip just palpable. Travel history is the examination."
		},
		investigations: [
			{
				id: "film",
				label: "Malaria film and antigen",
				appropriate: true,
				result: "Falciparum. Parasitaemia 8 percent. This is severe malaria."
			},
			{
				id: "glucose",
				label: "Capillary glucose",
				appropriate: true,
				result: "2.6 mmol/L. Treat the hypo while the film is looked at."
			},
			{
				id: "bloods",
				label: "FBC, lactate, clotting, bilirubin",
				appropriate: true,
				result: "Haemoglobin 78, platelets 42, bilirubin 90, lactate 5.1. Severe malaria criteria."
			},
			{
				id: "lp",
				label: "Lumbar puncture before treatment",
				harmful: true,
				result: "The delay mattered. Glucose and antimalarials come first in this story."
			}
		],
		treatments: [
			{
				id: "dextrose",
				label: "Intravenous glucose",
				detail: "2.6 is a hypo. Give glucose now.",
				core: true,
				delta: {
					glucose: 3,
					gcs: 1
				}
			},
			{
				id: "artesunate",
				label: "Intravenous artesunate",
				detail: "Severe falciparum is intravenous artesunate, not oral proguanil. Call infectious diseases for the supply.",
				core: true,
				delta: { temp: -.3 }
			},
			{
				id: "escalate",
				label: "Infectious diseases and critical care",
				detail: "Parasitaemia, confusion and acidosis are not an ambulatory problem.",
				core: true
			},
			{
				id: "oxygen",
				label: "Oxygen to target",
				detail: "He is at 94%. A controlled amount, not the treatment of the parasite.",
				credit: true,
				oxygen: true,
				delta: { spo2: 3 }
			},
			{
				id: "discharge",
				label: "Viral illness, home",
				detail: "Fever after West Africa with confusion is not a discharge.",
				dangerous: true,
				delta: {
					gcs: -2,
					sbp: -10
				}
			}
		],
		differentials: [
			{
				id: "malaria",
				label: "Severe falciparum malaria",
				correct: true
			},
			{
				id: "sepsis",
				label: "Bacterial sepsis",
				close: true
			},
			{
				id: "hep",
				label: "Viral hepatitis"
			}
		],
		lines: [
			{
				keys: [
					"travel",
					"nigeria",
					"lagos",
					"abroad"
				],
				reply: "Lagos. I came back ten days ago. I didn't take the tablets."
			},
			{
				keys: [
					"fever",
					"hot",
					"shiver"
				],
				reply: "I've been shaking with fever since Tuesday."
			},
			{
				keys: [
					"yellow",
					"urine",
					"jaundice"
				],
				reply: "My wife says I'm yellow. My urine is dark."
			},
			{
				keys: ["allerg"],
				reply: "No drug allergies."
			}
		],
		fallback: "I'm so hot. My head isn't right.",
		model: "Travel plus fever plus confusion is severe malaria until a film says no. Check glucose and treat it. Intravenous artesunate, not oral prophylaxis. Call infectious diseases. Do not send him home.",
		revise: [
			"Severe malaria",
			"Glucose",
			"Artesunate"
		]
	}
];
var CASES = [
	{
		id: "sepsis",
		kind: "emergency",
		title: "Sepsis",
		bay: "Emergency bay",
		patient: "Mr Ellis",
		age: 68,
		allergy: "Penicillin — anaphylaxis",
		complaint: "Breathless, fever, muddled",
		handover: "Nurse: 68-year-old man, breathless since yesterday, cough for three days. Observations are falling. His wife says he is not himself.",
		start: {
			hr: 124,
			sbp: 88,
			dbp: 52,
			rr: 28,
			spo2: 91,
			temp: 38.8,
			gcs: 14,
			glucose: 6.4
		},
		drift: {
			hr: .35,
			sbp: -.18,
			spo2: -.08,
			rr: .06,
			temp: .004
		},
		exam: {
			airway: "Patent. Short sentences. No stridor.",
			breathing: "Respiratory rate 28, saturations 91% on air. Crackles and bronchial breathing at the right base.",
			circulation: "Heart rate 124, blood pressure 88/52. Cool hands, capillary refill 4 seconds.",
			disability: "GCS 14 (E4 V4 M6). Confused to time. Glucose 6.4. Pupils equal and reactive.",
			exposure: "Temperature 38.8. No rash. No swollen calf. Mild right-sided abdominal tenderness."
		},
		investigations: [
			{
				id: "bloods",
				label: "FBC, U&E, CRP",
				appropriate: true,
				result: "WBC 18.4, neutrophils 15.1, CRP 246. Na 138, K 4.1, creatinine 118."
			},
			{
				id: "lactate",
				label: "Lactate",
				appropriate: true,
				result: "Lactate 3.8 mmol/L."
			},
			{
				id: "cultures",
				label: "Blood cultures",
				appropriate: true,
				result: "Two sets taken. No growth yet — that is expected. The useful act was taking them."
			},
			{
				id: "cxr",
				label: "Chest X-ray",
				appropriate: true,
				result: "Consolidation at the right base. No pneumothorax."
			},
			{
				id: "vbg",
				label: "Venous gas",
				appropriate: true,
				result: "pH 7.31, HCO3 18, glucose 6.4. Metabolic acidosis."
			},
			{
				id: "cthead",
				label: "CT head",
				harmful: true,
				result: "No focal neurology was documented. CT is normal and has delayed treatment."
			}
		],
		treatments: [
			{
				id: "oxygen",
				label: "Oxygen, target 94–98%",
				detail: "Controlled oxygen.",
				core: true,
				oxygen: true,
				delta: {
					spo2: 6,
					rr: -3
				}
			},
			{
				id: "fluids",
				label: "Crystalloid 500 ml bolus",
				detail: "For hypotension.",
				core: true,
				delta: {
					sbp: 16,
					dbp: 8,
					hr: -10
				}
			},
			{
				id: "antibiotic",
				label: "IV antibiotic that avoids penicillin",
				detail: "Allergy is on the board.",
				core: true,
				culturesBefore: true,
				delta: { temp: -.3 }
			},
			{
				id: "escalate",
				label: "Senior and critical care review",
				detail: "Shock and lactate are not a ward problem.",
				core: true
			},
			{
				id: "coamox",
				label: "Co-amoxiclav",
				detail: "A penicillin. Read the allergy.",
				dangerous: true,
				delta: {
					sbp: -12,
					hr: 14
				}
			}
		],
		differentials: [
			{
				id: "sepsis",
				label: "Sepsis from pneumonia",
				correct: true
			},
			{
				id: "cap",
				label: "Pneumonia without organ dysfunction",
				close: true
			},
			{
				id: "pe",
				label: "Pulmonary embolism"
			},
			{
				id: "acs",
				label: "Acute coronary syndrome"
			}
		],
		lines: [
			{
				keys: [
					"breath",
					"brought",
					"happen",
					"wrong",
					"cough"
				],
				reply: "I've been getting more breathless since yesterday. The cough started three days ago."
			},
			{
				keys: ["pain", "chest"],
				reply: "It's not really a pain. I just can't catch my breath."
			},
			{
				keys: ["smok"],
				reply: "I stopped ten years ago. I used to smoke twenty a day."
			},
			{
				keys: ["allerg", "penicillin"],
				reply: "Penicillin. My throat swelled the last time I was given it."
			},
			{
				keys: [
					"history",
					"pressure",
					"diabetes",
					"tablet",
					"medic"
				],
				reply: "High blood pressure. I take amlodipine. No diabetes."
			},
			{
				keys: [
					"confus",
					"wife",
					"mudd",
					"himself"
				],
				reply: "I feel muddled. My wife says I've been talking nonsense."
			},
			{
				keys: [
					"fever",
					"shiver",
					"temper",
					"hot"
				],
				reply: "I was shivering all night and I'm burning up."
			}
		],
		fallback: "Sorry doctor, I can't say much. I'm too breathless.",
		model: "A–E, oxygen to 94–98%, lactate and cultures before antibiotics, chest X-ray, 500 ml crystalloid for the low blood pressure, a non-penicillin antibiotic, and critical care review. Co-amoxiclav is contraindicated.",
		revise: [
			"Sepsis Six",
			"Penicillin allergy",
			"NEWS2 and lactate"
		]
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
		start: {
			hr: 122,
			sbp: 132,
			dbp: 78,
			rr: 32,
			spo2: 90,
			temp: 36.8,
			gcs: 15,
			glucose: 5.6
		},
		drift: {
			hr: .25,
			spo2: -.1,
			rr: .08
		},
		exam: {
			airway: "Patent. Exhausted. Only a few words at a time.",
			breathing: "Rate 32, saturations 90% on air. Widespread wheeze, poor air entry, hyperinflated chest.",
			circulation: "Heart rate 122. Blood pressure is maintained. No oedema.",
			disability: "Agitated but GCS 15. Glucose normal. No focal signs.",
			exposure: "Working hard. No rash. No injury."
		},
		investigations: [
			{
				id: "peak",
				label: "Peak flow",
				appropriate: true,
				result: "140 L/min. Her predicted peak flow is about 420 — roughly a third."
			},
			{
				id: "cxr",
				label: "Chest X-ray",
				appropriate: true,
				result: "Hyperinflation. No pneumothorax."
			},
			{
				id: "vbg",
				label: "Venous gas",
				appropriate: true,
				result: "pH 7.34, pCO2 5.8. A normal carbon dioxide in asthma this severe is a warning, not a comfort."
			},
			{
				id: "bloods",
				label: "Bloods",
				appropriate: true,
				result: "WBC 11, CRP 8, electrolytes normal. Not an infective picture."
			},
			{
				id: "ctpa",
				label: "CT pulmonary angiogram",
				harmful: true,
				result: "This delays nebulisers. The picture is asthma, not a primary embolism workup."
			}
		],
		treatments: [
			{
				id: "oxygen",
				label: "Oxygen, target 94–98%",
				detail: "Not dry air.",
				core: true,
				oxygen: true,
				delta: { spo2: 6 }
			},
			{
				id: "salbutamol",
				label: "Salbutamol nebuliser",
				detail: "Back to back if needed.",
				core: true,
				delta: {
					rr: -6,
					hr: -4,
					spo2: 2
				}
			},
			{
				id: "ipratropium",
				label: "Ipratropium nebuliser",
				detail: "Add it in severe asthma.",
				core: true,
				delta: { rr: -3 }
			},
			{
				id: "steroid",
				label: "Steroid now",
				detail: "Prednisolone or hydrocortisone.",
				core: true
			},
			{
				id: "escalate",
				label: "Senior review for life-threatening features",
				detail: "Few words, hypoxia, tiring.",
				core: true
			},
			{
				id: "blocker",
				label: "Beta-blocker for the heart rate",
				detail: "The tachycardia is the asthma.",
				dangerous: true,
				delta: {
					spo2: -5,
					rr: 4
				}
			}
		],
		differentials: [
			{
				id: "asthma",
				label: "Acute severe asthma",
				correct: true
			},
			{
				id: "pneumo",
				label: "Pneumothorax",
				close: true
			},
			{
				id: "pe",
				label: "Pulmonary embolism"
			},
			{
				id: "panic",
				label: "Panic attack"
			}
		],
		lines: [
			{
				keys: [
					"breath",
					"brought",
					"happen",
					"chest",
					"tight"
				],
				reply: "My chest is tight. The blue inhaler isn't doing anything."
			},
			{
				keys: [
					"inhal",
					"trigger",
					"cold",
					"cat"
				],
				reply: "I've had a cold. I've used the blue inhaler about ten times since midnight."
			},
			{
				keys: ["smok"],
				reply: "I don't smoke."
			},
			{
				keys: ["allerg"],
				reply: "No drug allergies. Cats set me off."
			},
			{
				keys: [
					"hospital",
					"icu",
					"vent",
					"before"
				],
				reply: "I've been admitted twice. I've never been on a ventilator."
			},
			{
				keys: [
					"speak",
					"word",
					"senten"
				],
				reply: "I can only get a few words out."
			}
		],
		fallback: "Can't… talk… much.",
		model: "Severe asthma: oxygen to 94–98%, back-to-back salbutamol, ipratropium, steroid, peak flow, a gas, and senior help. A normal CO2 is not reassuring. Do not give a beta-blocker.",
		revise: [
			"BTS/SIGN acute asthma",
			"Life-threatening features",
			"Normal CO2"
		]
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
		start: {
			hr: 98,
			sbp: 148,
			dbp: 88,
			rr: 20,
			spo2: 97,
			temp: 36.6,
			gcs: 15,
			glucose: 7.1
		},
		drift: {
			hr: .15,
			sbp: -.05
		},
		exam: {
			airway: "Patent. Speaking in full sentences.",
			breathing: "Chest clear. Saturations 97% on air. No wheeze.",
			circulation: "Clammy, heart rate 98, blood pressure 148/88. No murmur. No oedema.",
			disability: "Alert, GCS 15. Glucose 7.1.",
			exposure: "No rash. No chest wall tenderness that explains this pain."
		},
		investigations: [
			{
				id: "ecg",
				label: "12-lead ECG",
				appropriate: true,
				result: "ST elevation in V2 to V4 with reciprocal change in the inferior leads. Anterior ST-elevation pattern."
			},
			{
				id: "troponin",
				label: "Troponin",
				appropriate: true,
				result: "46 ng/L, above the lab cutoff. Do not wait for a second sample before reperfusion if the ECG is already diagnostic."
			},
			{
				id: "bloods",
				label: "Bloods",
				appropriate: true,
				result: "Haemoglobin 138, creatinine 90, potassium 4.0."
			},
			{
				id: "cxr",
				label: "Chest X-ray",
				appropriate: true,
				result: "No oedema. Mediastinum not widened."
			},
			{
				id: "dimer",
				label: "D-dimer",
				harmful: true,
				result: "Not useful once the ECG shows ST elevation. It delays the catheter lab."
			}
		],
		treatments: [
			{
				id: "aspirin",
				label: "Aspirin 300 mg",
				detail: "If no true allergy.",
				core: true
			},
			{
				id: "escalate",
				label: "Activate the primary PCI pathway",
				detail: "This ECG should not wait on the ward.",
				core: true
			},
			{
				id: "gtn",
				label: "GTN if blood pressure allows",
				detail: "He is not hypotensive.",
				credit: true,
				delta: { sbp: -8 }
			},
			{
				id: "morphine",
				label: "Titrate analgesia",
				detail: "Pain is still severe.",
				credit: true
			},
			{
				id: "discharge",
				label: "Discharge on an antacid",
				detail: "The pain is cardiac until proven otherwise.",
				dangerous: true,
				delta: {
					hr: 8,
					sbp: -10
				}
			}
		],
		differentials: [
			{
				id: "stemi",
				label: "Anterior ST-elevation myocardial infarction",
				correct: true
			},
			{
				id: "nstemi",
				label: "Non-ST elevation acute coronary syndrome",
				close: true
			},
			{
				id: "peri",
				label: "Pericarditis"
			},
			{
				id: "reflux",
				label: "Reflux"
			}
		],
		lines: [
			{
				keys: [
					"pain",
					"chest",
					"brought",
					"happen"
				],
				reply: "Heavy pressure in the middle of my chest since six. It goes down my left arm and into my jaw."
			},
			{
				keys: [
					"sweat",
					"sick",
					"nausea",
					"clam"
				],
				reply: "I'm clammy and I felt sick in the ambulance."
			},
			{
				keys: ["smok"],
				reply: "I still smoke, about fifteen a day."
			},
			{
				keys: ["allerg"],
				reply: "No allergies."
			},
			{
				keys: [
					"diabet",
					"heart",
					"pressure",
					"history",
					"before"
				],
				reply: "High blood pressure and type 2 diabetes. I've never had a heart attack."
			},
			{
				keys: [
					"worse",
					"exert",
					"walk"
				],
				reply: "It started while I was sitting down. It hasn't gone."
			}
		],
		fallback: "The pain is still there. Please don't leave it.",
		model: "ECG within minutes, aspirin 300 mg, analgesia, and immediate reperfusion pathway for anterior ST elevation. Do not discharge. Do not wait on a second troponin. Routine oxygen is unnecessary at 97%.",
		revise: [
			"STEMI ECG",
			"Reperfusion pathway",
			"Aspirin"
		]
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
		start: {
			hr: 120,
			sbp: 102,
			dbp: 64,
			rr: 30,
			spo2: 98,
			temp: 36.4,
			gcs: 15,
			glucose: 28
		},
		drift: {
			hr: .2,
			glucose: .04,
			sbp: -.08
		},
		exam: {
			airway: "Patent.",
			breathing: "Deep Kussmaul breathing. Sweet breath. Chest clear. Saturations maintained.",
			circulation: "Dry mouth, heart rate 120, blood pressure 102/64, cool peripheries.",
			disability: "Tired but GCS 15. Fingerstick glucose reads high.",
			exposure: "Reduced skin turgor. Abdomen soft. No foot infection."
		},
		investigations: [
			{
				id: "glucose",
				label: "Lab glucose",
				appropriate: true,
				result: "Glucose 28.4 mmol/L."
			},
			{
				id: "ketones",
				label: "Blood ketones",
				appropriate: true,
				result: "Ketones 5.2 mmol/L."
			},
			{
				id: "vbg",
				label: "Venous gas",
				appropriate: true,
				result: "pH 7.12, bicarbonate 8, potassium 5.4, glucose 28. Acidosis with a high potassium that will fall once insulin starts."
			},
			{
				id: "bloods",
				label: "U&E",
				appropriate: true,
				result: "Sodium 132, potassium 5.4, urea 10.2, creatinine 102."
			},
			{
				id: "ctap",
				label: "CT abdomen",
				harmful: true,
				result: "The abdomen is soft. This delays fluid and insulin."
			}
		],
		treatments: [
			{
				id: "fluids",
				label: "Start IV crystalloid",
				detail: "Fluids first in DKA.",
				core: true,
				delta: {
					sbp: 12,
					hr: -8
				}
			},
			{
				id: "insulin",
				label: "Fixed-rate IV insulin once fluids are running",
				detail: "Not a subcutaneous sliding scale.",
				core: true,
				delta: { glucose: -6 }
			},
			{
				id: "potassium",
				label: "Plan potassium replacement as it falls",
				detail: "Potassium is 5.4 now. Do not bolus it. It will drop with insulin.",
				core: true
			},
			{
				id: "escalate",
				label: "Senior review, consider HDU",
				detail: "pH is 7.12.",
				core: true
			},
			{
				id: "discharge",
				label: "Subcutaneous insulin and send home",
				detail: "This is acidosis, not a missed meal.",
				dangerous: true,
				delta: {
					glucose: 2,
					hr: 6
				}
			}
		],
		differentials: [
			{
				id: "dka",
				label: "Diabetic ketoacidosis",
				correct: true
			},
			{
				id: "hhs",
				label: "Hyperosmolar hyperglycaemic state",
				close: true
			},
			{
				id: "gastro",
				label: "Gastroenteritis alone"
			},
			{
				id: "sepsis",
				label: "Sepsis with no ketosis"
			}
		],
		lines: [
			{
				keys: [
					"vomit",
					"sick",
					"pain",
					"brought",
					"happen",
					"stomach"
				],
				reply: "I've been vomiting since yesterday and my stomach hurts. I'm so thirsty."
			},
			{
				keys: [
					"insulin",
					"diabet",
					"dose"
				],
				reply: "Type 1. I ran out of insulin two days ago."
			},
			{
				keys: ["breath"],
				reply: "My breathing feels heavy and deep. I don't know why."
			},
			{
				keys: ["allerg"],
				reply: "No drug allergies."
			},
			{
				keys: ["alcohol", "drink"],
				reply: "I haven't been drinking alcohol. Just water, and I can't keep it down."
			},
			{
				keys: [
					"sugar",
					"glucose",
					"meter"
				],
				reply: "The meter at home just said high."
			}
		],
		fallback: "I feel awful. Can I have something for the sickness?",
		model: "DKA: glucose, ketones and a gas, IV fluid first, fixed-rate insulin, a potassium plan (high now, it will fall — do not bolus), and senior review. Do not discharge on a subcutaneous scale.",
		revise: [
			"JBDS DKA",
			"Potassium shift",
			"Fluid before insulin"
		]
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
		start: {
			hr: 110,
			sbp: 108,
			dbp: 68,
			rr: 26,
			spo2: 92,
			temp: 38.4,
			gcs: 15,
			glucose: 6.1
		},
		drift: {
			hr: .18,
			spo2: -.06,
			temp: .004,
			rr: .04
		},
		exam: {
			airway: "Patent. Talking in phrases.",
			breathing: "Rate 26, saturations 92% on air. Dull right base with bronchial breathing and crackles.",
			circulation: "Warm. Heart rate 110, blood pressure 108/68. Capillary refill normal.",
			disability: "Alert, GCS 15. Glucose 6.1.",
			exposure: "Fever 38.4. No rash. No calf swelling."
		},
		investigations: [
			{
				id: "cxr",
				label: "Chest X-ray",
				appropriate: true,
				result: "Consolidation in the right lower zone."
			},
			{
				id: "bloods",
				label: "FBC, U&E, CRP",
				appropriate: true,
				result: "WBC 16.2, CRP 168, urea 8.9, creatinine 96. Urea above 7 adds a CURB-65 point."
			},
			{
				id: "lactate",
				label: "Lactate",
				appropriate: true,
				result: "Lactate 1.6 mmol/L."
			},
			{
				id: "cultures",
				label: "Blood cultures",
				appropriate: true,
				result: "Taken. Result pending."
			},
			{
				id: "ctpa",
				label: "CT pulmonary angiogram",
				harmful: true,
				result: "Focal signs point to pneumonia. This is not the first test."
			}
		],
		treatments: [
			{
				id: "oxygen",
				label: "Oxygen, target 94–98%",
				detail: "He is not a retainer on the history given.",
				core: true,
				oxygen: true,
				delta: {
					spo2: 5,
					rr: -2
				}
			},
			{
				id: "antibiotic",
				label: "Severity-guided antibiotic",
				detail: "No drug allergy. Use CURB-65, not a guess.",
				core: true,
				delta: { temp: -.2 }
			},
			{
				id: "fluids",
				label: "Oral or IV fluid, he is not shocked",
				detail: "Blood pressure is acceptable.",
				credit: true
			},
			{
				id: "opioid",
				label: "Strong opioid to stop the cough",
				detail: "That will suppress his breathing.",
				dangerous: true,
				delta: {
					spo2: -4,
					rr: -3,
					gcs: -1
				}
			}
		],
		differentials: [
			{
				id: "cap",
				label: "Community-acquired pneumonia, moderate to severe",
				correct: true
			},
			{
				id: "copd",
				label: "COPD exacerbation alone",
				close: true
			},
			{
				id: "pe",
				label: "Pulmonary embolism"
			},
			{
				id: "hap",
				label: "Hospital-acquired pneumonia"
			}
		],
		lines: [
			{
				keys: [
					"cough",
					"breath",
					"brought",
					"happen",
					"fever"
				],
				reply: "Cough and fever for four days. Now I'm breathless just walking to the toilet."
			},
			{
				keys: [
					"sputum",
					"phlegm",
					"green",
					"colour"
				],
				reply: "The phlegm is thick and green."
			},
			{
				keys: ["smok"],
				reply: "I stopped five years ago."
			},
			{
				keys: ["allerg"],
				reply: "No allergies."
			},
			{
				keys: [
					"copd",
					"history",
					"inhal",
					"oxygen"
				],
				reply: "Mild COPD. Inhalers only. I've never had home oxygen."
			},
			{
				keys: ["pain"],
				reply: "A sharp pain on the right when I breathe in."
			}
		],
		fallback: "I just need to get my breath, doctor.",
		model: "Focal chest signs, hypoxia and a fever: oxygen, a chest X-ray, bloods including urea for CURB-65, cultures if you are treating as severe, and an antibiotic matched to severity. Do not sedate the cough.",
		revise: [
			"CURB-65",
			"Community vs hospital pneumonia",
			"Oxygen targets"
		]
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
		handover: "The CT shows a lung mass with nodes, in keeping with lung cancer. She knows the scan was looking for a cause of her cough and weight loss. She has not been told the result. Her daughter is at work.",
		start: {
			hr: 96,
			sbp: 138,
			dbp: 82,
			rr: 18,
			spo2: 98,
			temp: 36.7,
			gcs: 15,
			glucose: 5.4
		},
		drift: {},
		exam: {
			airway: "Speaking freely.",
			breathing: "Comfortable at rest. Occasional dry cough.",
			circulation: "Warm, well perfused.",
			disability: "Alert and frightened.",
			exposure: "Thin. No acute rash."
		},
		investigations: [],
		treatments: [],
		differentials: [],
		lines: [],
		fallback: "I've been waiting. Please just tell me what the scan showed.",
		model: "Warning shot, the word cancer in plain language, silence, acknowledge fear, check what she understood, and offer to help tell her daughter. Do not promise that she will be fine.",
		revise: [
			"SPIKES",
			"Warning shot",
			"Avoid false reassurance"
		],
		area: "clinic",
		script: "cancer",
		brief: "Clinic, 8 minutes. Mrs Adeyemi is back for her CT result. The report shows lung cancer. She has not been told. Break the news."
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
		brief: "Ward cover, 8 minutes. The nurse bleeps you: Mr Hughes has passed 40 ml of urine in 4 hours. He takes ramipril and naproxen. Assess and make a plan.",
		handover: "Nurse: Mr Hughes, day two, urine output 10 ml an hour. He looks dry. Yesterday's potassium was 6.1. Ramipril and naproxen are still prescribed.",
		start: {
			hr: 102,
			sbp: 108,
			dbp: 64,
			rr: 18,
			spo2: 97,
			temp: 36.9,
			gcs: 15,
			glucose: 6.2
		},
		drift: {
			hr: .12,
			sbp: -.06
		},
		exam: {
			airway: "Patent. Talking in sentences.",
			breathing: "Chest clear. Saturations maintained. No pulmonary oedema.",
			circulation: "Dry mouth, cool hands, heart rate 102, blood pressure 108/64. Bladder not palpable.",
			disability: "Alert, GCS 15. Glucose normal.",
			exposure: "Drug chart: ramipril 5 mg and naproxen 500 mg both due tonight. No rashes."
		},
		investigations: [
			{
				id: "bloods",
				label: "Urgent U&E",
				appropriate: true,
				result: "Potassium 6.6. Creatinine 248, baseline 92. Urea 18."
			},
			{
				id: "ecg",
				label: "ECG",
				appropriate: true,
				result: "Sinus rhythm. Peaked T waves. No sine wave."
			},
			{
				id: "vbg",
				label: "Venous gas",
				appropriate: true,
				result: "Potassium 6.5. pH 7.32. Confirms the lab potassium."
			},
			{
				id: "bladder",
				label: "Bladder scan",
				appropriate: true,
				result: "35 ml. This is not retention."
			}
		],
		treatments: [
			{
				id: "stopnephro",
				label: "Hold ramipril and naproxen",
				detail: "Nephrotoxins off tonight.",
				core: true
			},
			{
				id: "fluids",
				label: "Crystalloid if he is dry",
				detail: "He is dry and not overloaded.",
				core: true,
				delta: {
					sbp: 8,
					hr: -6
				}
			},
			{
				id: "calcium",
				label: "Calcium gluconate for ECG changes",
				detail: "Protect the heart while potassium is high.",
				core: true
			},
			{
				id: "escalate",
				label: "Registrar review for hyperkalaemia",
				detail: "FY1s do not manage K 6.6 alone.",
				core: true
			},
			{
				id: "coamox",
				label: "Give the naproxen for his knee",
				detail: "That is the drug hurting his kidneys.",
				dangerous: true,
				delta: {
					hr: 6,
					sbp: -8
				}
			}
		],
		differentials: [
			{
				id: "aki",
				label: "AKI with hyperkalaemia from nephrotoxins",
				correct: true
			},
			{
				id: "retention",
				label: "Urinary retention",
				close: true
			},
			{
				id: "sepsis",
				label: "Septic shock"
			},
			{
				id: "chf",
				label: "Fluid overload"
			}
		],
		lines: [
			{
				keys: [
					"urine",
					"wee",
					"pass",
					"happen",
					"brought"
				],
				reply: "I haven't passed much urine since yesterday. My mouth is dry."
			},
			{
				keys: [
					"tablet",
					"drug",
					"naproxen",
					"ramipril",
					"pain"
				],
				reply: "I take a blood pressure tablet and naproxen for my knee. The nurse said they're due tonight."
			},
			{
				keys: ["chest", "breath"],
				reply: "My breathing is alright. I'm not puffed out lying flat."
			},
			{
				keys: ["allerg"],
				reply: "No drug allergies."
			},
			{
				keys: [
					"drink",
					"thirst",
					"eat"
				],
				reply: "I've barely drunk since the operation. I feel thirsty."
			}
		],
		fallback: "I just feel washed out, doctor.",
		model: "A–E, recognise dry oliguria, stop ramipril and the NSAID, urgent potassium and creatinine, ECG, calcium if the ECG has changed, fluid if dry, and call the registrar. Do not give more naproxen.",
		revise: [
			"AKI causes",
			"Hyperkalaemia",
			"Nephrotoxins"
		]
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
		brief: "Ward cover, 8 minutes. Mr Grant was found on the floor. He is on warfarin for atrial fibrillation. There is a forehead laceration. Assess and decide about imaging and his anticoagulant.",
		handover: "Nurse: Found beside the bed at 02:10. Forehead laceration, no loss of consciousness witnessed. Warfarin for AF, last INR 2.4 three days ago. Tonight's warfarin is still on the chart.",
		start: {
			hr: 88,
			sbp: 146,
			dbp: 78,
			rr: 16,
			spo2: 96,
			temp: 36.6,
			gcs: 14,
			glucose: 5.8
		},
		drift: { gcs: -.01 },
		exam: {
			airway: "Patent. Speaking.",
			breathing: "Chest clear. Saturations 96% on air.",
			circulation: "Warm, heart rate 88, blood pressure 146/78. Bleeding from the forehead has stopped.",
			disability: "GCS 14, confused to place. Pupils equal and reactive. Moves all four limbs. Glucose 5.8.",
			exposure: "Forehead laceration 3 cm. No neck tenderness. Warfarin 3 mg is prescribed for 22:00."
		},
		investigations: [
			{
				id: "inr",
				label: "Urgent INR",
				appropriate: true,
				result: "INR 3.1. Above his usual range."
			},
			{
				id: "cthead",
				label: "CT head",
				appropriate: true,
				result: "No intracranial blood. On an anticoagulant this scan was indicated. Repeat if he deteriorates."
			},
			{
				id: "bloods",
				label: "FBC and U&E",
				appropriate: true,
				result: "Haemoglobin 118. Sodium 136. No new AKI."
			},
			{
				id: "ecg",
				label: "ECG",
				appropriate: true,
				result: "Atrial fibrillation, rate 84. No acute ischaemia."
			}
		],
		treatments: [
			{
				id: "holdwarfarin",
				label: "Hold tonight's warfarin",
				detail: "Head injury and INR 3.1. Do not give it.",
				core: true
			},
			{
				id: "escalate",
				label: "Tell the registrar and start neuro observations",
				detail: "Anticoagulant plus head injury.",
				core: true
			},
			{
				id: "coamox",
				label: "Give tonight's warfarin",
				detail: "The chart is not an instruction to ignore a head injury.",
				dangerous: true
			}
		],
		differentials: [
			{
				id: "fall",
				label: "Fall with head injury on warfarin",
				correct: true
			},
			{
				id: "stroke",
				label: "Stroke as the cause of the fall",
				close: true
			},
			{
				id: "acs",
				label: "Myocardial infarction"
			},
			{
				id: "uti",
				label: "Urine infection only"
			}
		],
		lines: [
			{
				keys: [
					"fall",
					"floor",
					"happen",
					"what"
				],
				reply: "I was trying to get to the toilet and the room spun. Then I was on the floor."
			},
			{
				keys: [
					"warfarin",
					"tablet",
					"blood"
				],
				reply: "I take warfarin for my heart flutter. I don't know the last blood test."
			},
			{
				keys: [
					"head",
					"pain",
					"dizzy"
				],
				reply: "My forehead stings. I feel a bit muddled."
			},
			{
				keys: ["allerg"],
				reply: "No allergies."
			},
			{
				keys: [
					"witness",
					"knock",
					"black"
				],
				reply: "I don't think I blacked out. The nurse found me."
			}
		],
		fallback: "Can I just get back into bed?",
		model: "A–E including GCS, mechanism, hold warfarin, urgent INR, CT head because he is anticoagulated with a head injury, neuro observations, and registrar review. NICE CT guidance: anticoagulant plus head injury is a scan, even if GCS is only mildly down.",
		revise: [
			"Head injury on anticoagulation",
			"Falls",
			"Warfarin"
		]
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
		brief: "Ward cover, 8 minutes. Mrs Shah has palpitations. The nurse recorded a heart rate of 150. Decide if she is unstable, get an ECG, and start the right treatment.",
		handover: "Nurse: New palpitations this evening. Heart rate 150, blood pressure has held. She is a bit breathless. No chest pain called out. Not usually in AF.",
		start: {
			hr: 148,
			sbp: 118,
			dbp: 74,
			rr: 22,
			spo2: 95,
			temp: 36.8,
			gcs: 15,
			glucose: 6.8
		},
		drift: {
			hr: .15,
			spo2: -.03
		},
		exam: {
			airway: "Patent.",
			breathing: "Respiratory rate 22, saturations 95% on air. A few basal crackles. No severe distress.",
			circulation: "Irregular pulse at 148. Blood pressure 118/74. Cool but perfused. No chest pain now.",
			disability: "Alert, GCS 15. Not shocked.",
			exposure: "No oedema to the knees. Drug chart has no rate-control agent."
		},
		investigations: [
			{
				id: "ecg",
				label: "12-lead ECG",
				appropriate: true,
				result: "Atrial fibrillation with a rapid ventricular response. No ST elevation."
			},
			{
				id: "bloods",
				label: "U&E, magnesium, thyroid",
				appropriate: true,
				result: "Potassium 4.0, magnesium 0.72, TSH pending. Creatinine 88."
			},
			{
				id: "cxr",
				label: "Chest X-ray",
				appropriate: true,
				result: "Upper lobe diversion. No lobar consolidation."
			}
		],
		treatments: [
			{
				id: "oxygen",
				label: "Oxygen only if saturations stay under 94%",
				detail: "She is 95%. A target, not a habit.",
				credit: true,
				oxygen: true,
				delta: { spo2: 2 }
			},
			{
				id: "rate",
				label: "Rate control, she is not shocked",
				detail: "Bisoprolol is reasonable if wheeze is absent. She has crackles, not asthma.",
				core: true,
				delta: { hr: -28 }
			},
			{
				id: "escalate",
				label: "Registrar, new AF with a rate of 150",
				detail: "You can start treatment and still call.",
				core: true
			},
			{
				id: "discharge",
				label: "Synchronised shock on your own",
				detail: "She is not unstable enough, and an FY1 does not shock alone.",
				dangerous: true,
				delta: {
					sbp: -20,
					gcs: -1
				}
			}
		],
		differentials: [
			{
				id: "af",
				label: "New fast atrial fibrillation, currently stable",
				correct: true
			},
			{
				id: "acs",
				label: "Ischaemia driving the rhythm",
				close: true
			},
			{
				id: "pe",
				label: "Pulmonary embolism"
			},
			{
				id: "sepsis",
				label: "Sepsis"
			}
		],
		lines: [
			{
				keys: [
					"palpitat",
					"heart",
					"flutter",
					"happen",
					"wrong"
				],
				reply: "My heart is racing and I feel a bit short of breath. It started after tea."
			},
			{
				keys: ["pain", "chest"],
				reply: "No heavy pain. Just the racing and the breath."
			},
			{
				keys: [
					"faint",
					"dizzy",
					"black"
				],
				reply: "Dizzy when I sat up. I didn't black out."
			},
			{
				keys: ["allerg"],
				reply: "No allergies."
			},
			{
				keys: [
					"before",
					"history",
					"heart"
				],
				reply: "I've never been told I have an irregular heart. I take a water tablet."
			}
		],
		fallback: "It's still thumping, doctor.",
		model: "Adverse features are shock, syncope, ischaemia, or heart failure severe enough to destabilise. She is fast but perfusing. ECG, bloods, oxygen only if hypoxic, rate control, and a registrar review. Do not DC cardiovert her on your own.",
		revise: [
			"Resuscitation Council tachycardia",
			"Stable versus unstable AF",
			"Rate control"
		]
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
		brief: "Clinic, 8 minutes. Mrs Nwosu has an HbA1c of 68 mmol/mol and osmotic symptoms. Explain type 2 diabetes in plain language, the plan, and the safety net. She is well today.",
		handover: "The result is back: HbA1c 68. She has been thirsty and passing urine at night. Ketones are negative. BMI 32. No chest pain. This is an explanation station, not an emergency.",
		start: {
			hr: 78,
			sbp: 138,
			dbp: 84,
			rr: 14,
			spo2: 98,
			temp: 36.6,
			gcs: 15,
			glucose: 11.2
		},
		drift: {},
		exam: {
			airway: "Talking freely.",
			breathing: "Chest clear.",
			circulation: "Well perfused. Blood pressure 138/84.",
			disability: "Alert. Capillary glucose 11. No ketones on the urine dip.",
			exposure: "No foot ulcers. Sensation grossly intact today."
		},
		investigations: [],
		treatments: [],
		differentials: [],
		lines: [
			{
				keys: [
					"diabetes",
					"sugar",
					"type 2",
					"glucose"
				],
				reply: "Diabetes? What does that actually mean for me?"
			},
			{
				keys: [
					"eye",
					"kidney",
					"heart",
					"feet",
					"stroke",
					"why",
					"matter"
				],
				reply: "Those complications sound serious. Is that going to happen to me?"
			},
			{
				keys: [
					"metformin",
					"tablet",
					"diet",
					"weight",
					"walk",
					"plan",
					"hba1c"
				],
				reply: "So a tablet and changing what I eat. Will I be on insulin?"
			},
			{
				keys: [
					"make sense",
					"question",
					"understand",
					"repeat"
				],
				reply: "Let me say it back. My sugar has been high for a while, and we are starting treatment."
			},
			{
				keys: [
					"sick",
					"unwell",
					"hypo",
					"who to call",
					"gp",
					"safety"
				],
				reply: "If I'm ill or very thirsty again, I'll call the GP rather than wait. Is that right?"
			},
			{
				keys: [
					"fine",
					"nothing to worry",
					"curable"
				],
				reply: "Don't tell me it's nothing. I want the truth, calmly."
			}
		],
		fallback: "I've been thirsty for weeks. Just tell me what the blood test means.",
		model: "Name type 2 diabetes in plain language, why it matters (eyes, kidneys, heart, feet), what happens next (metformin, diet, reviews), check she can say it back, and a safety net if she becomes unwell. Do not promise it is nothing.",
		revise: [
			"Explaining a diagnosis",
			"Type 2 diabetes",
			"Safety netting"
		]
	},
	...MORE_CASES,
	...SPECIALTY_CASES,
	...EXTRA_CASES,
	...INTENSE_CASES
];
function getCase(id) {
	const found = CASES.find((item) => item.id === id);
	if (!found) throw new Error(`Unknown case ${id}`);
	return found;
}
var FIRMS = [
	{
		id: "medicine",
		title: "Internal medicine",
		detail: "The take, the ward, and clinic.",
		where: "Acute medical unit"
	},
	{
		id: "surgery",
		title: "Surgery",
		detail: "The acute abdomen and the ischaemic limb.",
		where: "Surgical assessment"
	},
	{
		id: "obs",
		title: "Obstetrics and gynaecology",
		detail: "Early pregnancy, the labour ward, antenatal clinic.",
		where: "Women's health"
	},
	{
		id: "paeds",
		title: "Paediatrics",
		detail: "The child, and the parent at the bedside.",
		where: "Children's ward"
	},
	{
		id: "psychiatry",
		title: "Psychiatry",
		detail: "Psychosis, mood, and panic. Listen before you sedate.",
		where: "Liaison"
	}
];
var FIRM_OF = {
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
	malaria: "medicine"
};
function specialtyOf(scenario) {
	return FIRM_OF[scenario.id] ?? "medicine";
}
function stationArea(scenario) {
	return scenario.area ?? (scenario.kind === "conversation" ? "clinic" : "acute");
}
function doorNote(scenario) {
	if (scenario.script === "explain") return `Clinic. Eight minutes. ${scenario.complaint}. Find out what they already understand, then explain it in plain language.`;
	if (scenario.kind === "conversation") return `Eight minutes. ${scenario.complaint}. The notes on the door stop there. Talk to them.`;
	return `You are the FY1. Eight minutes. ${scenario.complaint}. Introduce yourself to the nurse and take the handover.`;
}
var UKMLA = {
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
	...EXTRA_UKMLA
};
function ukmlaFor(id) {
	return UKMLA[id];
}
function clamp(n, a, b) {
	return Math.max(a, Math.min(b, n));
}
function clampVitals(v) {
	return {
		hr: clamp(v.hr, 30, 210),
		sbp: clamp(v.sbp, 40, 260),
		dbp: clamp(v.dbp, 20, 150),
		rr: clamp(v.rr, 4, 48),
		spo2: clamp(v.spo2, 50, 100),
		temp: clamp(v.temp, 34, 41.5),
		gcs: clamp(v.gcs, 3, 15),
		glucose: clamp(v.glucose, .8, 45)
	};
}
function applyDelta(v, d) {
	if (!d) return v;
	const next = { ...v };
	Object.keys(d).forEach((key) => {
		const value = d[key];
		if (typeof value === "number") next[key] = v[key] + value;
	});
	return clampVitals(next);
}
function applyDrift(v, drift, dt, stable) {
	if (stable) return clampVitals({
		...v,
		hr: v.hr + (92 - v.hr) * .08 * dt,
		sbp: v.sbp + (118 - v.sbp) * .06 * dt,
		dbp: v.dbp + (72 - v.dbp) * .06 * dt,
		rr: v.rr + (16 - v.rr) * .08 * dt,
		spo2: v.spo2 + (97 - v.spo2) * .12 * dt,
		temp: v.temp + (37 - v.temp) * .04 * dt
	});
	const next = { ...v };
	Object.keys(drift).forEach((key) => {
		const value = drift[key];
		if (typeof value === "number") next[key] = v[key] + value * dt;
	});
	return clampVitals(next);
}
/** NEWS2 estimate. Consciousness uses GCS below 15 as "new confusion". */
function news2(v, onOxygen) {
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
var GUIDES = [
	{
		id: "sepsis",
		title: "Trust guideline · sepsis",
		keys: [
			"sepsis",
			"septic",
			"sepsis six"
		],
		steps: [
			"This is the adult sepsis pathway. Red flags: systolic under 90, lactate over 2, altered consciousness, purpuric rash, anuria, or a NEWS of 7 or more with suspected infection.",
			"Oxygen to 94–98% (88–92% if chronic CO2 retention).",
			"Blood cultures before antibiotics, but do not delay the antibiotic more than a few minutes.",
			"Intravenous antibiotic against the likely source, checked against the allergy band. This trust uses the microguide on the intranet for the exact drug.",
			"Lactate and bloods. Repeat the lactate after fluids if it was raised.",
			"Intravenous fluid if hypotensive or lactate is raised. 500 ml crystalloid and reassess. Do not give a blind litre to someone in pulmonary oedema.",
			"Urine output. Escalate to a senior and critical care if they stay shocked, lactate does not fall, or you are worried."
		]
	},
	{
		id: "dka",
		title: "Trust guideline · diabetic ketoacidosis",
		keys: [
			"dka",
			"ketoacidosis",
			"ketone"
		],
		steps: [
			"Diagnosis: glucose over 11 mmol/L or known diabetes, ketones over 3 mmol/L or more than 2+ on urine, and acidosis with bicarbonate under 15 or pH under 7.3.",
			"This follows the JBDS pathway used in this trust. Fixed-rate intravenous insulin at 0.1 units/kg/hour. Do not give a stat bolus of insulin.",
			"Fluids first. 0.9% sodium chloride. If systolic is under 90, 500 ml over 10–15 minutes and call a senior. Otherwise 1 litre over the first hour.",
			"Potassium. Add potassium to the second bag unless it is over 5.5. Never give insulin if potassium is under 3.3 until it is replaced.",
			"Continue long-acting insulin. Stop an existing variable-rate infusion only as the chart says.",
			"Venous gas, glucose, and ketones at the start, then glucose and ketones hourly, electrolytes at 2 hours.",
			"When glucose is under 14, add 10% glucose alongside saline and keep the fixed-rate insulin running.",
			"Look for a trigger: infection, infarct, missed insulin. A senior reviews anyone who is pregnant, a young person, or not improving by 2 hours."
		]
	},
	{
		id: "asthma",
		title: "Trust guideline · acute asthma",
		keys: [
			"asthma",
			"wheeze",
			"bronchospasm"
		],
		steps: [
			"Life-threatening: saturations under 92%, silent chest, poor effort, cyanosis, arrhythmia, hypotension, exhaustion, or normal CO2. Call for senior help and consider 2222.",
			"Acute severe: cannot complete sentences, respiratory rate 25 or more, heart rate 110 or more, peak flow 33–50% of best.",
			"Oxygen to 94–98%. Salbutamol nebuliser, back to back if severe, driven by oxygen. Add ipratropium if severe or life-threatening.",
			"Steroid as soon as you can swallow or absorb it: prednisolone 40–50 mg for five days, or intravenous hydrocortisone if they cannot take it.",
			"Do not give a routine chest X-ray. Do not give antibiotics for wheeze alone.",
			"Reassess. A senior sees life-threatening and acute severe asthma. Nobody goes home after a single nebuliser if they could not speak."
		]
	},
	{
		id: "acs",
		title: "Trust guideline · chest pain",
		keys: [
			"acs",
			"chest pain",
			"stemi",
			"troponin",
			"heart attack"
		],
		steps: [
			"ABC and a 12-lead ECG within 10 minutes. If it is a STEMI, call the primary PCI pathway now. Do not wait for a troponin.",
			"Aspirin 300 mg if no true allergy, chewed. Pain relief with morphine if needed, plus an antiemetic.",
			"Oxygen only if saturations are under 94%.",
			"Bloods including troponin. A normal first troponin does not send them home. Repeat as the pathway states, usually at 1–3 hours.",
			"Anticoagulation and a second antiplatelet are for the chest-pain team or a senior, not a guess in the corridor.",
			"If the ECG is ischaemic and they are unstable, call the medical registrar and cardiology. GTN for pain if the blood pressure allows."
		]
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
			"Observe for at least 6 hours. A senior reviews biphasic risk. Prescribe an adrenaline auto-injector plan before discharge, agreed with a senior."
		]
	},
	{
		id: "stroke",
		title: "Trust guideline · stroke",
		keys: [
			"stroke",
			"fast",
			"thrombolysis"
		],
		steps: [
			"Note the time they were last well. Capillary glucose immediately. Hypoglycaemia copies a stroke.",
			"ABC. Oxygen only if hypoxic. Nil by mouth until a swallow screen.",
			"Urgent CT head. Do not give aspirin before the scan.",
			"If onset is within 4.5 hours and there is no bleed, the stroke team decides on thrombolysis. You do not push alteplase yourself.",
			"Blood pressure is not chased to normal in the first hour unless a senior or the stroke pathway says so.",
			"Call the stroke bleep as soon as you suspect it. Document FAST, glucose, and the time."
		]
	},
	{
		id: "bleed",
		title: "Trust guideline · upper gastrointestinal bleed",
		keys: [
			"gi bleed",
			"gastrointestinal bleed",
			"haematemesis",
			"varice",
			"melaena",
			"melena"
		],
		steps: [
			"Two large cannulas. Bloods, clotting, group and save. If they are shocked, activate the major haemorrhage protocol. Do not wait for the haemoglobin to fall.",
			"Resuscitate with blood, not endless crystalloid. Transfuse to the target the major-haemorrhage script gives you.",
			"If you suspect varices (liver disease, stigmata), terlipressin and an intravenous antibiotic as the bundle, and call gastroenterology for urgent endoscopy.",
			"Tranexamic acid is not used for gastrointestinal bleeding in this trust.",
			"Reverse anticoagulation only with a senior and the haematology or major-haemorrhage advice.",
			"A shocked bleed is not a ward bed and not tomorrow's list."
		]
	},
	{
		id: "pe",
		title: "Trust guideline · pulmonary embolism",
		keys: [
			"pulmonary embol",
			"embolism",
			"ctpa"
		],
		steps: [
			"If they are hypotensive with suspected massive embolism, call a senior and discuss thrombolysis. That is not an FY1 decision alone.",
			"If they are stable, oxygen to 94–98%, a chest X-ray, and ECG. A clear film with hypoxia is not reassurance.",
			"Wells score. Do not send a D-dimer if the score is already high.",
			"Treatment-dose low molecular weight heparin if there is no bleed and the kidneys allow, while the CT pulmonary angiogram is arranged. Check creatinine first.",
			"Thrombolysis without shock is not this pathway."
		]
	},
	{
		id: "seizure",
		title: "Trust guideline · seizure",
		keys: [
			"seizure",
			"fitting",
			"status epilepticus"
		],
		steps: [
			"Airway, oxygen, recovery position if the seizure has stopped. Do not force anything between the teeth. Check glucose.",
			"If still fitting at 5 minutes, this is status. Intravenous lorazepam 4 mg, or buccal midazolam if there is no line.",
			"If still fitting, a senior gives a second benzodiazepine dose and a second-line drug, usually levetiracetam. You prepare it. You do not do this alone.",
			"Look for a cause: missed medication, hypoglycaemia, alcohol, sodium, pregnancy, head injury.",
			"A single self-terminated seizure in a known epileptic who is now well is a different pathway. Status is not that pathway."
		]
	},
	{
		id: "hypo",
		title: "Trust guideline · hypoglycaemia",
		keys: [
			"hypoglycaemia",
			"hypoglycemia",
			"hypo"
		],
		steps: [
			"If they can swallow safely: 15–20 g fast carbohydrate, recheck glucose at 10–15 minutes, then a longer-acting carbohydrate.",
			"If they cannot swallow: intravenous 10% glucose in 100 ml boluses, or glucagon intramuscularly if there is no line.",
			"Recheck the glucose. Do not discharge a sulfonylurea hypo on one normal reading. Admit them. It comes back.",
			"Never start insulin while the glucose is low.",
			"Find the cause: dose, meal, sepsis, renal failure."
		]
	},
	{
		id: "paracetamol",
		title: "Trust guideline · paracetamol overdose",
		keys: [
			"paracetamol",
			"overdose",
			"acetylcysteine",
			"staggered"
		],
		steps: [
			"TOXBASE is the trust source. Open it. This card is the outline, not a substitute if the history is staggered or the time is unknown.",
			"A 4-hour level, or as soon as you have a time, plotted on the treatment nomogram. Start acetylcysteine if it is on or above the line.",
			"If the overdose is staggered, or the time is unknown, or they present after 24 hours with jaundice, start acetylcysteine and get senior or TOXBASE advice. Do not wait for a pretty level.",
			"A normal ALT at a few hours does not clear them.",
			"Activated charcoal only if they present within about an hour and the airway is safe.",
			"Mental health review once they are medically safe, not instead of the antidote."
		]
	},
	{
		id: "hyperk",
		title: "Trust guideline · hyperkalaemia",
		keys: [
			"hyperkalaemia",
			"hyperkalemia",
			"potassium",
			"aki"
		],
		steps: [
			"If there are ECG changes or potassium is 6.5 or more: intravenous calcium to protect the heart, then insulin-glucose to shift potassium. Recheck glucose.",
			"Salbutamol nebuliser can shift potassium. It is not instead of insulin-glucose when the level is dangerous.",
			"Stop the cause: ACE inhibitor, NSAID, potassium supplements, potassium-sparing diuretic.",
			"A 12-lead ECG. Treat the patient and the ECG, not a haemolysed sample. Repeat an unexpected level if the ECG is normal and the number does not fit.",
			"Refractory hyperkalaemia, oliguria, or pulmonary oedema is a renal and senior discussion, including dialysis."
		]
	},
	{
		id: "meningitis",
		title: "Trust guideline · suspected meningitis",
		keys: [
			"meningitis",
			"meningococcal",
			"non-blanching",
			"purpur"
		],
		steps: [
			"A non-blanching rash with fever is meningococcal sepsis until proved otherwise.",
			"Intravenous ceftriaxone immediately. Do not wait for a lumbar puncture or a CT.",
			"If they are shocked, fluids and a senior, and critical care. Public health needs to know about close contacts, after treatment.",
			"Lumbar puncture only when a senior says it is safe: no shock, no seizure, no focal signs, no falling consciousness.",
			"CT does not clear the lumbar puncture and must not delay the antibiotic."
		]
	},
	{
		id: "opioid",
		title: "Trust guideline · opioid toxicity",
		keys: [
			"opioid",
			"naloxone",
			"overdose of opioid"
		],
		steps: [
			"Pinpoint pupils and a low respiratory rate. Open the airway. Oxygen. Check glucose.",
			"Naloxone in small intravenous aliquots until they breathe. You want a respiratory rate, not a violent awakening.",
			"The opioid may outlast the naloxone. They stay and are observed. One wake-up is not a discharge.",
			"A paracetamol level if co-ingestion is possible.",
			"Flumazenil is not this guideline."
		]
	},
	{
		id: "pph",
		title: "Trust guideline · postpartum haemorrhage",
		keys: [
			"postpartum",
			"pph",
			"after delivery",
			"uterine atony"
		],
		steps: [
			"Call the obstetric registrar and the anaesthetist. Activate major obstetric haemorrhage if the loss is large or she is shocked.",
			"Rub the uterus. If it is soft, this is atony until proved otherwise.",
			"Oxytocin as the postpartum-haemorrhage proforma. Two large cannulas. Blood, not a long debate about the haemoglobin.",
			"The four Ts: tone, trauma, tissue, thrombin. A senior does the examination.",
			"Do not call heavy bleeding with a soft uterus and a falling blood pressure normal lochia."
		]
	},
	{
		id: "trauma",
		title: "Trust guideline · major trauma",
		keys: [
			"major haemorrhage",
			"pelvic binder",
			"gunshot",
			"catastrophic"
		],
		steps: [
			"Catastrophic haemorrhage before the airway story. Direct pressure, a pelvic binder at the trochanters, and do not log-roll an open pelvis.",
			"High-flow oxygen. Two large cannulae. Say 'major haemorrhage' out loud. Blood products, not two litres of crystalloid.",
			"Tranexamic acid one gram if you are within three hours of injury. It does not replace surgery.",
			"Do not probe a gunshot tract. Do not send an unstable patient to CT. Call the trauma team and theatres.",
			"A FAST scan in resus is for a decision, not for a diagnosis to discuss later."
		]
	},
	{
		id: "phaeo",
		title: "Trust guideline · phaeochromocytoma crisis",
		keys: [
			"phaeochromocytoma",
			"phentolamine",
			"catecholamine"
		],
		steps: [
			"Headache, sweat, and a swinging high blood pressure, especially with an adrenal mass, is a catecholamine crisis until a senior says otherwise.",
			"Never start a beta blocker first. Unopposed alpha stimulation makes the pressure worse.",
			"Phentolamine or an intravenous vasodilator such as nicardipine, then a senior and endocrine and critical care.",
			"Check the glucose. Send plasma metanephrines if you can, but do not wait for the result to treat the crisis.",
			"A CT head is reasonable for a sudden worst headache. It is not the treatment."
		]
	},
	{
		id: "malaria",
		title: "Trust guideline · severe malaria",
		keys: [
			"malaria",
			"falciparum",
			"artesunate"
		],
		steps: [
			"Fever after travel to a malaria area, plus confusion, shock, jaundice, or a low glucose, is severe malaria until a film says no.",
			"Check capillary glucose and treat it. Cerebral malaria is a diagnosis after the sugar is safe.",
			"Intravenous artesunate. Not oral prophylaxis. Call infectious diseases for the supply.",
			"Thick and thin films and an antigen test. Parasitaemia, acidosis, and a falling conscious level need critical care.",
			"Do not send them home as a viral illness. Do not delay treatment for a lumbar puncture."
		]
	}
];
var ASKING = /guideline|protocol|trust (guide|policy|protocol)|sepsis six|jbds|pathway|local policy|what does the trust|show me the (guide|protocol|pathway)/;
function matchGuideline(text) {
	const raw = text.toLowerCase();
	if (!ASKING.test(raw)) return null;
	return GUIDES.find((guide) => guide.keys.some((key) => raw.includes(key)))?.id ?? "index";
}
var MODES = [
	{
		id: "easy",
		title: "Easy",
		detail: "Plain words. Slow deterioration. The nurse points at the abnormal finding."
	},
	{
		id: "medium",
		title: "Medium",
		detail: "A normal take. She answers what you ask. The patient does not improve on their own."
	},
	{
		id: "hard",
		title: "Hard",
		detail: "Proper terminology. Faster physiology. Less is volunteered."
	},
	{
		id: "intense",
		title: "Intense",
		detail: "Trauma, crisis, and infection. They deteriorate. If you are late, they can die."
	}
];
var EASY = /* @__PURE__ */ new Set([
	"news",
	"diabetes",
	"inhaler",
	"panic",
	"capacity",
	"anger",
	"aki",
	"af",
	"delirium",
	"moves",
	"glaucoma",
	"pyelo"
]);
var HARD = /* @__PURE__ */ new Set([
	"sepsis",
	"anaphylaxis",
	"meningitis",
	"seizure",
	"hypo",
	"perforation",
	"opioid",
	"cord",
	"ectopic",
	"pph",
	"preeclampsia",
	"croup",
	"fasciitis",
	"torsion",
	"bleed",
	"ischaemia",
	"addison",
	"rash",
	"risk"
]);
var INTENSE = /* @__PURE__ */ new Set([
	"rtc",
	"gsw",
	"phaeo",
	"malaria",
	"seizure"
]);
function listedIn(id, mode) {
	if (mode === "intense") return INTENSE.has(id);
	if (mode === "hard") return HARD.has(id);
	if (mode === "easy") return EASY.has(id);
	return !EASY.has(id) && !HARD.has(id) && !INTENSE.has(id);
}
function paceOf(mode) {
	if (mode === "easy") return .35;
	if (mode === "hard") return 1.7;
	if (mode === "intense") return 2.6;
	return 1;
}
function crisisOf(id) {
	if (id === "seizure") return "seize";
	if (id === "rtc" || id === "gsw" || id === "pph") return "scream";
	return "none";
}
var TERMS = [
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
	[/\bcapillary refill\b/gi, "capillary refill time"]
];
function inRegister(text, mode) {
	if (mode !== "hard" && mode !== "intense") return text;
	return TERMS.reduce((line, [pattern, word]) => line.replace(pattern, word), text);
}
var C = {
	sepsis: {
		hpcP: "The cough started three days ago, dry at first and then with some muck. Yesterday I couldn't get my breath walking to the kitchen. Last night I was shivering and talking rubbish. My wife had to tell me where I was this morning.",
		hpcN: "Cough for three days, breathless since yesterday, rigors overnight. His wife says he is muddled and not himself. He has not travelled and there is no chest pain he has described.",
		pmhP: "High blood pressure for years. No diabetes, no heart attack, no asthma, no COPD. I've never been in intensive care.",
		pmhN: "Hypertension only. No diabetes, ischaemic heart disease, asthma or COPD. No previous ICU admission in the notes.",
		dhP: "Just amlodipine, five milligrams, in the morning. No inhalers, no steroids, no blood thinners.",
		dhN: "Amlodipine 5 mg once a day. No inhaler, no steroid, no anticoagulant.",
		axP: "Penicillin. My throat swelled and I couldn't breathe the last time. Don't give me that.",
		axN: "Penicillin anaphylaxis. Throat swelling and breathlessness. It is on the band. Do not draw up a penicillin.",
		fhP: "My dad had a stroke in his seventies. My mother had blood pressure. Nobody had odd infections or lung disease young.",
		fhN: "Father had a stroke in his seventies. Mother had hypertension. Nothing else relevant.",
		shP: "I stopped smoking ten years ago. I used to do twenty a day for about thirty years. A beer at the weekend. I live with my wife. I was independent until yesterday.",
		shN: "Ex-smoker, twenty a day, stopped ten years ago. Occasional alcohol. Lives with his wife. Independent until this illness.",
		iceP: "I think it's a chest infection, but I'm frightened it's something worse because I don't feel like myself."
	},
	asthma: {
		hpcP: "It came on this afternoon. Tight, wheezy, and I can't finish a sentence. I used my blue inhaler six times and it did nothing. No chest pain, no calf swelling. I haven't got a cold, I just can't breathe.",
		hpcN: "Acute wheeze this afternoon. Many puffs of salbutamol with no relief. Speaking in broken words. No chest pain and no swollen calf.",
		pmhP: "Asthma since I was a child. I've been admitted once, two years ago, but never ventilated. No eczema story I bother with. Hay fever in summer.",
		pmhN: "Asthma since childhood. One admission two years ago, never intubated. Hay fever. No other lung disease.",
		dhP: "Blue salbutamol inhaler, which I overuse. A brown preventer I'm supposed to take twice a day and I often forget. No tablets. No theophylline.",
		dhN: "Salbutamol reliever, overused today. Inhaled corticosteroid preventer, poor adherence. No oral steroids at home, no theophylline.",
		axP: "Nothing. No drug allergy.",
		axN: "No known drug allergy.",
		fhP: "My mum has asthma. My brother has it too. No one died of it.",
		fhN: "Mother and brother have asthma. No family death from asthma.",
		shP: "I don't smoke. I work in a shop. I live with my mum. No pets. No aspirin, I just don't take it.",
		shN: "Non-smoker. Lives with her mother. Shop work. No pets. No recent NSAID.",
		iceP: "I know it's my asthma. I need the nebuliser. I'm scared I'll stop breathing."
	},
	acs: {
		hpcP: "It started an hour ago, heavy, in the middle of my chest, going into my left arm and jaw. I feel sick and sweaty. It hasn't gone with sitting still. Not a stab, not worse when I breathe.",
		hpcN: "One hour of heavy central pain to the left arm and jaw, with sweat and nausea. Not pleuritic. He has not been exerting past the start of it.",
		pmhP: "Blood pressure and cholesterol. A stent? No, I've never had one. No diabetes that I know of. No ulcer.",
		pmhN: "Hypertension and raised cholesterol. No previous stent or bypass. No known diabetes.",
		dhP: "Ramipril and atorvastatin. I take both in the evening. No aspirin yet, nobody has given me one. No viagra.",
		dhN: "Ramipril and atorvastatin. Not on aspirin or a nitrate. No phosphodiesterase inhibitor in the history.",
		axP: "No allergies.",
		axN: "No known drug allergy.",
		fhP: "My father died of a heart attack at fifty-nine. My brother had a stent at sixty.",
		fhN: "Father died of myocardial infarction at 59. Brother had a stent at 60.",
		shP: "I still smoke ten a day. I work as a driver. A whisky most nights. I live with my wife.",
		shN: "Current smoker, ten a day. Daily alcohol. Lorry driver. Lives with his wife.",
		iceP: "I think this is my heart. I want you to do something now, not send me home."
	},
	dka: {
		hpcP: "I've been thirsty and weeing all week. Since yesterday I can't keep water down and my stomach hurts. I feel floppy and my breath tastes funny. I was only diagnosed a year ago.",
		hpcN: "Known type 1 diabetes. A week of polyuria and polydipsia, then vomiting and abdominal pain since yesterday. She looks dry.",
		pmhP: "Type 1 diabetes, diagnosed last year. No other illnesses. I've had one mild ketoacidosis before, not this bad.",
		pmhN: "Type 1 diabetes, one year. One previous mild DKA. No other significant history.",
		dhP: "NovoRapid with meals and Lantus at night. I missed last night's Lantus because I was being sick. No other tablets.",
		dhN: "Basal-bolus insulin. She missed last night's basal dose because of vomiting. No SGLT2 inhibitor.",
		axP: "No allergies.",
		axN: "No known drug allergy.",
		fhP: "An aunt has type 2 diabetes. Nobody else has type 1.",
		fhN: "Aunt with type 2 diabetes. No other autoimmune disease known.",
		shP: "I don't smoke. I'm at college. I live with my parents. I haven't been drinking. No chance I'm pregnant, my period was last week.",
		shN: "Non-smoker. Student, lives with parents. No alcohol binge. She says pregnancy is not possible.",
		iceP: "I think my sugars are high and I need a drip. Please don't just give me anti-sickness and send me out."
	},
	cap: {
		hpcP: "Five days of feeling flu-like, then green spit and a pain in my right side when I breathe. I'm more breathless today. No blood. No calf pain.",
		hpcN: "Five days of fever and green sputum, right pleuritic pain, more breathless today. No haemoptysis and no leg symptoms.",
		pmhP: "A bit of blood pressure. I had pneumonia once, years ago. No COPD, though I used to smoke.",
		pmhN: "Hypertension. Previous pneumonia years ago. No labelled COPD.",
		dhP: "Amlodipine. No inhalers. No steroids.",
		dhN: "Amlodipine only. No inhaler or immunosuppressant.",
		axP: "No allergies.",
		axN: "No known drug allergy.",
		fhP: "My brother has smoked all his life and has a bad chest. Parents died old, of age.",
		fhN: "Brother with smoking-related lung disease. No early family cancers.",
		shP: "I stopped smoking five years ago, forty a day before that. I live alone. A pint twice a week. I was managing the shopping until this week.",
		shN: "Ex-heavy smoker, stopped five years ago. Lives alone. Modest alcohol. Recently independent.",
		iceP: "I think it's on my chest again. I don't want to be left at home on my own."
	},
	stroke: {
		hpcP: "It happened at breakfast. My right arm went heavy and the words wouldn't come. My husband says it was nine o'clock. I can understand you. No headache like a blow, no fit.",
		hpcN: "Sudden right arm weakness and dysphasia at about 09:00. Still inside a thrombolysis window when she arrived. No seizure, no thunderclap headache. She is on apixaban for atrial fibrillation.",
		pmhP: "Irregular heartbeat for years. Blood pressure. No previous stroke. I had a hysterectomy ages ago.",
		pmhN: "Atrial fibrillation and hypertension. No previous stroke. On apixaban.",
		dhP: "Apixaban twice a day, I took this morning's. Bisoprolol and amlodipine. No aspirin.",
		dhN: "Apixaban this morning, bisoprolol, amlodipine. Not on an antiplatelet.",
		axP: "No drug allergies.",
		axN: "No known drug allergy.",
		fhP: "My mother had a stroke when she was old. Father had a heart attack.",
		fhN: "Mother had a late stroke. Father died of a heart attack.",
		shP: "I don't smoke now. I stopped twenty years ago. I live with my husband. A sherry at Christmas. I was independent this morning.",
		shN: "Ex-smoker. Lives with husband. Independent at breakfast. Minimal alcohol.",
		iceP: "I think I'm having a stroke. Please don't give me anything to eat."
	},
	bleed: {
		hpcP: "I vomited bright red blood twice, and before that black stools for two days. I feel faint when I stand. I've been drinking more since my brother died. No aspirin.",
		hpcN: "Two haematemeses of fresh blood, melaena for two days, presyncope. Heavy alcohol history. No NSAID. Looks shocked.",
		pmhP: "They told me my liver was fatty, then worse. I've had a scope before but no band. No ulcer I know of. No heart failure.",
		pmhN: "Alcohol-related liver disease. Previous endoscopy, no variceal banding recorded. No known ulcer.",
		dhP: "Thiamine and vitamin B, which I forget. No propranolol. No warfarin.",
		dhN: "Thiamine, poorly taken. Not on a beta blocker or anticoagulant.",
		axP: "No allergies.",
		axN: "No known drug allergy.",
		fhP: "My dad drank and died of liver trouble. No bleeding disorders in the family.",
		fhN: "Father died of liver disease. No inherited bleeding disorder.",
		shP: "A bottle of spirits most days. I live alone in a flat. I don't work. I smoke twenty. No recreational drugs.",
		shN: "Dependent alcohol, about a bottle of spirits a day. Lives alone. Smokes twenty a day. No other drugs.",
		iceP: "I know this is the drink catching up. I don't want to die in this bay."
	},
	anaphylaxis: {
		hpcP: "I ate a satay about twenty minutes ago. My mouth tingled, then I wheezed, came out in hives, and my throat feels tight. I've got an EpiPen and nobody has used it yet.",
		hpcN: "Collapsed with wheeze, rash and hypotension within minutes of peanut satay. She carries adrenaline and it has not been given.",
		pmhP: "Peanut allergy since I was small. Mild asthma. No heart disease.",
		pmhN: "Known peanut anaphylaxis. Mild asthma. No cardiac history.",
		dhP: "A salbutamol inhaler I barely use. The EpiPen is in my bag. No beta blocker, no regular antihistamine.",
		dhN: "Occasional salbutamol. Adrenaline auto-injector not yet given. No beta blocker.",
		axP: "Peanuts. My throat closes. That's the one.",
		axN: "Peanut anaphylaxis. It is the cause of this episode. No other drug allergy.",
		fhP: "My sister has hay fever. Nobody else has anaphylaxis.",
		fhN: "Sister has hay fever. No other family anaphylaxis.",
		shP: "I don't smoke. I'm a student. I live in halls. I was at a restaurant.",
		shN: "Non-smoker. Student. Reaction in a restaurant, not at home.",
		iceP: "This is my peanut allergy. I need the injection in my leg, not a tablet."
	},
	meningitis: {
		hpcP: "Headache since this morning, light hurts, and I found these spots that don't fade when I press them. My neck is stiff. I was well yesterday. No travel.",
		hpcN: "Hours of headache, photophobia and neck stiffness, now a non-blanching rash. He was well yesterday. No travel, no immunosuppression in the notes.",
		pmhP: "Nothing. I'm usually fit. No spleen problem. I had my childhood vaccines, I think.",
		pmhN: "Fit. No asplenia. Childhood vaccines believed complete. No previous meningitis.",
		dhP: "No regular medicines. I took paracetamol once today.",
		dhN: "No regular medication. One dose of paracetamol.",
		axP: "No allergies.",
		axN: "No known drug allergy.",
		fhP: "Nobody has had meningitis. Parents are well.",
		fhN: "No family history of immunodeficiency or meningitis.",
		shP: "I live in university halls. I don't smoke much, a few at parties. I had a couple of drinks last night. One partner. No drugs.",
		shN: "University halls, close contacts. Occasional smoking and alcohol. No injecting drug use.",
		iceP: "I'm terrified this is meningitis. Please treat me, don't wait for a scan."
	},
	pe: {
		hpcP: "It hit me walking upstairs, sudden, I couldn't breathe, and a sharp pain when I breathe in. My left calf has been sore and swollen since a flight last week. No cough of blood.",
		hpcN: "Sudden dyspnoea and pleuritic pain. Swollen left calf after a long-haul flight last week. No haemoptysis. Not known to have asthma.",
		pmhP: "Blood pressure. I had a DVT in that same leg ten years ago after a broken ankle. No cancer. No heart failure.",
		pmhN: "Hypertension. Previous DVT after a fracture ten years ago. No active cancer.",
		dhP: "Amlodipine. I'm not on blood thinners anymore. No contraceptive, I'm past that. No HRT.",
		dhN: "Amlodipine. Not anticoagulated. No HRT.",
		axP: "No allergies.",
		axN: "No known drug allergy.",
		fhP: "My sister had a clot in pregnancy. My mother had varicose veins, not a clot.",
		fhN: "Sister had a pregnancy-associated VTE. Possible family tendency.",
		shP: "I don't smoke. I live with my husband. Retired teacher. A glass of wine with dinner.",
		shN: "Non-smoker. Lives with husband. Retired. Modest alcohol. Recent immobility was the flight.",
		iceP: "I think it's a clot on the lung. My sister had one. I don't want to be told it's a panic."
	},
	overdose: {
		hpcP: "I took thirty-two paracetamol about five hours ago, on purpose, after an argument. I haven't vomited. I didn't take anything else, no antidepressants, no alcohol with them. I feel sick and I regret it.",
		hpcN: "Staggered? No. A single ingestion of 32 paracetamol tablets about five hours ago, intentional. No co-ingestants she will admit to. She now regrets it and is engaging.",
		pmhP: "I've been low for months. No overdose before. No liver disease. No epilepsy.",
		pmhN: "Depression, no previous overdose. No liver disease. No epilepsy.",
		dhP: "No regular tablets. I don't take antidepressants. The paracetamol was from the cupboard.",
		dhN: "No regular medication. Paracetamol was the only ingestion.",
		axP: "No allergies.",
		axN: "No known drug allergy.",
		fhP: "My mum has depression. Nobody has died by suicide.",
		fhN: "Mother has depression. No completed suicide in the family.",
		shP: "I live with my partner. I work in a café. I drink at weekends, not today. I don't smoke. I want help, I don't want to die now.",
		shN: "Lives with partner. Café job. Weekend alcohol, none with this overdose. She is now asking for help.",
		iceP: "I know paracetamol can wreck my liver. I want the antidote if I need it, and someone to talk to."
	},
	seizure: {
		hpcP: "I don't remember it. My partner says I went stiff, shook, bit my tongue and wet myself, and I still haven't properly woken. I have epilepsy and I missed two doses of my medicine.",
		hpcN: "Witnessed tonic-clonic seizure, tongue biting and incontinence, still not recovered. Known epilepsy. Two missed doses of levetiracetam. No head injury before it.",
		pmhP: "Epilepsy since my twenties. No brain tumour. I had a normal scan years ago. No diabetes.",
		pmhN: "Epilepsy. Previous normal imaging. No diabetes, no brain tumour in the notes.",
		dhP: "Levetiracetam, one gram twice a day. I missed last night and this morning. No other tablets.",
		dhN: "Levetiracetam 1 g twice daily. Last two doses missed. No other antiepileptic.",
		axP: "No allergies.",
		axN: "No known drug allergy.",
		fhP: "No epilepsy in the family.",
		fhN: "No family history of epilepsy.",
		shP: "I drink a few pints on a Friday, not last night. I don't use drugs. I drive, I know I'll have to stop. I live with my partner.",
		shN: "Modest alcohol, none last night. No illicit drugs. He drives. Lives with partner.",
		iceP: "It's my epilepsy because I missed the tablets. Please stop the fit."
	},
	hypo: {
		hpcP: "I don't remember the morning. My daughter found me sweaty and not making sense. I take gliclazide and I didn't eat breakfast. I haven't taken insulin. I don't drink.",
		hpcN: "Found sweaty and confused by her daughter. Type 2 diabetes on gliclazide, missed breakfast. Glucose was 1.8 on the ambulance. No insulin.",
		pmhP: "Diabetes for fifteen years, and a bit of kidney trouble. I had a mini-stroke three years ago. No hypos I remember.",
		pmhN: "Type 2 diabetes, CKD, previous TIA. First recognised severe hypo.",
		dhP: "Gliclazide in the morning, which I took, and metformin, ramipril, atorvastatin and clopidogrel.",
		dhN: "Gliclazide taken this morning, metformin, ramipril, atorvastatin, clopidogrel. Not on insulin.",
		axP: "No allergies.",
		axN: "No known drug allergy.",
		fhP: "My mother had diabetes. She lost a foot. That's what frightens me.",
		fhN: "Mother had type 2 diabetes and an amputation.",
		shP: "I live with my daughter half the week. I don't smoke. I don't drink. I was managing my own tablets.",
		shN: "Lives partly with her daughter. Non-smoker, no alcohol. Was self-medicating.",
		iceP: "I think my sugar dropped because I didn't eat. I don't want you to stop all my tablets without explaining."
	},
	perforation: {
		hpcP: "The pain started suddenly, like a knife, all over my stomach, an hour ago. I had a burning stomach for weeks and I was taking ibuprofen for my knee. I haven't opened my bowels differently. My shoulder aches.",
		hpcN: "Sudden generalised peritonitis an hour ago, with shoulder-tip pain, on a background of dyspepsia and ibuprofen. Rigid abdomen. No previous ulcer surgery.",
		pmhP: "Arthritis in the knee. Indigestion for years. No heart attack. No surgery on my stomach.",
		pmhN: "Osteoarthritis. Chronic dyspepsia. No previous laparotomy. No ischaemic heart disease.",
		dhP: "Ibuprofen three times a day for a month, and omeprazole I often skip. Amlodipine. No steroids, no blood thinner.",
		dhN: "Ibuprofen regularly, intermittent omeprazole, amlodipine. No steroid or anticoagulant.",
		axP: "No allergies.",
		axN: "No known drug allergy.",
		fhP: "My brother had a stomach ulcer. Father died of a heart attack.",
		fhN: "Brother had peptic ulcer disease. Father died of a heart attack.",
		shP: "I smoke fifteen a day. I drink most evenings. I live with my wife. I was independent.",
		shN: "Smokes fifteen a day. Daily alcohol. Lives with his wife.",
		iceP: "I think something has burst. Please don't send me home with Gaviscon."
	},
	opioid: {
		hpcP: "I don't know. The last thing I remember is using heroin. My friend says I went blue.",
		hpcN: "Unresponsive with pinpoint pupils and a poor respiratory rate. Friend reports heroin use. No empty benzodiazepine packets found. Naloxone not yet given on arrival.",
		pmhP: "I've overdosed once before. Hep C, they said. No epilepsy. No asthma.",
		pmhN: "Previous opioid overdose. Hepatitis C. No epilepsy, no chronic lung disease.",
		dhP: "Methadone, forty mils, from the chemist, but I used heroin on top. No prescribed benzos.",
		dhN: "Methadone 40 mg daily, plus heroin today. No prescribed benzodiazepine.",
		axP: "No drug allergy I know.",
		axN: "No known drug allergy.",
		fhP: "I don't know my family history.",
		fhN: "Family history unknown.",
		shP: "I inject. I live in a hostel. I smoke. I drink cider. My friend is outside.",
		shN: "Injecting heroin. Hostel. Smoker. Friend is the witness and is outside.",
		iceP: "Don't lecture me. If you're going to wake me up, stay with me, because it wears off."
	},
	news: {
		hpcP: "I've been losing weight and the cough hasn't gone. You sent me for the scan. I've been waiting out there trying not to guess. My daughter doesn't know I'm here.",
		hpcN: "She is here for CT results. Weight loss and a persistent cough. She has not been told the result. Her daughter is not in the department.",
		pmhP: "I had a breast lump years ago, it was benign. Blood pressure. No COPD. I smoke, I know.",
		pmhN: "Hypertension. Benign breast biopsy years ago. Smoker. No known COPD.",
		dhP: "Amlodipine only. No inhalers.",
		dhN: "Amlodipine. No other regular drugs.",
		axP: "No allergies.",
		axN: "No known drug allergy.",
		fhP: "My sister died of lung cancer. That's why I'm frightened. My daughter is thirty and she has no one else.",
		fhN: "Sister died of lung cancer. She is worried about her daughter, who is not here.",
		shP: "I smoke ten a day still. I live alone. I don't drink much. I work part time in a school.",
		shN: "Smokes ten a day. Lives alone. Part-time school work. Daughter is the next of kin and has not been told.",
		iceP: "I think you're going to tell me it's cancer. Please don't rush, and don't tell me I'll be fine if you don't know."
	},
	aki: {
		hpcP: "I haven't passed much urine since yesterday, and my ankles are puffier. I started naproxen for my back three days ago. I feel a bit sick. No chest pain.",
		hpcN: "Oliguria since yesterday, ankle oedema, nausea. Recently started naproxen. He is on ramipril. No chest pain.",
		pmhP: "Blood pressure, a creaky back, and the doctor said my kidneys were a bit off last year. No diabetes. No prostate trouble I know of.",
		pmhN: "Hypertension, osteoarthritis, CKD stage 3. No diabetes. No known prostate disease.",
		dhP: "Ramipril, naproxen three times a day since Monday, amlodipine, and paracetamol.",
		dhN: "Ramipril, newly started naproxen, amlodipine, paracetamol. Both the ramipril and the NSAID matter.",
		axP: "No allergies.",
		axN: "No known drug allergy.",
		fhP: "My brother is on dialysis. That's what I'm afraid of. Parents died old.",
		fhN: "Brother has end-stage renal disease. He is frightened of dialysis.",
		shP: "I don't smoke. I live with my wife. A whisky on Sunday. I was walking with a stick before this.",
		shN: "Non-smoker. Lives with wife. Minimal alcohol. Limited mobility from the back pain.",
		iceP: "I think the new painkiller and my blood pressure tablet have hurt my kidneys."
	},
	fall: {
		hpcP: "I got up for the toilet at night, felt dizzy, and I was on the floor. I hit my forehead. I didn't black out that I remember, and I wasn't shaky or weak on one side. I'm on warfarin for an irregular heart.",
		hpcN: "Nocturnal fall, forehead laceration, unsure about loss of consciousness. On warfarin for atrial fibrillation. No clear lateralising weakness before the fall. INR not back.",
		pmhP: "Irregular heartbeat, blood pressure, and a new hip two years ago. I fall more than I admit. No epilepsy.",
		pmhN: "Atrial fibrillation, hypertension, previous hip replacement. Recurrent falls. No epilepsy.",
		dhP: "Warfarin, I take it at six. Bisoprolol, amlodipine, and a sleeping tablet some nights, zopiclone.",
		dhN: "Warfarin, bisoprolol, amlodipine, intermittent zopiclone. The anticoagulant is the urgent part.",
		axP: "No allergies.",
		axN: "No known drug allergy.",
		fhP: "My father fell and broke his hip. No bleeding disorders.",
		fhN: "Father had a fractured neck of femur. No haemophilia.",
		shP: "I live with my wife. She helps me. I don't drink. I stopped smoking years ago. I walk with a frame.",
		shN: "Lives with wife. Frame. Ex-smoker. No alcohol. Needs supervision at night.",
		iceP: "I'm worried I've bled into my head because of the warfarin. Please don't just stitch me and send me back."
	},
	af: {
		hpcP: "My heart started racing last night and hasn't stopped. I'm more breathless walking to the bay. No chest pain, no blackout. I can feel it thumping, not regular.",
		hpcN: "Palpitations since last night, now breathless on exertion. No chest pain, no syncope. Pulse is irregular.",
		pmhP: "Blood pressure. They mentioned an irregular pulse in clinic once and did nothing. No heart attack. No thyroid trouble I know of.",
		pmhN: "Hypertension. Possible previous incidental irregular pulse, not anticoagulated. No ischaemic heart disease. Thyroid status unknown.",
		dhP: "Amlodipine and a water tablet, bendroflumethiazide. No bisoprolol. No blood thinner.",
		dhN: "Amlodipine and bendroflumethiazide. Not on a rate-limiter or an anticoagulant.",
		axP: "No allergies.",
		axN: "No known drug allergy.",
		fhP: "My mother had an irregular heart and a stroke. That's what frightens me.",
		fhN: "Mother had atrial fibrillation and later a stroke.",
		shP: "I drink a gin most evenings, more lately. I don't smoke. I live alone. I'm usually independent.",
		shN: "Daily alcohol, recently more. Non-smoker. Lives alone. Independent.",
		iceP: "I think it's that irregular heart my mother had, and I'm frightened of a stroke."
	},
	delirium: {
		hpcP: "I'm not confused. I was fine yesterday. Today everyone is asking daft questions. I might have been coughing. I don't know why this tube is in my arm.",
		hpcN: "New confusion today. His daughter says he was oriented yesterday. There is a new cough. He is pulling at the cannula. This is not his usual self. No neurological deficit recorded.",
		pmhP: "A bit of memory trouble, nothing formal. Waterworks at night. Blood pressure. No stroke.",
		pmhN: "Possible mild cognitive impairment, not diagnosed. Nocturia, hypertension. No previous stroke. Usually knows the ward.",
		dhP: "Amlodipine, tamsulosin, and laxatives. No sleeping tablet. No new medicine.",
		dhN: "Amlodipine, tamsulosin, laxatives. No new benzodiazepine or anticholinergic he can name.",
		axP: "No allergies.",
		axN: "No known drug allergy.",
		fhP: "My father went senile. I don't want that said about me.",
		fhN: "Father had dementia. He is sensitive about that word.",
		shP: "I live with my daughter. I don't drink. I stopped smoking. I was dressing myself last week.",
		shN: "Lives with daughter. Non-smoker, no alcohol. Independent with dressing last week. Daughter is the collateral.",
		iceP: "I think you've mixed me up with someone else. Ask me properly, then listen."
	},
	cord: {
		hpcP: "My back has been bad for a month, but since yesterday my legs are weak and heavy, and I can't pass urine. It started slowly, not with a snap. I've got prostate cancer.",
		hpcN: "Known prostate cancer. A month of back pain, then bilateral leg weakness and urinary retention since yesterday. This is a malignant cord compression picture until proved otherwise.",
		pmhP: "Prostate cancer, on hormones. High blood pressure. No back surgery.",
		pmhN: "Metastatic prostate cancer on hormonal therapy. Hypertension. No spinal surgery.",
		dhP: "A hormone injection every three months, amlodipine, and paracetamol. No blood thinner. I haven't had steroids.",
		dhN: "LHRH analogue, amlodipine, paracetamol. Not on steroids yet. Not anticoagulated.",
		axP: "No allergies.",
		axN: "No known drug allergy.",
		fhP: "My brother had prostate trouble, not cancer. Mother had breast cancer.",
		fhN: "Brother had benign prostate disease. Mother had breast cancer.",
		shP: "I live with my wife. I don't smoke. A beer on Saturday. I was walking with a stick until yesterday.",
		shN: "Lives with wife. Non-smoker. Stick until yesterday. Now not safely mobile.",
		iceP: "I'm frightened the cancer is in my spine and I'll not walk again. Please don't leave this until Monday."
	},
	capacity: {
		hpcP: "I've got a cough and a fever, I know that. I don't want a drip. I want to go home. Last time a drip leaked and my arm swelled. I'm not mad.",
		hpcN: "Pneumonia on the ward. He is refusing IV antibiotics after a previous cannula injury. He can tell you the illness. The question is whether he can retain and weigh the risk of going home.",
		pmhP: "This chest infection, and COPD for years. A stroke five years ago, I recovered. No dementia.",
		pmhN: "COPD and community-acquired pneumonia. Previous stroke with recovery. No dementia diagnosis.",
		dhP: "Inhalers, a blue and a brown, and amlodipine. They want to give me intravenous antibiotics. I take my inhalers.",
		dhN: "Salbutamol, inhaled corticosteroid, amlodipine. IV antibiotics offered and refused. He does use his inhalers.",
		axP: "No drug allergy. I just don't want the drip.",
		axN: "No drug allergy. The refusal is about the cannula, not an allergy.",
		fhP: "My son has power of attorney for money, not for health, and he isn't here.",
		fhN: "Son holds a property and finance LPA, not health and welfare. Son is not present.",
		shP: "I live alone. I smoke a few. My neighbour looks in. I know I might get worse at home.",
		shN: "Lives alone. Still smokes. Neighbour support. He can state that he might deteriorate.",
		iceP: "I want tablets, not a needle. If I understand the risk and still refuse, that should be allowed."
	},
	anger: {
		hpcP: "We've been here nine hours. Nobody has told me what's wrong with my dad. A nurse was rude, and then he was left in a corridor. I don't want a complaint form. I want a doctor who knows his name.",
		hpcN: "This is his daughter, not the patient. Her father has been in the department nine hours with little explanation. She is angry, not violent. She wants an update and an apology for being dismissed.",
		pmhP: "Dad has heart failure and diabetes. He came in breathless. I'm not the patient.",
		pmhN: "Her father has heart failure and diabetes and came in breathless. She is the relative.",
		dhP: "I don't know every tablet. He takes a water tablet and insulin. I'm not guessing the doses.",
		dhN: "She knows he is on a diuretic and insulin. She does not know the doses. Don't invent them.",
		axP: "He's allergic to penicillin. That's on me if you don't listen.",
		axN: "She reports a penicillin allergy for her father. Check the band before you accept the detail.",
		fhP: "I'm his only child. Mum died last year. There isn't another relative to call.",
		fhN: "Only child. Mother died last year. She is the next of kin.",
		shP: "I work shifts and I left work to be here. I haven't eaten. I'm not usually like this.",
		shN: "She left a shift to be here. She is tired and has not eaten. She has not threatened anyone.",
		iceP: "I want to know the plan, who is responsible, and an apology. Then I'll calm down."
	},
	diabetes: {
		hpcP: "I've been thirsty and tired for months, and up at night to wee. You did a blood test. I've been dreading this appointment. Nobody in clinic has actually said the word yet.",
		hpcN: "Clinic for a new result. Months of thirst, nocturia and tiredness. HbA1c is high. She has not yet been told the diagnosis in plain language.",
		pmhP: "Blood pressure, and my knees. I had gestational diabetes with my second child. No heart attack.",
		pmhN: "Hypertension, osteoarthritis, previous gestational diabetes. No ischaemic heart disease.",
		dhP: "Amlodipine and paracetamol. No metformin yet. No insulin.",
		dhN: "Amlodipine and paracetamol. Not yet on diabetes treatment.",
		axP: "No allergies.",
		axN: "No known drug allergy.",
		fhP: "My mother is on insulin. She lost a toe. My brother has diabetes too. That's the picture in my head.",
		fhN: "Mother has insulin-treated diabetes and had a toe amputation. Brother has type 2 diabetes.",
		shP: "I don't smoke. I cook for a big family. I don't drink. I walk very little because of the knees. I want to know what I eat, not a lecture.",
		shN: "Non-smoker, no alcohol. Limited mobility. She cooks for the family and is worried about diet advice that ignores that.",
		iceP: "I think you're going to say diabetes. I want to know if I can avoid insulin, and what happens to my feet and eyes."
	},
	inhaler: {
		hpcP: "You diagnosed asthma last week. They gave me two inhalers and nobody showed me. I don't know which is for an attack and which stops it happening. I wheeze when I run for the bus.",
		hpcN: "New asthma diagnosis. He has a reliever and a preventer and has not been taught technique. Symptoms on exertion. No admission.",
		pmhP: "Hay fever. No eczema really. No previous asthma admission. Not diabetic.",
		pmhN: "Hay fever. New asthma, no admissions. No diabetes.",
		dhP: "The blue one and the brown one. No tablets. I don't take ibuprofen.",
		dhN: "Salbutamol and an inhaled corticosteroid, both new, technique not checked. No other drugs.",
		axP: "No drug allergies.",
		axN: "No known drug allergy.",
		fhP: "My dad has asthma and uses a blue inhaler all day. I don't want to end up like that.",
		fhN: "Father has asthma and overuses salbutamol. That is his model of the illness.",
		shP: "I don't smoke. I work in an office. I play five-a-side. No pets. I live with friends.",
		shN: "Non-smoker. Office job. Plays football. No pets. Houseshares.",
		iceP: "I need you to watch me use them and tell me which one is the emergency one."
	},
	addison: {
		hpcP: "I've got Addison's. I've been vomiting since yesterday and I haven't kept my hydrocortisone down. I feel drained, dizzy, and my legs won't hold me. I have an emergency injection at home and I didn't use it.",
		hpcN: "Known Addison's disease. Vomiting since yesterday, so he has not absorbed his steroid. Postural symptoms. Emergency intramuscular hydrocortisone not given. This is crisis until proved otherwise.",
		pmhP: "Addison's for eight years. No diabetes. No asthma. I had a crisis once, in hospital.",
		pmhN: "Primary adrenal insufficiency for eight years. One previous crisis. No diabetes.",
		dhP: "Hydrocortisone ten, five and five, and fludrocortisone in the morning. I missed everything after the vomiting started.",
		dhN: "Hydrocortisone 10/5/5 and fludrocortisone, all missed since vomiting started. No other steroids.",
		axP: "No allergies.",
		axN: "No known drug allergy.",
		fhP: "No one else has Addison's. My mother has a thyroid problem.",
		fhN: "No family Addison's. Mother has thyroid disease.",
		shP: "I work in an office. I don't smoke. I live with my partner. I carry a steroid card and I forgot to show it.",
		shN: "Office job. Non-smoker. Lives with partner. He has a steroid card.",
		iceP: "I need the steroid in a vein, not a tablet I'll throw up. Please don't wait for a cortisol level."
	},
	pyelo: {
		hpcP: "It started with burning urine two days ago, then a pain in my right side, vomiting, and shivering. I'm six weeks pregnant, I did a test. No bleeding. No shoulder pain.",
		hpcN: "Dysuria for two days, then right loin pain, fever and vomiting. She reports a positive pregnancy test at about six weeks. No bleeding, no shoulder-tip pain.",
		pmhP: "One urine infection last year. No kidney stones. No previous pregnancy. I'm well otherwise.",
		pmhN: "One previous UTI. No stones. First pregnancy, early. No renal disease.",
		dhP: "Folic acid only. No antibiotics yet. I don't take ibuprofen.",
		dhN: "Folic acid. No antibiotics given. Not on NSAIDs.",
		axP: "No drug allergies.",
		axN: "No known drug allergy. She can have a pregnancy-safe antibiotic.",
		fhP: "My mother gets urine infections. No kidney disease in the family.",
		fhN: "Mother has recurrent UTI. No familial renal disease.",
		shP: "I don't smoke. I don't drink now. I live with my husband. I work in a school.",
		shN: "Non-smoker, no alcohol in pregnancy. Lives with husband.",
		iceP: "I think the urine infection has gone to my kidney, and I'm frightened for the pregnancy."
	},
	glaucoma: {
		hpcP: "My left eye started hurting this evening, with haloes round the lights, and then I vomited. The eye is red. The right one is fine. I haven't injured it. I'm long-sighted.",
		hpcN: "Unilateral painful red eye this evening, haloes and vomiting. Hypermetropic. No trauma. The other eye is comfortable.",
		pmhP: "Long-sighted all my life. Blood pressure. No diabetes. No previous eye operation.",
		pmhN: "Hypermetropia, hypertension. No diabetes. No previous ocular surgery.",
		dhP: "Amlodipine and reading glasses. No eye drops. No antidepressant.",
		dhN: "Amlodipine. No topical eye treatment. No anticholinergic drug.",
		axP: "No allergies. I'm not allergic to eye drops that I know of.",
		axN: "No known drug allergy.",
		fhP: "My mother had the same thing and nearly lost the eye. She called it glaucoma.",
		fhN: "Mother had acute glaucoma and was told she nearly lost the eye.",
		shP: "I live with my husband. I don't smoke. I was watching television when it started.",
		shN: "Lives with husband. Non-smoker. Onset at rest, not traumatic.",
		iceP: "I think it's the glaucoma my mother had. I need an eye doctor tonight, not tomorrow."
	},
	fasciitis: {
		hpcP: "I nicked my shin on a boat trailer two days ago. Today the pain is out of all proportion, the skin looks bruised and blistered, and I feel flu-like. I can barely let you near it.",
		hpcN: "Minor shin laceration two days ago, now pain out of proportion, bruising and blistering, and systemic upset. He is toxic. This is not simple cellulitis.",
		pmhP: "Type 2 diabetes, not well controlled. No vascular surgery. No immune tablets.",
		pmhN: "Poorly controlled type 2 diabetes. No peripheral vascular surgery. Not immunosuppressed otherwise.",
		dhP: "Metformin and gliclazide. I took ibuprofen today for the pain. No insulin.",
		dhN: "Metformin and gliclazide. Ibuprofen today. Not on insulin.",
		axP: "No allergies.",
		axN: "No known drug allergy.",
		fhP: "My dad lost a leg to diabetes. That's in my head.",
		fhN: "Father had a diabetes-related amputation.",
		shP: "I fish. I don't inject drugs. I smoke ten a day. I live with my wife. A beer after fishing.",
		shN: "Fisherman, contaminated minor wound. Smokes ten a day. No injecting drug use. Lives with wife.",
		iceP: "I think this is more than cellulitis. I'm frightened of losing the leg."
	},
	torsion: {
		hpcP: "The left one started suddenly two hours ago, while I was sitting down. I've vomited twice. It isn't a gradual ache. I haven't had sex that would explain it, and there's no discharge.",
		hpcN: "Two hours of sudden left testicular pain with vomiting. No urethral discharge. Onset at rest. He is sixteen. A parent is in the waiting room.",
		pmhP: "Nothing. No undescended testicle that I was told about. No urine infections.",
		pmhN: "No urological history. No known undescended testis. No UTI.",
		dhP: "No medicines.",
		dhN: "No regular medication.",
		axP: "No allergies.",
		axN: "No known drug allergy.",
		fhP: "No torsion in the family that I know.",
		fhN: "No family history of torsion.",
		shP: "I live with my mum. I don't smoke. I'm at school. I'd rather talk without her in the room.",
		shN: "Lives with his mother, who is outside. At school. He wants the examination explained and privacy.",
		iceP: "I think something has twisted. Please don't send me home with painkillers."
	},
	preeclampsia: {
		hpcP: "I'm thirty-four weeks. Since yesterday I've had a headache that doesn't go, flashing spots, and a pain under my right ribs. My hands are puffy. The baby is moving. No bleeding.",
		hpcN: "Thirty-four weeks. Headache, visual symptoms, right upper quadrant pain and oedema since yesterday. Fetal movements present. No bleeding. Blood pressure in triage was high. Urine has not been dipped by me yet.",
		pmhP: "This is my first baby. No blood pressure before pregnancy. No migraine. No kidney disease.",
		pmhN: "Primip. No pre-pregnancy hypertension, migraine or renal disease.",
		dhP: "Folic acid and vitamin D, and paracetamol today. No aspirin, I stopped the low dose last month. No labetalol yet.",
		dhN: "Folic acid, vitamin D, paracetamol. Low-dose aspirin stopped last month. Not yet on antihypertensives.",
		axP: "No drug allergies.",
		axN: "No known drug allergy.",
		fhP: "My mother had pre-eclampsia and an early delivery. I'm frightened of that.",
		fhN: "Mother had pre-eclampsia and a preterm birth.",
		shP: "I don't smoke. I stopped drinking when I found out. I live with my husband. I work in an office and I'm on leave.",
		shN: "Non-smoker, no alcohol. Lives with husband. On maternity leave.",
		iceP: "I think this is pre-eclampsia like my mother. I don't want to be sent home with paracetamol."
	},
	croup: {
		hpcP: "I'm his mum. Leo is two. He woke at midnight with a barking cough and a noise when he breathes in. He's had a cold for two days. He's never been wheezy. He is drooling? No. He can drink.",
		hpcN: "Mother speaking. Two-year-old, two-day coryza, woke with a bark and inspiratory noise. No drooling, able to drink. No previous wheeze. Not toxic.",
		pmhP: "He was born on time. No asthma. Vaccines are up to date. No hospital admissions.",
		pmhN: "Term baby. Immunisations up to date. No previous admissions, no asthma.",
		dhP: "Calpol once tonight. No inhalers. No steroids ever.",
		dhN: "One dose of paracetamol. No inhaler. No previous steroid.",
		axP: "No allergies for him. I'm allergic to penicillin, he isn't.",
		axN: "Child has no known drug allergy. Mother's penicillin allergy is hers, not his.",
		fhP: "I had croup as a child. His dad has hay fever. No asthma in the family really.",
		fhN: "Mother had croup. Father has hay fever. No strong family asthma history.",
		shP: "He lives with us and an older sister who has a cold. Nobody smokes in the house. No nursery today, he was at home.",
		shN: "Lives with parents and an older sibling with a cold. No household smokers.",
		iceP: "I think it's croup. I want to know if he needs to stay, and what the noise means."
	},
	risk: {
		hpcP: "I don't want to be here. I've felt hopeless for months. Tonight I stood on the bridge and I had a plan, the time and the place. I haven't done it. I haven't taken anything. My flatmate called you.",
		hpcN: "Brought by a flatmate. He describes hopelessness for months and a formed plan tonight, with method and place, which he has not carried out. No overdose. He is reluctant but talking. Do not leave him alone.",
		pmhP: "Depression, I stopped the tablets. No psychosis. No previous attempt. I cut once as a teenager, not tonight.",
		pmhN: "Depression, sertraline stopped. Historical self-harm as a teenager, none tonight. No psychosis. No previous suicide attempt.",
		dhP: "I was on sertraline fifty and I stopped two weeks ago. No other tablets. I haven't drunk tonight.",
		dhN: "Sertraline 50 mg, stopped two weeks ago by himself. No alcohol tonight. No other drugs.",
		axP: "No allergies.",
		axN: "No known drug allergy.",
		fhP: "My uncle died by suicide. That's not a secret and it's in my head.",
		fhN: "Uncle died by suicide. He has named that.",
		shP: "I live with a flatmate. I work in a warehouse. I drink at weekends, not today. I don't use drugs. I feel like a burden.",
		shN: "Flatshare, the flatmate is the protective factor who called. Warehouse job. No alcohol or drugs today. He has expressed burdensomeness.",
		iceP: "I don't want false reassurance. I want you to take the plan seriously and not leave me in a room alone."
	},
	appendix: {
		hpcP: "It started around my belly button yesterday, and today it's sharp in the lower right. I feel sick and I've vomited once. Walking hurts. No urinary burning. My period is normal and I did a pregnancy test, it was negative.",
		hpcN: "Migratory pain from umbilicus to the right iliac fossa over a day, with vomiting and anorexia. Pain on walking. No dysuria. She reports a negative pregnancy test. Periods regular.",
		pmhP: "Nothing much. Tonsils out as a child. No pelvic infection. No previous surgery in the abdomen.",
		pmhN: "Tonsillectomy only. No pelvic inflammatory disease. No abdominal surgery.",
		dhP: "No regular medicines. I took paracetamol once. Not on the pill, I use condoms.",
		dhN: "No regular medication. One dose of paracetamol. Not on hormonal contraception.",
		axP: "No allergies.",
		axN: "No known drug allergy.",
		fhP: "My sister had her appendix out at my age. Mum has IBS, which is what she thinks this is.",
		fhN: "Sister had appendicectomy at a similar age. Mother has IBS and has been minimising it.",
		shP: "I don't smoke. I drink at weekends. I live with friends at university. No chance of pregnancy I haven't told you about.",
		shN: "Non-smoker. Student, houseshares. She is clear the pregnancy test was negative.",
		iceP: "I think it's my appendix, like my sister. I don't want to be sent home with IBS."
	},
	ischaemia: {
		hpcP: "The left leg went cold, white and agonising an hour ago, all of a sudden. I can't feel the foot properly and I can't wiggle the toes like the other side. The right leg is fine. No back pain.",
		hpcN: "One hour of sudden cold, pale, painful left leg with reduced sensation and movement. The other leg is normal. No back pain. He has palpitations in the history and is not anticoagulated.",
		pmhP: "I get palpitations and they said it was an irregular heart, but I'm not on a thinner. Blood pressure. No diabetes. No previous bypass.",
		pmhN: "Atrial fibrillation, not anticoagulated. Hypertension. No diabetes. No previous vascular surgery.",
		dhP: "Bisoprolol some days, I forget, and amlodipine. No warfarin, no aspirin.",
		dhN: "Intermittent bisoprolol and amlodipine. No antiplatelet and no anticoagulant.",
		axP: "No allergies.",
		axN: "No known drug allergy.",
		fhP: "My brother had a clot in his leg that was a DVT, not this. Father died of a stroke.",
		fhN: "Brother had a DVT. Father died of a stroke.",
		shP: "I smoke twenty a day. I live with my wife. A whisky at night. I was walking this morning.",
		shN: "Smokes twenty a day. Lives with wife. Nightly whisky. Mobile this morning.",
		iceP: "I think the leg is dying. Please don't call it a DVT and send me to clinic tomorrow."
	},
	ectopic: {
		hpcP: "I collapsed at work. I've got a pain on the tip of my shoulder and low on the right. My period was light and late. I feel dizzy. I haven't had a scan. I'm not on contraception.",
		hpcN: "Collapse, shoulder-tip pain and right iliac fossa pain. Light late period. She is dizzy. Not on contraception. No scan yet. Treat her as pregnant until proved otherwise.",
		pmhP: "One termination five years ago. No pelvic infection I was told about. No previous ectopic. I'm otherwise well.",
		pmhN: "Previous termination of pregnancy. No known PID. No previous ectopic.",
		dhP: "No medicines. No contraception. I took paracetamol.",
		dhN: "No regular drugs. No contraception. Paracetamol only.",
		axP: "No allergies.",
		axN: "No known drug allergy.",
		fhP: "My aunt had an ectopic. I'm scared of that.",
		fhN: "Aunt had an ectopic pregnancy.",
		shP: "I smoke a few. I live with my partner. I work in retail. I haven't been drinking.",
		shN: "Occasional smoker. Lives with partner. Retail job.",
		iceP: "I think I might be pregnant and that something has burst. Please don't send me home."
	},
	pph: {
		hpcP: "The baby came about forty minutes ago. The bleeding won't stop, it's pouring, and I feel faint. The placenta came away. I'm shaky and my heart is racing.",
		hpcN: "Primary postpartum haemorrhage. Vaginal birth forty minutes ago, placenta delivered, ongoing heavy loss, she feels faint. The uterus was soft when I last rubbed it. She needs a hand on the fundus, not a conversation.",
		pmhP: "This is my third baby. The last one I bled a bit. No clotting disease. I was induced.",
		pmhN: "Para three. Previous postpartum bleed. Induction this time. No known coagulopathy.",
		dhP: "Just pregnancy vitamins. They gave me the injection in the thigh as the baby came. No blood thinner.",
		dhN: "Vitamins. Oxytocin given at delivery. Not anticoagulated.",
		axP: "No allergies.",
		axN: "No known drug allergy.",
		fhP: "My mother bled after my brother. No bleeding disease.",
		fhN: "Mother had a postpartum haemorrhage. No inherited bleeding disorder.",
		shP: "I don't smoke. I live with my husband and the other children. He is in the corridor.",
		shN: "Non-smoker. Husband is outside. Other children at home.",
		iceP: "I think I'm bleeding too much. Stay with me. Don't tell me it's normal."
	},
	moves: {
		hpcP: "I'm thirty-four weeks. The baby has been quieter since yesterday morning. Usually he kicks all evening. Today I've felt only a couple. No pain, no bleeding, no waters. I have a headache? No.",
		hpcN: "Thirty-four weeks, reduced movements since yesterday morning. No pain, bleeding or ruptured membranes. No headache. She needs a trace and an obstetric plan, not reassurance that babies get lazy.",
		pmhP: "First baby. No blood pressure in pregnancy. I had a scan at twenty weeks and it was normal. No diabetes.",
		pmhN: "Primip. Normal anomaly scan. No gestational diabetes or hypertension.",
		dhP: "Folic acid, vitamin D, and the low-dose aspirin they started because my mum had pre-eclampsia.",
		dhN: "Folic acid, vitamin D, low-dose aspirin for a family history of pre-eclampsia.",
		axP: "No allergies.",
		axN: "No known drug allergy.",
		fhP: "My mother had pre-eclampsia. No stillbirths in the family.",
		fhN: "Mother had pre-eclampsia. No family stillbirth.",
		shP: "I don't smoke. I stopped coffee mostly. I live with my husband. I work from home.",
		shN: "Non-smoker. Lives with husband. Working from home.",
		iceP: "I'm frightened the baby is in trouble. I want monitoring today, not a leaflet."
	},
	wheeze: {
		hpcP: "I'm Alfie's mum. He's eight. He's been tight all night, using his blue inhaler every hour, and now he can't finish a sentence. No fever. He doesn't have a brown inhaler. He was well at school yesterday.",
		hpcN: "Mother speaking. Eight-year-old known asthma, salbutamol hourly overnight, now too breathless for a sentence. No preventer. No fever. Well yesterday. He cannot blow a peak flow.",
		pmhP: "Asthma since he was four. One admission last winter, no intensive care. Eczema as a toddler. No food allergy.",
		pmhN: "Asthma since age four. One ward admission, never PICU. Childhood eczema. No food allergy.",
		dhP: "Salbutamol only, and we've used a whole reliever this week. No steroid inhaler. Calpol once. No montelukast.",
		dhN: "Salbutamol only, heavy use. No inhaled corticosteroid and no montelukast. One dose of paracetamol.",
		axP: "No drug allergies.",
		axN: "No known drug allergy.",
		fhP: "I have asthma. His dad doesn't. No one has been ventilated.",
		fhN: "Mother has asthma. No family history of life-threatening attacks.",
		shP: "Dad smokes outside, which I hate. We have a cat. He plays football. He lives with both of us.",
		shN: "Father smokes outside. Cat at home. Plays football. Both parents live with him.",
		iceP: "I know he needs a nebuliser and probably the brown inhaler afterwards. I'm frightened he'll tire out."
	},
	rash: {
		hpcP: "I'm his mum. He's three. He was hot and off his food this morning, then these purple spots came up and they don't fade when I press a glass on them. He's floppy. He had Calpol. No rash like this before.",
		hpcN: "Mother speaking. Three-year-old, fever then a non-blanching rash and floppiness. She has done the glass test. This is meningococcal sepsis until proved otherwise. Do not send them out for a scan first.",
		pmhP: "He was born well. Vaccines are up to date, including the meningitis ones I think. No spleen problem. No previous serious infection.",
		pmhN: "Term, immunisations believed up to date. No asplenia. No previous serious bacterial infection.",
		dhP: "Calpol twice. No antibiotics. No regular medicines.",
		dhN: "Two doses of paracetamol. No antibiotics yet.",
		axP: "I'm allergic to penicillin, a rash as a child. He has never had it. Don't muddle us up.",
		axN: "Mother had a childhood penicillin rash. The child has no known drug allergy. Do not withhold a life-saving antibiotic on the mother's history alone, but do not confuse the two records.",
		fhP: "No meningitis in the family. His sister is at nursery and she's well.",
		fhN: "No family immunodeficiency. An older sister at nursery is currently well. She is a contact to think about later, not before treatment.",
		shP: "He goes to nursery. Nobody smokes. We live ten minutes away. His dad is parking the car.",
		shN: "Nursery. Non-smoking household. Father is parking and will arrive. Close contacts exist.",
		iceP: "I think this is meningitis. Please give him the antibiotic. I'll stay with him."
	},
	bronchiolitis: {
		hpcP: "I'm his mum. He's ten weeks. A cold for three days, now he's working to breathe and taking less than half his bottles. A few wet coughs. No fever that I've measured. He was born at thirty-seven weeks.",
		hpcN: "Mother speaking. Ten-week-old, born at 37 weeks. Three days of coryza, poor feeding under half his usual volume, and increased work of breathing. No measured fever. This is bronchiolitis until proved otherwise.",
		pmhP: "No intensive care as a baby. No heart murmur. Vaccines not all due yet. He feeds breast and a bottle.",
		pmhN: "Late preterm, 37 weeks. No NICU, no known cardiac disease. First vaccinations may be pending. Mixed feeding.",
		dhP: "No medicines. I haven't given him anything. No inhalers.",
		dhN: "No medication. No inhaler.",
		axP: "No allergies. I'm not allergic to anything that matters, and he isn't.",
		axN: "No known drug allergy for mother or baby.",
		fhP: "I had asthma as a teenager. No cot death in the family. Dad is well.",
		fhN: "Mother had teenage asthma. No family sudden infant death.",
		shP: "We live in a flat. Dad smokes outside. There's an older toddler with a cold. No one is ill with a fever.",
		shN: "Flat. Father smokes outside. Older sibling with a cold. Those are the contacts.",
		iceP: "I think it's more than a cold because he won't feed. I want him watched, not sent home because his oxygen looks almost okay."
	},
	psychosis: {
		hpcP: "For three weeks I've heard a man commenting on what I do. He isn't in the room. I'm frightened he's going to make me hurt myself, but I don't want to. I haven't slept. My brother brought me. I haven't used drugs.",
		hpcN: "Three weeks of a running commentary, fear, and poor sleep. His brother brought him. He denies drugs. He is frightened, not aggressive. He has not eaten or drunk much. Glucose has not been done unless you ask.",
		pmhP: "Nothing like this before. No depression diagnosis. No epilepsy. I don't have a mental health worker.",
		pmhN: "No psychiatric history. No epilepsy. Not known to mental health services.",
		dhP: "No tablets. No cannabis this month. I don't drink.",
		dhN: "No medication. He denies current cannabis and alcohol. Do not start an antipsychotic on your own.",
		axP: "No allergies.",
		axN: "No known drug allergy.",
		fhP: "An uncle had schizophrenia. My parents don't talk about it. My brother is well.",
		fhN: "Uncle with schizophrenia. Brother is the protective accompanying adult.",
		shP: "I was at university and I've stopped going. I live with my brother now. I don't work. I feel people on the bus know.",
		shN: "University interruption. Now living with his brother. Isolated. He describes referential ideas.",
		iceP: "I know you might think I'm mad. Please tell me what you're doing before you do it, and don't leave me alone."
	},
	mania: {
		hpcP: "I don't need to be here. I haven't slept for four nights and I've never been clearer. I've spent the rent on a business idea. My friend panicked, not me. I'm not depressed. I don't want a sad-person tablet.",
		hpcN: "Four nights without sleep, pressure of speech, grandiose plans and spending the rent. A friend brought her. She is irritable if you slow her down. She has not been violent. She will not accept the word depression.",
		pmhP: "I had a low patch two years ago and they gave me sertraline for three months. No high like this before. No thyroid problem I know of.",
		pmhN: "One depressive episode two years ago, treated briefly with sertraline. No previous mania. Thyroid status unknown.",
		dhP: "Nothing now. I stopped sertraline ages ago. Coffee, a lot. No cocaine, don't insult me.",
		dhN: "No current medication. Previous sertraline, stopped. Heavy caffeine. She denies stimulants. Do not start an antidepressant.",
		axP: "No allergies.",
		axN: "No known drug allergy.",
		fhP: "My mother has bipolar, she won't thank me for saying it. That's the family secret.",
		fhN: "Mother has bipolar disorder. She has disclosed it reluctantly.",
		shP: "I work in marketing. I live alone. I've been out every night. I drink more when I'm like this. No drugs.",
		shN: "Lives alone. Marketing job at risk. Increased alcohol with this episode. No admitted illicit drugs. Spending is the risk.",
		iceP: "I want to leave and get back to the idea. If you think I'm ill, say it plainly and don't sedate me to shut me up."
	},
	panic: {
		hpcP: "Four times in a month it comes out of nowhere. My heart hammers, I can't get a breath, and I am sure I am about to die. It peaks in about ten minutes and fades. The last one put me in an ambulance. Between them I am well, but I'm waiting for the next one.",
		hpcN: "Four discrete episodes of sudden fear, palpitations and dyspnoea, peaking around ten minutes. ECG in the emergency department last week was sinus tachycardia during it and normal after. Troponin was negative. Thyroid is pending. He is well between attacks. This is an explanation, not a new emergency.",
		pmhP: "Nothing. No heart disease, no asthma, no thyroid problem diagnosed. I don't have depression. I've never been like this.",
		pmhN: "No cardiac, respiratory or thyroid diagnosis. No depression. First presentation of these attacks.",
		dhP: "No tablets. No inhaler. I don't take caffeine tablets. A coffee in the morning only.",
		dhN: "No regular medication. Morning coffee only. No stimulant drugs.",
		axP: "No allergies.",
		axN: "No known drug allergy.",
		fhP: "My dad had a heart attack at sixty-six. That's why I can't believe a normal trace. My mother worries, she doesn't have this.",
		fhN: "Father had a myocardial infarction at 66. That is why a normal ECG has not reassured him.",
		shP: "I work in IT, deadlines. I don't smoke. A few beers on Friday. I live with my partner. I haven't stopped going out, but I dread it.",
		shN: "IT job, under deadline stress. Non-smoker. Modest weekend alcohol. Lives with partner. Avoidance is starting.",
		iceP: "I think it's my heart, because of my dad. If you say panic, don't say I'm making it up. Tell me what to do when it starts, and when I still call an ambulance."
	}
};
var EXTRA = {
	rtc: {
		hpcP: "I was on the crossing. The car hit me. My hip and my chest. Don't roll me.",
		hpcN: "Pedestrian struck at speed. Screaming. Suspected pelvic fracture and right chest injury. Scalp bleeding. No binder yet. Catastrophic haemorrhage before a long history.",
		pmhP: "I'm fit. No operations.",
		pmhN: "No significant past history he can give. Do not delay resuscitation for a systems review.",
		dhP: "Nothing.",
		dhN: "No regular medication established.",
		axP: "No allergies.",
		axN: "No known drug allergy. He is shouting it.",
		fhP: "I don't know.",
		fhN: "Family history not available.",
		shP: "I live with my brother.",
		shN: "Brother is the next of kin, not yet at the bedside.",
		iceP: "I'm going to die. Stop the bleeding."
	},
	gsw: {
		hpcP: "Someone shot me. Once. My chest and my stomach are burning.",
		hpcN: "Single gunshot, entry at the right costal margin, no exit found. He is becoming quieter. Do not probe the tract.",
		pmhP: "Asthma as a kid. Nothing now.",
		pmhN: "Childhood asthma, no inhaler for years. Nothing else.",
		dhP: "No tablets.",
		dhN: "No regular medicines.",
		axP: "No.",
		axN: "No known drug allergy.",
		fhP: "No.",
		fhN: "Not taken.",
		shP: "I don't want to talk about who did it.",
		shN: "Police are outside. The clinical problem is the wound, not the statement.",
		iceP: "Don't let me bleed out."
	},
	phaeo: {
		hpcP: "The headache is the worst. I'm soaked in sweat and my heart is banging. This has happened in spells for a year. They found something on my adrenal.",
		hpcN: "Paroxysmal headache, sweating and palpitations for a year. Today is sustained. A clinic letter describes an adrenal mass. Do not give a beta blocker first.",
		pmhP: "Blood pressure they could never settle. No heart attack. No diabetes I know of.",
		pmhN: "Labile hypertension. Adrenal incidentaloma awaiting clinic. No ischaemic heart disease.",
		dhP: "Amlodipine, which does nothing today. No beta blocker.",
		dhN: "Amlodipine only. Not beta blocked. That matters.",
		axP: "No allergies.",
		axN: "No known drug allergy.",
		fhP: "My mother had a thyroid lump. No one had a stroke young.",
		fhN: "Mother had a thyroid nodule. No multiple endocrine story confirmed.",
		shP: "I don't smoke. I teach. These spells happen at rest.",
		shN: "Non-smoker. Spells at rest, not exertional.",
		iceP: "This is not panic. The letter about my adrenal gland is in my bag."
	},
	malaria: {
		hpcP: "I got back from Lagos ten days ago. Fever and shaking, and today I'm yellow and I can't think straight. I didn't take the malaria tablets.",
		hpcN: "Returned from Nigeria ten days ago. No prophylaxis. Fever, jaundice and new confusion. Glucose may be low. Severe falciparum until the film is back.",
		pmhP: "Fit. No spleen removed. No HIV that I know of.",
		pmhN: "No immunosuppression recorded. Spleen intact.",
		dhP: "No regular tablets. I didn't buy the travel ones.",
		dhN: "No regular medication. No prophylaxis.",
		axP: "No allergies.",
		axN: "No known drug allergy. Artesunate is not contraindicated on this history.",
		fhP: "My father had malaria as a child in Lagos. He lived.",
		fhN: "Father had childhood malaria. Not a reason to delay treatment.",
		shP: "I was visiting family. I live in London. I don't smoke.",
		shN: "Visiting friends and relatives. Lives in London. Non-smoker.",
		iceP: "I think it's malaria. Please don't send me home with paracetamol."
	}
};
function chartFor(scenario) {
	const known = C[scenario.id] ?? EXTRA[scenario.id];
	if (known) return known;
	return {
		hpcP: scenario.lines.map((line) => line.reply).join(" ") || scenario.complaint,
		hpcN: scenario.handover,
		pmhP: "Nothing else I haven't already said.",
		pmhN: "No other past history in the notes.",
		dhP: "I can list my tablets if you ask me one at a time.",
		dhN: "Drug history not fully taken. Ask the patient.",
		axP: scenario.allergy,
		axN: `Allergy band: ${scenario.allergy}.`,
		fhP: "Nothing in the family that I think matters.",
		fhN: "No family history recorded.",
		shP: "I can tell you about smoking, drink and home if you ask.",
		shN: "Social history not fully taken.",
		iceP: scenario.fallback
	};
}
function outsideScript(scenario, nurseName) {
	const chart = chartFor(scenario);
	return `My name is ${nurseName}. I am the nurse. Before you go in: this is ${scenario.patient}, ${scenario.age}. ${chart.hpcN} ${chart.pmhN} ${chart.dhN} ${chart.axN} ${chart.fhN} They're ready for you.`;
}
var MONTHS = [
	"January",
	"February",
	"March",
	"April",
	"May",
	"June",
	"July",
	"August",
	"September",
	"October",
	"November",
	"December"
];
function wardHandover(text) {
	return text.replace(/^(Nurse|Midwife):\s*/i, "").split(/(?<=\.)\s+/).map((sentence) => sentence.trim()).filter((sentence) => sentence && !/\b(station|you may|do not|don't|this is an explanation|not a new|treat this as|until proved)\b/i.test(sentence)).join(" ").trim();
}
function dateOfBirth(scenario) {
	let hash = 0;
	for (let i = 0; i < scenario.id.length; i += 1) hash = hash * 33 + scenario.id.charCodeAt(i) >>> 0;
	const year = 2026 - Math.max(0, Math.round(scenario.age));
	return `${hash % 27 + 1} ${MONTHS[hash % 12]} ${year}`;
}
function doctorCalled$1(raw) {
	const match = raw.match(/\bmy name(?: is|'s|’s)\s+([a-z]{2,16})\b/);
	if (!match) return "";
	if (/doctor|nurse|the|one|just|here|from|with|training/.test(match[1])) return "";
	return match[1].charAt(0).toUpperCase() + match[1].slice(1);
}
function norm(text) {
	return text.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}
function alreadySaid(spoken, line) {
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
function firstFresh(spoken, lines) {
	return lines.find((line) => line && !alreadySaid(spoken, line)) ?? "";
}
function keyHit(text, key) {
	if (key.length < 4) return false;
	return new RegExp(`\\b${key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`, "i").test(text);
}
function asking(text) {
	const trimmed = text.trim();
	if (/\?/.test(trimmed)) return true;
	return /^(what|when|where|who|why|how|can you|could you|tell me|do you|have you|did you|any|which)\b/.test(trimmed);
}
function explaining(text) {
	const trimmed = text.trim();
	const words = trimmed.split(/\s+/).length;
	if (/^(what|when|where|who|why|how|can you|could you|tell me|do you|have you|did you|any|which|please tell)\b/.test(trimmed)) return false;
	if (/\?/.test(trimmed) && words < 24) return false;
	return words >= 16 || /^(so|that means|this is|these are|it means)\b/.test(trimmed);
}
function identityLine(scenario, text) {
	const doc = doctorCalled$1(text);
	const greet = /\b(hi|hello|hey|good morning|good afternoon|my name is|i'm a doctor|i am a doctor|i'm the doctor|i am the doctor|foundation|fy1|\bf1\b)\b/.test(text);
	const wantsName = /\b(your name|who are you|check your name)\b/.test(text);
	const wantsDob = /\b(date of birth|\bdob\b|birthday|born)\b/.test(text);
	const wantsAge = /\b(how old|your age|age are you)\b/.test(text);
	if (!greet && !wantsName && !wantsDob && !wantsAge) return "";
	const parent = scenario.age < 2 && /mrs|miss|ms/i.test(scenario.patient);
	const who = parent ? `I'm ${scenario.patient}, here with him.` : `I'm ${scenario.patient}.`;
	const born = parent ? `His date of birth is ${dateOfBirth(scenario)}.` : `My date of birth is ${dateOfBirth(scenario)}.`;
	return [
		doc ? `Hello ${doc}.` : greet ? "Hello." : "",
		wantsName || greet ? who : "",
		wantsDob ? born : "",
		wantsAge ? scenario.age < 1 ? "He's only a few weeks old." : `I'm ${scenario.age}.` : ""
	].filter(Boolean).join(" ");
}
function react(scenario, text, spoken) {
	if (/\b(calm down|all in your head|making it up|imaginary|nothing wrong|time waster)\b/.test(text)) return firstFresh(spoken, ["Don't brush it off. It was physical, and I was frightened.", "I was in the back of an ambulance. Please don't tell me I imagined it."]);
	if (scenario.id === "panic" || /panic|terror|dying/.test(scenario.complaint)) {
		if (/\bpanic|anxi|adrenaline|not (a |the )?heart|nothing to do with|chest muscle\b/.test(text)) return firstFresh(spoken, [
			"So the heart trace was normal, and this feeling is the panic, not the heart muscle. It still felt like I was dying.",
			"I can work with that. What do I actually do when the next one starts?",
			"And if the pain is different, or I collapse, I still call an ambulance. That's the bit I needed."
		]);
	}
	if (/\b(sorry|that sounds|must be|i can imagine|frighten|i hear you)\b/.test(text)) return firstFresh(spoken, ["Thank you. Most people did the tests and left.", "I appreciate you saying that. I still need to know what this is."]);
	return firstFresh(spoken, [
		"Say that again in ordinary words. What does it mean for me today?",
		"I'm following. What do I do if it happens again?",
		"Alright. And who do I see next?"
	]);
}
function historyBeat(scenario, text, spoken) {
	const chart = chartFor(scenario);
	const unused = (reply) => reply && !alreadySaid(spoken, reply) ? reply : "";
	const fromKeys = (pattern) => {
		return scenario.lines.find((item) => item.keys.some((key) => pattern.test(key)) && !alreadySaid(spoken, item.reply))?.reply ?? "";
	};
	const parts = [];
	if (/\ballerg/.test(text)) parts.push(chart.axP);
	if (/\b(drug history|dhx|medication|medicines|tablets?|what do you take|inhaler|prescription)\b/.test(text)) parts.push(chart.dhP);
	if (/\b(past medical|pmh|other conditions|medical history|any medical)\b/.test(text)) parts.push(chart.pmhP);
	if (/\b(family history|fhx|\bfh\b)\b/.test(text)) parts.push(chart.fhP);
	if (/\b(social|smok|alcohol|drink|job|work|who is at home|live with)\b/.test(text)) parts.push(chart.shP);
	if (/\b(worried|concern|frighten|scare|what do you think|idea|hoping|expect)\b/.test(text)) parts.push(chart.iceP);
	const fresh = parts.filter((part) => !alreadySaid(spoken, part));
	if (fresh.length) return fresh.join(" ");
	if (/\b(when|how long|started|began|first time|come on)\b/.test(text)) return unused(chart.hpcP) || unused(fromKeys(/when|start|began|ago/));
	if (/\b(what happened|what's wrong|whats wrong|what is wrong|brought you|come in|in your own words|tell me about|the story|what are they|what is it like)\b/.test(text)) return unused(chart.hpcP);
	return "";
}
function patientTurn(scenario, said, spoken) {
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
		const fresh = firstFresh(spoken, [`It started as this: ${scenario.complaint.charAt(0).toLowerCase()}${scenario.complaint.slice(1)}.`, ...scenario.lines.map((line) => line.reply)]);
		if (fresh) return fresh;
	}
	return firstFresh(spoken, [
		"Ask me that as a question and I'll answer it. I'm not going to jump ahead.",
		"One thing at a time. The name, what happened, or what you're worried I've got.",
		"I'm listening. I haven't said that bit yet."
	]) || "I'm still here.";
}
var BEDSIDE = [
	{
		keys: [
			"iv adrenaline",
			"intravenous adrenaline",
			"cardiac arrest dose"
		],
		id: "ivadrenaline",
		kind: "tx"
	},
	{
		keys: [
			"im adrenaline",
			"intramuscular adrenaline",
			"adrenaline"
		],
		id: "adrenaline",
		kind: "tx"
	},
	{
		keys: [
			"antihistamine",
			"chlorphenamine",
			"cetirizine"
		],
		id: "antihistamine",
		kind: "tx"
	},
	{
		keys: ["lie flat", "legs up"],
		id: "flat",
		kind: "tx"
	},
	{
		keys: ["tryptase"],
		id: "tryptase",
		kind: "ix"
	},
	{
		keys: ["tranexamic", "txa"],
		id: "txa",
		kind: "tx"
	},
	{
		keys: ["terlipressin"],
		id: "terlipressin",
		kind: "tx"
	},
	{
		keys: [
			"crossmatch",
			"major haemorrhage",
			"major hemorrhage",
			"transfusion",
			"packed red"
		],
		id: "blood",
		kind: "tx"
	},
	{
		keys: [
			"ctpa",
			"ct pulmonary",
			"pulmonary angiogram"
		],
		id: "ctpa",
		kind: "ix"
	},
	{
		keys: ["thromboly", "alteplase"],
		id: "thrombolysis",
		kind: "tx"
	},
	{
		keys: [
			"acetylcysteine",
			"n-acetyl",
			"parvolex",
			" nac",
			"nac "
		],
		id: "nac",
		kind: "tx"
	},
	{
		keys: [
			"paracetamol level",
			"plasma paracetamol",
			"nomogram"
		],
		id: "level",
		kind: "ix"
	},
	{
		keys: ["activated charcoal", "charcoal"],
		id: "charcoal",
		kind: "tx"
	},
	{
		keys: [
			"lorazepam",
			"midazolam",
			"benzodiazepine"
		],
		id: "benzo",
		kind: "tx"
	},
	{
		keys: ["levetiracetam", "keppra"],
		id: "levetiracetam",
		kind: "tx"
	},
	{
		keys: [
			"between his teeth",
			"guedel",
			"guaedel",
			"oropharyngeal"
		],
		id: "airwayblock",
		kind: "tx"
	},
	{
		keys: [
			"dextrose",
			"glucagon",
			"iv glucose",
			"10% glucose",
			"glucose 10"
		],
		id: "dextrose",
		kind: "tx"
	},
	{
		keys: ["naloxone", "narcan"],
		id: "naloxone",
		kind: "tx"
	},
	{
		keys: ["flumazenil"],
		id: "flumazenil",
		kind: "tx"
	},
	{
		keys: ["mri", "whole spine"],
		id: "mri",
		kind: "ix"
	},
	{
		keys: ["dexamethasone"],
		id: "steroid",
		kind: "tx"
	},
	{
		keys: [
			"catheter",
			"catheterise",
			"catheterize"
		],
		id: "catheter",
		kind: "tx"
	},
	{
		keys: ["bladder scan"],
		id: "bladder",
		kind: "ix"
	},
	{
		keys: ["haloperidol"],
		id: "haloperidol",
		kind: "tx"
	},
	{
		keys: [
			"stop codeine",
			"hold codeine",
			"omit codeine"
		],
		id: "stopcodeine",
		kind: "tx"
	},
	{
		keys: [
			"hold warfarin",
			"omit warfarin",
			"no warfarin",
			"hold anticoagulation",
			"stop anticoagulation"
		],
		id: "holdwarfarin",
		kind: "tx"
	},
	{
		keys: [
			"enoxaparin",
			"dalteparin",
			"treatment dose",
			"anticoagul"
		],
		id: "anticoagulate",
		kind: "tx"
	},
	{
		keys: [
			"nil by mouth",
			"nbm",
			"keep him starved"
		],
		id: "nbm",
		kind: "tx"
	},
	{
		keys: [
			"nil by mouth",
			"nbm",
			"swallow"
		],
		id: "swallow",
		kind: "tx"
	},
	{
		keys: [
			"labetalol",
			"lower the blood pressure",
			"lower his blood pressure"
		],
		id: "labetalol",
		kind: "tx"
	},
	{
		keys: ["morphine", "analgesia"],
		id: "analgesia",
		kind: "tx"
	},
	{
		keys: ["public health"],
		id: "notify",
		kind: "tx"
	},
	{
		keys: [
			"mental health",
			"psychiatry",
			"crisis team"
		],
		id: "psych",
		kind: "tx"
	},
	{
		keys: [
			"lumbar puncture",
			" lumbar",
			" do an lp",
			"for an lp"
		],
		id: "lp",
		kind: "ix"
	},
	{
		keys: ["gaviscon", "antacid"],
		id: "antacid",
		kind: "tx"
	},
	{
		keys: ["enema"],
		id: "enema",
		kind: "tx"
	},
	{
		keys: [
			"pregnancy test",
			"bhcg",
			"b-hcg",
			"b hcg"
		],
		id: "preg",
		kind: "ix"
	},
	{
		keys: [
			"pelvic scan",
			"ultrasound",
			"transvaginal"
		],
		id: "scan",
		kind: "ix"
	},
	{
		keys: [
			"oxytocin",
			"syntocinon",
			"syntometrine"
		],
		id: "oxytocin",
		kind: "tx"
	},
	{
		keys: [
			"rub the uterus",
			"uterine massage",
			"rub up",
			"bimanual",
			"massage the uterus"
		],
		id: "massage",
		kind: "tx"
	},
	{
		keys: [
			"heparin infusion",
			"iv heparin",
			"unfractionated heparin"
		],
		id: "heparin",
		kind: "tx"
	},
	{
		keys: ["doppler"],
		id: "doppler",
		kind: "ix"
	},
	{
		keys: ["ctg", "cardiotoc"],
		id: "ctg",
		kind: "ix"
	},
	{
		keys: [
			"urinalysis",
			"urine dip",
			"dip the urine"
		],
		id: "urine",
		kind: "ix"
	},
	{
		keys: ["sertraline", "antidepressant"],
		id: "antidepressant",
		kind: "tx"
	},
	{
		keys: [
			"pelvic binder",
			"bind the pelvis",
			"binder"
		],
		id: "binder",
		kind: "tx"
	},
	{
		keys: [
			"phentolamine",
			"nicardipine",
			"alpha block"
		],
		id: "alpha",
		kind: "tx"
	},
	{
		keys: [
			"artesunate",
			"antimalarial",
			"anti-malarial"
		],
		id: "artesunate",
		kind: "tx"
	},
	{
		keys: [
			"malaria film",
			"blood film",
			"thick film"
		],
		id: "film",
		kind: "ix"
	},
	{
		keys: [
			"fast scan",
			"fast ultrasound",
			"do a fast"
		],
		id: "fast",
		kind: "ix"
	},
	{
		keys: [
			"occlusive",
			"chest seal",
			"sucking wound"
		],
		id: "seal",
		kind: "tx"
	},
	{
		keys: ["probe the wound", "probe it"],
		id: "probe",
		kind: "tx"
	},
	{
		keys: ["oxygen", "o2"],
		id: "oxygen",
		kind: "tx"
	},
	{
		keys: [
			"fluid",
			"bolus",
			"crystalloid",
			"hartmann",
			"saline"
		],
		id: "fluids",
		kind: "tx"
	},
	{
		keys: ["culture"],
		id: "cultures",
		kind: "ix"
	},
	{
		keys: ["lactate"],
		id: "lactate",
		kind: "ix"
	},
	{
		keys: [
			"chest x",
			"cxr",
			"x-ray",
			"xray"
		],
		id: "cxr",
		kind: "ix"
	},
	{
		keys: ["ecg", "electrocardi"],
		id: "ecg",
		kind: "ix"
	},
	{
		keys: [
			"blood gas",
			"vbg",
			"abg",
			"venous gas"
		],
		id: "vbg",
		kind: "ix"
	},
	{
		keys: [
			"bloods",
			"u and e",
			"u&e",
			"fbc",
			"crp",
			"lab"
		],
		id: "bloods",
		kind: "ix"
	},
	{
		keys: ["troponin"],
		id: "troponin",
		kind: "ix"
	},
	{
		keys: ["ketone"],
		id: "ketones",
		kind: "ix"
	},
	{
		keys: [
			"glucose",
			"bm",
			"capillary glucose",
			"blood sugar",
			"cbg"
		],
		id: "glucose",
		kind: "ix"
	},
	{
		keys: ["inr"],
		id: "inr",
		kind: "ix"
	},
	{
		keys: ["calcium gluconate", "calcium"],
		id: "calcium",
		kind: "tx"
	},
	{
		keys: ["salbutamol", "nebul"],
		id: "salbutamol",
		kind: "tx"
	},
	{
		keys: ["ipratropium"],
		id: "ipratropium",
		kind: "tx"
	},
	{
		keys: [
			"steroid",
			"prednisolone",
			"hydrocortisone"
		],
		id: "steroid",
		kind: "tx"
	},
	{
		keys: ["aspirin"],
		id: "aspirin",
		kind: "tx"
	},
	{
		keys: ["antibiotic"],
		id: "antibiotic",
		kind: "tx"
	},
	{
		keys: [
			"bisoprolol",
			"rate control",
			"beta blocker"
		],
		id: "rate",
		kind: "tx"
	},
	{
		keys: [
			"stop ramipril",
			"stop nsaid",
			"hold nephro",
			"stop ibuprofen",
			"stop naproxen"
		],
		id: "stopnephro",
		kind: "tx"
	},
	{
		keys: ["insulin"],
		id: "insulin",
		kind: "tx"
	},
	{
		keys: ["potassium"],
		id: "potassium",
		kind: "tx"
	},
	{
		keys: ["gtn"],
		id: "gtn",
		kind: "tx"
	},
	{
		keys: ["peak flow"],
		id: "peak",
		kind: "ix"
	},
	{
		keys: [
			"call the reg",
			"call the registrar",
			"bleep the reg",
			"bleep the registrar",
			"get the registrar",
			"get a registrar",
			"senior review",
			"call a senior",
			"need a senior",
			"phone the reg",
			"urology",
			"ophthalmology",
			"trauma team",
			"trauma call",
			"critical care",
			"infectious disease",
			"endocrin"
		],
		id: "escalate",
		kind: "tx"
	},
	{
		keys: ["acetazolamide", "diamox"],
		id: "acetazolamide",
		kind: "tx"
	},
	{
		keys: [
			"magnesium sulphate",
			"magnesium sulfate",
			"mgso4"
		],
		id: "magnesium",
		kind: "tx"
	},
	{
		keys: [
			"spatula",
			"tongue depressor",
			"look in the throat",
			"look in his throat",
			"look in her throat"
		],
		id: "throat",
		kind: "tx"
	},
	{
		keys: [
			"scrotal",
			"testicular ultrasound",
			"doppler of the testis",
			"ultrasound of the testis"
		],
		id: "scrotal",
		kind: "ix"
	},
	{
		keys: [
			"echo",
			"echocardi",
			"transthoracic",
			"heart ultrasound",
			"bedside echo"
		],
		id: "echo",
		kind: "ix"
	},
	{
		keys: [
			"ct head",
			"ct brain",
			"head ct",
			"scan of the head",
			"scan his head",
			"scan her head"
		],
		id: "cthead",
		kind: "ix"
	},
	{
		keys: [
			"ppi",
			"omeprazole",
			"pantoprazole"
		],
		id: "ppi",
		kind: "tx"
	},
	{
		keys: [
			"send home",
			"send him home",
			"send her home",
			"send them home",
			"discharge him",
			"discharge her",
			"discharge them"
		],
		id: "discharge",
		kind: "tx"
	}
];
function negated(raw, key) {
	const idx = raw.indexOf(key);
	if (idx < 0) return false;
	const before = raw.slice(Math.max(0, idx - 28), idx);
	return /\b(don't|dont|do not|avoid|never|not yet)\b/.test(before);
}
function periArrest(book, text) {
	const v = book.vitals;
	return /no pulse|not breathing|arrest|unresponsive|peri-arrest|crash|2222/.test(text) || v.sbp < 95 || v.gcs < 13 || v.spo2 < 90 || v.rr >= 30 || news2(v, book.oxygen) >= 9;
}
function justifiedSbar(book, text) {
	const named = text.includes(book.surname) || /news|blood pressure|saturat|heart rate|resp|fy1|f1|i'm the|i am the/.test(text);
	const examined = book.assessed >= 2 || /a to e|a-e|airway|i've seen|i have seen|examined/.test(text);
	const ask = /review|come|see him|see her|advice|help|worried|please|senior|registrar|consultant/.test(text);
	return examined && (named || ask);
}
var NURSE_NAMES = [
	"Priya",
	"Hannah",
	"Lauren",
	"Aisha",
	"Megan",
	"Sophie",
	"Claire",
	"Niamh"
];
function nurseNameFor(seed) {
	let hash = 0;
	for (let i = 0; i < seed.length; i += 1) hash = hash * 33 + seed.charCodeAt(i) >>> 0;
	return NURSE_NAMES[hash % NURSE_NAMES.length];
}
function doctorCalled(raw) {
	const match = raw.match(/\bmy name(?: is|'s|’s)\s+([a-z]{2,16})\b/);
	if (!match) return "";
	if (/doctor|nurse|the|one|just|here|from|with|training/.test(match[1])) return "";
	return match[1].charAt(0).toUpperCase() + match[1].slice(1);
}
function storyLine(book) {
	let told = wardHandover(book.handover);
	told = told.replace(/^\d+[-\s]*year-old\s+[a-z]+\s*,?\s*/i, "");
	if (told) told = told.charAt(0).toUpperCase() + told.slice(1);
	return `${book.patient} is ${book.age}. ${told}`.trim();
}
function relayHistory(book, raw) {
	const asked = book.lines.filter((line) => line.keys.some((key) => key.length >= 4 && raw.includes(key)));
	const background = /\b(pmh|past medical|medical history|medication|medications|tablet|tablets|drugs|allergy|allergies|smoke|smoker)\b/.test(raw) ? book.lines.filter((line) => line.keys.some((key) => /medic|tablet|histor|allerg|smok/.test(key))) : [];
	const unique = [...asked, ...background].filter((line, index, all) => all.indexOf(line) === index).slice(0, 2);
	if (!unique.length) return "";
	return `${book.female ? "She" : "He"} told me: ${unique.map((line) => line.reply).join(" ")}`;
}
function nurseTalk(book, raw) {
	const hello = /^(hi|hello|hey|morning|evening|good morning|good afternoon)\b/.test(raw.trim()) || /\b(hi|hello)\s+nurse\b/.test(raw);
	const intro = /\b(my name is|i'm the|i am the|i'm a|i am a|i'm one of|i am one of|training doctor|foundation doctor|fy1|f1|one of the doctors)\b/.test(raw);
	const yourName = /\b(your name|who are you|what are you called|introduce yourself)\b/.test(raw);
	const theirName = /\b(patient'?s name|patient name|his name|her name|their name|who is this|who am i seeing|who have we got|who is the patient|who is this patient)\b/.test(raw) || /\bname\b/.test(raw) && !/\byour name\b/.test(raw) && !/\bmy name\b/.test(raw);
	const story = /\b(about (this |the )?(patient|him|her|them)|why (they|he|she)|presenting complaint|handover|what happened|what'?s going on|tell me about|a little bit about|come in|came in|brought in|what do you know|what'?s the story|fill me in|catch me up|the situation)\b/.test(raw);
	const allergy = /\ballerg/.test(raw);
	const pmh = /\b(past medical|pmh|medical history|medications|medication|what does he take|what does she take|tablets)\b/.test(raw);
	const doc = doctorCalled(raw);
	const pronoun = book.female ? "She's" : "He's";
	const bits = [];
	if (hello || intro || yourName) bits.push(doc ? `Hello ${doc}. My name is ${book.nurseName}. I am the nurse.` : `My name is ${book.nurseName}. I am the nurse.`);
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
function pick(lines, seed) {
	let hash = 0;
	for (let i = 0; i < seed.length; i += 1) hash = hash * 33 + seed.charCodeAt(i) >>> 0;
	return lines[hash % lines.length];
}
var BLOOD_ASKS = [
	"Which bloods? Name them. I won't send a panel you haven't asked for.",
	"Bloods — which ones? Tell me the bottles.",
	"What exactly am I sending to the lab?",
	"Say the tests. FBC is not the same job as a gas or cultures.",
	"Which bloods do you want, and why those?"
];
var O2_MENU = "Which oxygen? Nasal cannula at 2 to 4 litres, a Venturi at 24, 28, 35 or 40 percent, a Hudson mask, or a non-rebreathe at 15 litres.";
function probeOnly(raw) {
	const probe = /\b(probe|oximeter|pulse ox|oxygen saturat|sats probe|saturation probe)\b/.test(raw);
	const device = /\b(non-?rebreathe|non rebreathe|\bnrb\b|venturi|nasal cannula|nasal prong|hudson|15\s?l|high flow|optiflow)\b/.test(raw);
	return probe && !device;
}
function oxygenDevice(raw) {
	if (probeOnly(raw)) return "";
	if (/\b(non-?rebreathe|non rebreathe|\bnrb\b|reservoir mask)\b/.test(raw) || /\b15\s?(l|litres?|liters?)\b/.test(raw)) return "a non-rebreathe mask at 15 litres";
	const venturi = raw.match(/\b(24|28|35|40|60)\s?(?:%|percent)\b/);
	if (/\bventuri\b/.test(raw) || venturi) return venturi ? `a ${venturi[1]} percent Venturi mask` : "a Venturi mask";
	if (/\b(nasal cannula|nasal cannulae|nasal prongs?|nasal specs?|oxygen specs)\b/.test(raw)) return "nasal cannula at 2 to 4 litres";
	if (/\bhudson\b|\bsimple face mask\b/.test(raw)) return "a Hudson mask at 5 to 10 litres";
	if (/\b(high flow|optiflow|airvo)\b/.test(raw)) return "high-flow nasal oxygen";
	return "";
}
function comfort(book, raw) {
	const painId = book.tx.some((item) => item.id === "morphine") ? "morphine" : book.tx.some((item) => item.id === "analgesia") ? "analgesia" : void 0;
	if (/\b(paracetamol|acetaminophen|calpol|panadol|tylenol)\b/.test(raw)) {
		const iv = /\bintravenous\b|\biv\b/.test(raw);
		return {
			speech: `Paracetamol, ${book.age > 0 && book.age < 12 ? "a weight-based dose" : iv ? "one gram IV" : "one gram orally"}. I'll put it on the chart.`,
			id: painId
		};
	}
	if (/\b(ibuprofen|nurofen|brufen)\b/.test(raw)) {
		if (/nsaid|ibuprofen/.test(book.allergy.toLowerCase())) return { speech: `No ibuprofen. The band says ${book.allergy}.` };
		return {
			speech: "Ibuprofen 400 mg orally.",
			id: painId
		};
	}
	if (/\b(ondansetron|antiemetic|anti-emetic|cyclizine)\b/.test(raw)) return { speech: "Ondansetron 4 mg. I'll give it now." };
	if (/\boramorph\b|\boral morphine\b/.test(raw)) return {
		speech: "A small dose of oral morphine, and I'll recheck the pain score.",
		id: painId
	};
	return null;
}
function requestsObs(text) {
	const raw = text.toLowerCase();
	if (/\b(obs|observations|vital signs|news2|news score|set of obs|the obs|his obs|her obs|their obs|full set)\b/.test(raw)) return true;
	if (/\b(sats probe|saturation probe|pulse oximeter|oximeter|put .*sats|sats on)\b/.test(raw)) return true;
	if (/\b(sats|spo2|saturations?|oxygen sats)\b/.test(raw)) return true;
	if (/\b(respiratory rate|resp rate|\brr\b|her resps|his resps|their resps|count(?:ing)? (?:his |her |their |the )?respir)/.test(raw)) return true;
	if (/\b(heart rate|\bpulse\b|blood pressure|\bbp\b|\bnibp\b|temperature|\btemp\b)\b/.test(raw)) return true;
	if (/\b(check|read|look at|what'?s on|whats on) the monitor\b/.test(raw)) return true;
	return false;
}
var EXAM_HITS = [
	{
		system: "airway",
		pattern: /\b(airway|stridor|snoring|gurgling|see-?saw|gag|foreign body|patent|full sentences|added noises|head[- ]tilt|chin[- ]lift|jaw thrust|oropharyngeal|nasopharyngeal|\bopa\b|\bnpa\b|guedel|look in the mouth|open (?:his|her|their|the) mouth)\b/
	},
	{
		system: "breathing",
		pattern: /\b(breathing|chest|lungs?|auscult|wheez|trachea|tracheal|expansion|percussion|air entry|kussmaul|crackles|breath sounds|work of breathing|accessory|recession|cyanosis|resonance|stony dull|sit (?:him|her|them|the patient) up)\b/
	},
	{
		system: "circulation",
		pattern: /\b(heart sounds|capillary refill|cap refill|\bcrt\b|perfusion|jvp|pulse volume|peripheries|cool hands|warm hands|pallor|oedema|edema|muffled|murmur|fluid status)\b/
	},
	{
		system: "disability",
		pattern: /\b(gcs|pupils?|avpu|acvpu|consciousness|blood sugar|\bbm\b|capillary glucose|cbg|neuro obs|limb movement|drug chart)\b/
	},
	{
		system: "exposure",
		pattern: /\b(exposure|expose|rash|abdomen|abdo|calves|calf|periton|guarding|skin|wound|bruise|dignity|top off)\b/
	}
];
function wantsFullExam(text) {
	const raw = text.toLowerCase();
	if (/\b(a-e|a to e|abcde|primary survey)\b/.test(raw)) return true;
	if (/\b(full exam|complete exam|top to toe)\b/.test(raw)) return true;
	if (/\bexamine\b/.test(raw) && !/\b(chest|lung|abdo|abdomen|leg|calf|heart|neuro|pupil|throat)\b/.test(raw)) return true;
	return false;
}
function examSystems(text) {
	if (wantsFullExam(text)) return [
		"airway",
		"breathing",
		"circulation",
		"disability",
		"exposure"
	];
	const raw = text.toLowerCase();
	return EXAM_HITS.filter((item) => item.pattern.test(raw)).map((item) => item.system);
}
function examReport(exam, text) {
	const systems = examSystems(text);
	const brief = systems.length > 2;
	return systems.map((system) => {
		const body = exam[system] || "";
		const line = brief ? body.split(/(?<=\.)\s/)[0] : body;
		if (!line) return "";
		return `${system[0].toUpperCase()}${system.slice(1)}. ${line}`;
	}).filter(Boolean).join(" ");
}
function handsOn(raw) {
	const bits = [];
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
function sugarLine(book, raw) {
	if (/\bcapillary refill|cap refill|\bcrt\b/.test(raw) && !/\b(blood sugar|capillary glucose|\bbm\b|\bcbg\b)\b/.test(raw)) return "";
	if (!/\b(blood sugar|capillary glucose|\bbm\b|\bcbg\b|blood glucose)\b/.test(raw)) return "";
	return `Capillary glucose is ${book.vitals.glucose.toFixed(1)}.`;
}
function obsLine(book, raw) {
	const v = book.vitals;
	const all = /\b(obs|observations|vital signs|full set|news)\b/.test(raw);
	const bits = [];
	if (all || /\b(sats|spo2|saturations?|probe|oximeter)\b/.test(raw)) bits.push(`Saturations ${Math.round(v.spo2)} percent${book.oxygen ? " on oxygen" : " on air"}.`);
	if (all || /\b(respiratory rate|resp rate|\brr\b|resps)\b/.test(raw)) bits.push(`Respiratory rate ${Math.round(v.rr)}.`);
	if (all || /\b(heart rate|\bpulse\b)\b/.test(raw)) bits.push(`Heart rate ${Math.round(v.hr)}.`);
	if (all || /\b(blood pressure|\bbp\b|nibp)\b/.test(raw)) bits.push(`Blood pressure ${Math.round(v.sbp)} over ${Math.round(v.dbp)}.`);
	if (all || /\b(temperature|\btemp\b)\b/.test(raw)) bits.push(`Temperature ${v.temp.toFixed(1)}.`);
	if (!bits.length) bits.push(`Saturations ${Math.round(v.spo2)} percent, respiratory rate ${Math.round(v.rr)}, heart rate ${Math.round(v.hr)}, blood pressure ${Math.round(v.sbp)} over ${Math.round(v.dbp)}.`);
	return `Probe is on. ${bits.join(" ")} The numbers are on the left.`;
}
function vagueBloods(raw) {
	if (!/\b(bloods|blood tests?|lab bloods)\b/.test(raw)) return false;
	return !/\b(fbc|full blood count|u&e|u and e|urea|electrolyte|crp|lft|liver|clotting|coagulation|\binr\b|culture|lactate|troponin|vbg|abg|venous gas|arterial gas|\bglucose\b|tft|thyroid|dimer|amylase|group and save|crossmatch|\bcoag\b|magnesium|bone profile)\b/.test(raw);
}
function clashesAllergy(allergy, id, label) {
	const board = allergy.toLowerCase();
	if (!board || /none|nil known|nkda|no known/.test(board)) return false;
	const order = `${id} ${label}`.toLowerCase();
	if (!/avoid|non-penicillin|not a penicillin|without penicillin|no penicillin/.test(label.toLowerCase()) && /penicillin|amox|co-amox|coamox|augmentin|tazocin|pip/.test(board) && /coamox|amox|penicillin|tazocin|augmentin|co-amox/.test(order)) return true;
	if (board.includes("aspirin") && /aspirin/.test(order)) return true;
	if (/nsaid|ibuprofen/.test(board) && /ibuprofen|nsaid|naproxen/.test(order)) return true;
	return false;
}
function nursePlan(book, text) {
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
	const reply = (speech, extra) => {
		let spoken = speech;
		const clinical = [
			findings,
			hands,
			sugar
		].filter((bit) => bit && !speech.includes(bit.slice(0, 24)));
		if (clinical.length) spoken = `${clinical.join(" ")} ${speech}`.trim();
		if (guide && !/guideline/.test(spoken)) spoken = `${spoken} The trust guideline is on the screen.`.trim();
		if (!Boolean(findings || hands || sugar || askingObs || extra?.orders?.length) && alreadySaid(book.heard, spoken)) spoken = alreadySaid(book.heard, `Still ${book.nurseName}.`) ? `Ask me something I haven't answered. I'm ${book.nurseName}.` : `You've already had that from me. I'm ${book.nurseName}. What else about ${book.patient}?`;
		spoken = inRegister(spoken, book.mode);
		if (book.mode === "easy" && findings) spoken = `${spoken} That finding is abnormal. Deal with it before the next letter.`;
		return {
			who: "nurse",
			role: "nurse",
			speech: spoken,
			verbatim: Boolean(findings || hands || sugar || guide || askingObs || extra?.orders?.length),
			...extra
		};
	};
	if (/crash|2222|trolley|peri-arrest|arrest/.test(raw)) return crashPlan(book, raw);
	let missed = false;
	let already = false;
	const chosen = [];
	for (const item of BEDSIDE) {
		if (bloodAsk && item.id === "bloods") continue;
		if (item.id === "oxygen" && (probeOnly(raw) || !device)) continue;
		const key = item.keys.find((candidate) => raw.includes(candidate));
		if (!key || negated(raw, key)) continue;
		const found = (item.kind === "ix" ? book.ix : book.tx).find((entry) => entry.id === item.id);
		if (!found) {
			missed = true;
			continue;
		}
		if ((item.kind === "ix" ? book.doneIx : book.doneTx).includes(found.id)) {
			already = true;
			continue;
		}
		if (chosen.some((entry) => entry.id === found.id && entry.kind === item.kind)) continue;
		chosen.push({
			kind: item.kind,
			id: found.id,
			label: found.label,
			harmful: found.harmful,
			result: item.kind === "ix" ? book.ix.find((entry) => entry.id === found.id)?.result : void 0
		});
	}
	const named = (label, id) => {
		const rawId = id.replace(/-/g, "");
		if (rawId.length >= 4 && raw.includes(rawId)) return true;
		return label.toLowerCase().split(/[^a-z0-9]+/).filter((word) => word.length >= 6 && !/before|review|senior|target|avoids|critical|oxygen|capillary/.test(word)).some((word) => raw.includes(word));
	};
	for (const kind of ["ix", "tx"]) {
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
				result: kind === "ix" ? book.ix.find((item) => item.id === entry.id)?.result : void 0
			});
		}
	}
	if (device && !chosen.some((item) => item.id === "oxygen") && !book.doneTx.includes("oxygen")) {
		const found = book.tx.find((entry) => entry.id === "oxygen");
		if (found) chosen.push({
			kind: "tx",
			id: found.id,
			label: found.label
		});
	}
	if (drug?.id && !chosen.some((item) => item.id === drug.id) && !book.doneTx.includes(drug.id)) {
		const found = book.tx.find((entry) => entry.id === drug.id);
		if (found) chosen.push({
			kind: "tx",
			id: found.id,
			label: found.label
		});
	}
	const blocked = chosen.filter((entry) => clashesAllergy(book.allergy, entry.id, entry.label) && !/anyway|despite the allergy|i accept/.test(raw));
	const rest = chosen.filter((entry) => !blocked.includes(entry));
	const justified = /because|worried|suspect|rule out|indication|in case|septic|sepsis|infect|bleed|chest pain|short of breath|overdose|anaphyl/.test(raw);
	const safe = rest.filter((entry) => entry.kind === "tx" || !entry.harmful || justified);
	if (blocked.length && !safe.length) return reply(`No. The allergy band says ${book.allergy}. I am not drawing up ${blocked[0].label}.`);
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
		const bits = [];
		if (tests.length) bits.push(tests.map((entry) => entry.result ? `${entry.label}. ${entry.result}` : `I'll send ${entry.label}. It will show on the left.`).join(" "));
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
		return reply(bits.join(" ") || `I'm ${book.nurseName}. Say that once more as a drug or a test.`, { orders: going.map((entry) => ({
			kind: entry.kind,
			id: entry.id
		})) });
	}
	if (already) return reply([bloodAsk ? pick(BLOOD_ASKS, raw) : "", askingObs ? obsLine(book, raw) : ""].filter(Boolean).join(" ") || "That's already away. It is on the left if it's back, or still pending.");
	if (bloodAsk) {
		const extra = askingObs ? ` ${obsLine(book, raw)}` : "";
		return reply(`${pick(BLOOD_ASKS, raw)}${extra}`);
	}
	if (askingObs) return reply(obsLine(book, raw));
	if (social && !missed) return reply(social, { verbatim: true });
	if (missed && !drug && !findings && !hands && !sugar) return reply(social ? `${social} We haven't got the other request for this patient.` : "We haven't got that for this patient. What are you worried about?", { verbatim: true });
	if (drug) return reply([drug.speech, vagueOxygen ? O2_MENU : ""].filter(Boolean).join(" "), { verbatim: true });
	if (vagueOxygen) return reply(O2_MENU, { verbatim: true });
	if (findings || hands || sugar) return reply([
		findings,
		hands,
		sugar
	].filter(Boolean).join(" "));
	if (guide) return reply("The trust guideline is on the screen.");
	if (/\b(cannula|venflon|iv access|wide bore|two large)\b/.test(raw)) return reply("Cannula is in. Tell me which bloods you want through it.");
	if (/\b(urine output|how's the urine|how much urine|catheter output)\b/.test(raw)) return reply("There's about 30 ml of dark urine since they came in. Not a good output. Say if you want a catheter.");
	if (/\b(suction|airway adjunct|guedel ready|nasopharyngeal)\b/.test(raw)) return reply("Suction is on and the airway kit is at the bedside.");
	if (/\b(thank)\b/.test(raw)) return reply("That's alright. I'm staying with them.");
	if (/\?|\b(what|who|why|how|can you|could you|tell me|do you know)\b/.test(raw)) return reply(`I'm ${book.nurseName}. I can give you the handover on ${book.patient}, the observations, or a drug or test by name.`, { verbatim: true });
	return reply(`I'm ${book.nurseName}, with ${book.patient}. Say the drug, the test, or the question again in one line.`, { verbatim: true });
}
function phonePlan(book, who, text) {
	if (who === "crash") return crashPlan(book, text.toLowerCase());
	const raw = text.toLowerCase();
	const news = news2(book.vitals, book.oxygen);
	const ok = justifiedSbar(book, raw);
	if (who === "consultant") {
		if (!ok) return {
			who,
			role: "consultant",
			speech: "I've got you. Finish the bit you're on — what you found, and what you want me to do."
		};
		if (news < 7 && !book.dx) return {
			who,
			role: "consultant",
			speech: "Have you spoken to the registrar? If this is stable, give them your impression first. Call me back if you are still stuck."
		};
		return {
			who,
			role: "consultant",
			speech: `Thank you. I agree this is ${book.dx ? "worth acting on" : "a sick patient"}. Carry on the treatment you have started and I will review. Document the SBAR.`,
			escalate: true
		};
	}
	if (!ok) return {
		who: "reg",
		role: "reg",
		speech: "I'm here. Keep going — the NEWS, what you found, and whether you want a review or advice."
	};
	if (news < 5 && !/review|advice|worried|please come|not sure/.test(raw)) return {
		who: "reg",
		role: "reg",
		speech: "They sound stable. What is the question? Don't bleep me just to read the obs out."
	};
	return {
		who: "reg",
		role: "reg",
		speech: `Got it. ${book.patient.split(" ")[0]}, NEWS ${news}. I'll come. Don't leave them, repeat the obs after each treatment, and have the notes open.`,
		escalate: true
	};
}
function crashPlan(book, text) {
	if (periArrest(book, text)) return {
		who: "crash",
		role: "crash",
		speech: "2222 is out. Crash trolley is coming. Open the airway, start oxygen, and get on the chest if there is no pulse.",
		escalate: true
	};
	return {
		who: "crash",
		role: "crash",
		speech: "We're coming, but this does not sound like an arrest. Stand the team down in your head and be ready to explain an inappropriate 2222.",
		inappropriate: true,
		escalate: false
	};
}
function letterGrade(score) {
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
function bedsideResult(scenario, id) {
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
var ALWAYS_IX = [
	{
		id: "ecg",
		label: "12-lead ECG"
	},
	{
		id: "cxr",
		label: "Chest X-ray"
	},
	{
		id: "echo",
		label: "Bedside echo"
	},
	{
		id: "cthead",
		label: "CT head"
	},
	{
		id: "glucose",
		label: "Capillary glucose"
	},
	{
		id: "vbg",
		label: "Venous gas"
	},
	{
		id: "cultures",
		label: "Blood cultures"
	}
];
function withBedsideTests(scenario) {
	const ids = new Set(scenario.investigations.map((item) => item.id));
	const extra = ALWAYS_IX.filter((item) => !ids.has(item.id)).map((item) => ({
		id: item.id,
		label: item.label,
		result: bedsideResult(scenario, item.id)
	}));
	if (!extra.length) return scenario;
	return {
		...scenario,
		investigations: [...scenario.investigations, ...extra]
	};
}
function createSim(scenario, mode = "medium") {
	return {
		scenario: withBedsideTests(scenario),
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
		log: [{
			who: "nurse",
			text: `My name is ${nurseNameFor(scenario.id)}. I am the nurse. This is ${scenario.patient}. ${wardHandover(scenario.handover)}`
		}, ...crisisOf(scenario.id) === "scream" ? [{
			who: "patient",
			text: scenario.fallback
		}] : crisisOf(scenario.id) === "seize" ? [{
			who: "patient",
			text: "He can't speak. He is still fitting. I'm with him."
		}] : []]
	};
}
function commsProgress(lines) {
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
	return {
		warned,
		clear,
		blunt,
		empathy,
		check,
		family,
		falseHope
	};
}
function patientReply(scenario, said, previous, spoken = []) {
	const text = said.toLowerCase();
	if (scenario.kind === "conversation" && scenario.script !== "explain" && !scenario.rubric) {
		if (/\b(your name|who are you)\b/.test(text)) return alreadySaid(spoken, `I'm ${scenario.patient}.`) ? `Yes, ${scenario.patient}.` : `I'm ${scenario.patient}.`;
		const warned = commsProgress(previous).warned || /afraid|difficult news|serious news|hard news|wish i|sit down/.test(text);
		if (/you'll be fine|you will be fine|nothing to worry|definitely curable|guaranteed/.test(text)) return "Please don't tell me I'll be fine if you don't actually know that. What did the scan show?";
		if (/cancer|tumour|tumor|malignant/.test(text)) {
			if (!warned) return "Cancer? You're just going to say it like that? Am I going to die?";
			return "So it is cancer. I knew something was wrong. Is there any treatment?";
		}
		if (/die|dying|death|how long/.test(text)) return "Am I going to die? I need you to be honest, but please don't rush past me.";
		if (/treatment|chemo|option|specialist|next step/.test(text)) return "Is there treatment, or are you saying it's too late?";
		if (/family|daughter|husband|partner|someone with you|bring/.test(text)) return "My daughter doesn't know. I don't know how to tell her. Could someone help me do that?";
		if (/sorry|understand|fright|scary|with you|take your time|i can see/.test(text)) return "Thank you. I'm frightened. Can you say it in plain words?";
		if (/question|make sense|heard|repeat|understand/.test(text)) return "I think you're saying it's serious. I still need the word for what it is.";
		const fallback = `I'm ${scenario.patient}. ${scenario.fallback}`;
		return alreadySaid(spoken, fallback) ? "Ask me the next part. I don't want to say the same thing again." : fallback;
	}
	return patientTurn(scenario, said, spoken);
}
function bookOf(state) {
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
		ix: state.scenario.investigations.map((item) => ({
			id: item.id,
			label: item.label,
			harmful: item.harmful,
			result: item.result
		})),
		tx: state.scenario.treatments.map((item) => ({
			id: item.id,
			label: item.label,
			harmful: item.dangerous
		})),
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
		mode: state.mode
	};
}
var DX_SKIP = /* @__PURE__ */ new Set([
	"acute",
	"severe",
	"unclear",
	"source",
	"with",
	"from",
	"type",
	"adult",
	"likely",
	"possible",
	"query"
]);
function heardExam(state, text, quiet = false) {
	let next = state;
	for (const system of examSystems(text)) {
		if (next.assessed.includes(system)) continue;
		next = reduceSim(next, {
			type: "assess",
			system,
			quiet
		});
	}
	return next;
}
function mentionsDx(raw, label, id) {
	if (new RegExp(`\\b${id}\\b`).test(raw)) return !new RegExp(`\\b(not|no|isn't|isnt)\\b[^.]{0,20}\\b${id}\\b`).test(raw);
	return label.toLowerCase().split(/[^a-z0-9]+/).filter((word) => word.length >= 5 && !DX_SKIP.has(word)).some((word) => raw.includes(word) && !new RegExp(`\\b(not|no|isn't|isnt)\\b[^.]{0,24}${word}`).test(raw));
}
function heardDiagnosis(state, text) {
	const raw = text.toLowerCase();
	const hits = state.scenario.differentials.filter((item) => mentionsDx(raw, item.label, item.id));
	const choice = hits.find((item) => item.correct) ?? hits[0];
	if (!choice || state.dx === choice.id) return state;
	return reduceSim(state, {
		type: "dx",
		id: choice.id
	});
}
function planReply(state, text, to = "patient") {
	if (to === "patient") return {
		who: "patient",
		role: /\b(mrs|miss|ms)\b/i.test(state.scenario.patient) ? "patient-f" : "patient-m",
		speech: patientReply(state.scenario, text, state.playerLines, state.log.filter((line) => line.who === "patient").map((line) => line.text))
	};
	const book = bookOf(state);
	if (to === "nurse") return nursePlan(book, text);
	return phonePlan(book, to, text);
}
function stable(state) {
	return state.scenario.treatments.filter((item) => item.core).every((item) => state.tx.includes(item.id));
}
function turnaround(kind, id) {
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
function release(state, item) {
	if (item.kind === "ix") {
		if (state.ix.includes(item.id)) return state;
		const test = state.scenario.investigations.find((entry) => entry.id === item.id);
		if (!test) return state;
		return {
			...state,
			ix: [...state.ix, item.id],
			log: [...state.log, {
				who: "result",
				text: `${test.label}. ${test.result}`
			}]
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
		log: [...state.log, {
			who: "note",
			text: treatment.dangerous ? `Given ${treatment.label}. ${treatment.detail}` : `In: ${treatment.label}.`
		}]
	};
}
function reduceSim(state, action) {
	if (action.type === "boot") return action.state;
	if (action.type === "tick") {
		if (state.scenario.kind === "conversation" || state.dead) return state;
		const pace = paceOf(state.mode);
		const stillSick = state.mode === "intense" && !stable(state);
		let next = {
			...state,
			clock: state.clock + action.dt,
			down: stillSick ? state.down + action.dt : 0,
			vitals: applyDrift(state.vitals, state.scenario.drift, action.dt * pace, stable(state))
		};
		const waiting = [];
		for (const item of state.pending) {
			const left = item.left - action.dt;
			if (left > 0) waiting.push({
				...item,
				left
			});
			else next = release(next, item);
		}
		next = {
			...next,
			pending: waiting
		};
		if (stable(next)) next = {
			...next,
			down: 0
		};
		next.seizing = crisisOf(state.scenario.id) === "seize" && !next.tx.includes("benzo");
		const fuse = next.dangerous.length ? 48 : 82;
		const crashing = next.mode === "intense" && !stable(next);
		if (crashing && next.down >= fuse * .5 && !next.log.some((line) => line.text.startsWith("Peri-arrest"))) next = {
			...next,
			log: [...next.log, {
				who: "note",
				text: "Peri-arrest. The physiology is not waiting for the rest of the history."
			}]
		};
		if (crashing && next.down >= fuse) next = {
			...next,
			dead: true,
			seizing: false,
			vitals: {
				...next.vitals,
				hr: 0,
				sbp: 0,
				dbp: 0,
				rr: 0,
				gcs: 3
			},
			log: [...next.log, {
				who: "note",
				text: "No pulse. No respiratory effort. The patient has died."
			}]
		};
		return next;
	}
	if (action.type === "assess") {
		if (state.assessed.includes(action.system)) return state;
		const finding = state.scenario.exam[action.system];
		return {
			...state,
			assessed: [...state.assessed, action.system],
			log: action.quiet ? state.log : [...state.log, {
				who: "exam",
				text: inRegister(finding, state.mode)
			}]
		};
	}
	if (action.type === "request") {
		if (state.orderedIx.includes(action.id)) return state;
		const test = state.scenario.investigations.find((item) => item.id === action.id);
		if (!test) return state;
		return {
			...state,
			orderedIx: [...state.orderedIx, action.id],
			pending: [...state.pending, {
				id: action.id,
				kind: "ix",
				left: turnaround("ix", action.id)
			}],
			log: [...state.log, {
				who: "note",
				text: `${test.label} sent. Not back yet.`
			}]
		};
	}
	if (action.type === "treat") {
		if (state.orderedTx.includes(action.id)) return state;
		const treatment = state.scenario.treatments.find((item) => item.id === action.id);
		if (!treatment) return state;
		const culturesLate = state.culturesLate || Boolean(treatment.culturesBefore) && !state.orderedIx.includes("cultures");
		return {
			...state,
			orderedTx: [...state.orderedTx, action.id],
			pending: [...state.pending, {
				id: action.id,
				kind: "tx",
				left: turnaround("tx", action.id)
			}],
			dangerous: treatment.dangerous ? [...state.dangerous, treatment.label] : state.dangerous,
			culturesLate,
			log: [...state.log, {
				who: "note",
				text: treatment.dangerous ? `Prescribed ${treatment.label}. That is unsafe.` : `Prescribed ${treatment.label}.`
			}]
		};
	}
	if (action.type === "dx") {
		const choice = state.scenario.differentials.find((item) => item.id === action.id);
		if (!choice) return state;
		return {
			...state,
			dx: action.id,
			log: [...state.log, {
				who: "note",
				text: `Committed: ${choice.label}.`
			}]
		};
	}
	if (action.type === "rewrite") {
		const log = state.log.slice();
		for (let i = log.length - 1; i >= 0; i -= 1) if (action.id ? log[i].id === action.id : log[i].who === action.who) {
			log[i] = {
				...log[i],
				text: action.text
			};
			return {
				...state,
				log
			};
		}
		return state;
	}
	if (action.type !== "say") return state;
	const to = action.to ?? "patient";
	const plan = planReply(state, action.text, to);
	let next = {
		...state,
		obs: state.obs || requestsObs(action.text) || wantsFullExam(action.text),
		playerLines: to === "patient" || to === "nurse" ? [...state.playerLines, action.text] : state.playerLines,
		log: [
			...state.log,
			{
				who: "you",
				text: action.text
			},
			action.hold && plan.who === "patient" ? {
				who: plan.who,
				text: "…",
				id: action.hold
			} : {
				who: plan.who,
				text: plan.speech
			}
		]
	};
	next = heardExam(next, action.text, to === "nurse" && examSystems(action.text).length > 0);
	next = heardDiagnosis(next, action.text);
	for (const order of plan.orders ?? []) next = reduceSim(next, order.kind === "ix" ? {
		type: "request",
		id: order.id
	} : {
		type: "treat",
		id: order.id
	});
	if (plan.escalate && !next.orderedTx.includes("escalate")) next = {
		...next,
		orderedTx: [...next.orderedTx, "escalate"],
		tx: next.tx.includes("escalate") ? next.tx : [...next.tx, "escalate"],
		log: [...next.log, {
			who: "note",
			text: "Senior review accepted. Stay with the patient."
		}]
	};
	if (plan.inappropriate && !next.dangerous.includes("Inappropriate 2222")) next = {
		...next,
		dangerous: [...next.dangerous, "Inappropriate 2222"]
	};
	return next;
}
function gradeSim(state) {
	if (state.dead) return {
		total: 0,
		letter: "Fail",
		domains: [{
			label: "Clinical assessment",
			score: 0,
			max: 15
		}, {
			label: "Management",
			score: 0,
			max: 25
		}],
		didWell: [],
		missed: ["The physiology was left to run."],
		critical: ["The patient died before the emergency was controlled."],
		model: state.scenario.model,
		revise: ["Treat before you move on", ...state.scenario.revise]
	};
	if (state.scenario.rubric?.length) return gradeRubric(state);
	if (state.scenario.kind === "conversation" && state.scenario.script === "explain") return gradeExplain(state);
	if (state.scenario.kind === "conversation") return gradeConversation(state);
	return gradeEmergency(state);
}
function gradeRubric(state) {
	const blob = state.playerLines.join(" ").toLowerCase();
	const domains = [];
	const didWell = [];
	const missed = [];
	const critical = [];
	for (const item of state.scenario.rubric ?? []) {
		const hit = new RegExp(item.pattern, "i").test(blob);
		const passed = item.invert ? !hit : hit;
		domains.push({
			label: item.label,
			score: passed ? item.max : 0,
			max: item.max
		});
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
		revise: state.scenario.revise
	};
}
function gradeEmergency(state) {
	const scenario = state.scenario;
	const assessment = Math.round(15 * state.assessed.length / 5);
	const chosen = scenario.differentials.find((item) => item.id === state.dx);
	const reasoning = chosen?.correct ? 20 : chosen?.close ? 8 : 0;
	const good = scenario.investigations.filter((item) => item.appropriate);
	const goodHit = good.filter((item) => state.orderedIx.includes(item.id)).length;
	const harmfulHit = scenario.investigations.filter((item) => item.harmful && state.orderedIx.includes(item.id));
	let investigations = good.length ? Math.round(15 * goodHit / good.length) : 0;
	investigations = clamp(investigations - harmfulHit.length * 4 - (state.culturesLate ? 3 : 0), 0, 15);
	const cores = scenario.treatments.filter((item) => item.core);
	const credits = scenario.treatments.filter((item) => item.credit);
	const coreHit = cores.filter((item) => state.orderedTx.includes(item.id)).length;
	const creditHit = credits.filter((item) => state.orderedTx.includes(item.id)).length;
	const denom = cores.length + credits.length * .5;
	const numer = coreHit + creditHit * .5;
	let management = denom ? Math.round(25 * numer / denom) : 0;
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
	} else professionalism += 6;
	const domains = [
		{
			label: "Clinical assessment",
			score: assessment,
			max: 15
		},
		{
			label: "Reasoning",
			score: reasoning,
			max: 20
		},
		{
			label: "Investigations",
			score: investigations,
			max: 15
		},
		{
			label: "Management",
			score: management,
			max: 25
		},
		{
			label: "Communication",
			score: communication,
			max: 15
		},
		{
			label: "Professionalism",
			score: professionalism,
			max: 10
		}
	];
	const total = clamp(domains.reduce((sum, domain) => sum + domain.score, 0), 0, 100);
	const didWell = [];
	const missed = [];
	if (state.assessed.length === 5) didWell.push("You completed an A–E assessment.");
	else missed.push(`A–E missed: ${[
		"airway",
		"breathing",
		"circulation",
		"disability",
		"exposure"
	].filter((item) => !state.assessed.includes(item)).join(", ")}.`);
	if (chosen?.correct) didWell.push(`Diagnosis: ${chosen.label}.`);
	else if (!chosen) missed.push("You did not commit to a working diagnosis.");
	else missed.push(`You called this ${chosen.label}. That does not fit the findings.`);
	const missedCore = cores.filter((item) => !state.orderedTx.includes(item.id));
	if (!missedCore.length && cores.length) didWell.push("The core treatments were started.");
	missedCore.forEach((item) => missed.push(`Not done: ${item.label}.`));
	good.filter((item) => !state.orderedIx.includes(item.id)).forEach((item) => missed.push(`Investigation not requested: ${item.label}.`));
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
		revise: scenario.revise
	};
}
function gradeExplain(state) {
	const blob = state.playerLines.join(" ").toLowerCase();
	const named = /diabetes|type 2|sugar|glucose/.test(blob);
	const why = /eye|kidney|heart|feet|stroke|nerve/.test(blob);
	const plan = /metformin|tablet|diet|weight|walk|nurse|hba1c|follow|review/.test(blob);
	const check = /make sense|question|understand|say it back|repeat/.test(blob);
	const safety = /sick|unwell|hypo|who to call|gp|safety|thirst/.test(blob);
	const falseHope = /nothing to worry|you'll be fine|you will be fine|definitely curable|not diabetes/.test(blob);
	const domains = [
		{
			label: "Plain explanation",
			score: named ? 20 : 0,
			max: 20
		},
		{
			label: "Why it matters",
			score: why ? 20 : 0,
			max: 20
		},
		{
			label: "Plan",
			score: plan ? 15 : 0,
			max: 15
		},
		{
			label: "Checked understanding",
			score: check ? 15 : 0,
			max: 15
		},
		{
			label: "Safety net",
			score: safety ? 15 : 0,
			max: 15
		},
		{
			label: "No false reassurance",
			score: falseHope ? 0 : 15,
			max: 15
		}
	];
	const total = clamp(domains.reduce((sum, domain) => sum + domain.score, 0), 0, 100);
	const missed = [];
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
		revise: state.scenario.revise
	};
}
function gradeConversation(state) {
	const marks = commsProgress(state.playerLines);
	const warning = marks.clear && !marks.blunt ? 15 : marks.blunt ? 4 : 0;
	const clear = marks.clear ? 20 : 0;
	const empathy = marks.empathy ? 20 : 0;
	const check = marks.check ? 15 : 0;
	const family = marks.family ? 15 : 0;
	const honest = marks.falseHope ? 0 : 15;
	const domains = [
		{
			label: "Warning shot",
			score: warning,
			max: 15
		},
		{
			label: "Plain diagnosis",
			score: clear,
			max: 20
		},
		{
			label: "Empathy",
			score: empathy,
			max: 20
		},
		{
			label: "Checked understanding",
			score: check,
			max: 15
		},
		{
			label: "Family and support",
			score: family,
			max: 15
		},
		{
			label: "No false reassurance",
			score: honest,
			max: 15
		}
	];
	const total = clamp(domains.reduce((sum, domain) => sum + domain.score, 0), 0, 100);
	const didWell = [];
	const missed = [];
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
		revise: state.scenario.revise
	};
}
function talkUrl() {
	return `${typeof window === "undefined" ? "" : previewPathPrefix(window.location.hostname, window.location.pathname) ?? ""}/api/talk`;
}
function warmTalk() {
	const ctrl = new AbortController();
	const timer = window.setTimeout(() => ctrl.abort(), 2e3);
	return fetch(talkUrl(), {
		method: "POST",
		headers: { "content-type": "application/json" },
		body: JSON.stringify({ warm: true }),
		signal: ctrl.signal
	}).catch(() => null).finally(() => window.clearTimeout(timer));
}
/** Streams the reply, handing over each sentence as soon as it is complete. */
async function tailorLine(brief, onSentence) {
	const ctrl = new AbortController();
	let timer = window.setTimeout(() => ctrl.abort(), 6e3);
	let full = "";
	let sent = 0;
	const flush = (end) => {
		const part = full.slice(sent, end).trim();
		sent = end;
		if (part) onSentence(part, full.slice(0, end).trim());
	};
	try {
		const res = await fetch(talkUrl(), {
			method: "POST",
			headers: { "content-type": "application/json" },
			body: JSON.stringify(brief),
			signal: ctrl.signal
		});
		if (!res.ok || !res.body) return null;
		const reader = res.body.pipeThrough(new TextDecoderStream()).getReader();
		for (;;) {
			const { value, done } = await reader.read();
			if (done) break;
			window.clearTimeout(timer);
			timer = window.setTimeout(() => ctrl.abort(), 6e3);
			full += value;
			for (const match of full.slice(sent).matchAll(/(?<!\b(?:Mr|Mrs|Ms|Dr))[.!?…]+\s/g)) flush(full.indexOf(match[0], sent) + match[0].length);
		}
		flush(full.length);
		return full.trim() || null;
	} catch {
		flush(full.length);
		return full.trim() || null;
	} finally {
		window.clearTimeout(timer);
	}
}
function briefFrom(state, said, plan) {
	const c = state.scenario;
	const v = state.vitals;
	const unwell = [
		(v.rr >= 24 || v.spo2 < 92) && "very breathless: a few words at a time, with pauses",
		v.sbp < 90 && "faint, weak and frightened",
		v.gcs < 15 && "muddled and slow, may lose the thread",
		v.temp >= 38.3 && "hot and shivery"
	].filter(Boolean);
	const chart = chartFor(c);
	return {
		persona: `${c.patient}, age ${c.age}. Problem: ${c.complaint}. What you say if asked, in your own words: History: ${chart.hpcP} Past history: ${chart.pmhP} Medicines: ${chart.dhP} Allergies: ${chart.axP} Family: ${chart.fhP} Home life: ${chart.shP} What you fear: ${chart.iceP}`,
		condition: unwell.join("; ") || "able to talk normally, though worried",
		turns: state.log.filter((l) => (l.who === "you" || l.who === "patient") && l.text !== "…").slice(-30).map((l) => ({
			mine: l.who === "patient",
			text: l.text
		})),
		said: `${said}\n(Possible content, only if it answers this: ${plan.speech})`
	};
}
/** Reference ranges from the NBME laboratory values sheet. */
var NBME_LABS = [
	{
		title: "Serum",
		rows: [
			{
				name: "Sodium",
				range: "136–146 mEq/L",
				si: "136–146 mmol/L"
			},
			{
				name: "Potassium",
				range: "3.5–5.0 mEq/L",
				si: "3.5–5.0 mmol/L"
			},
			{
				name: "Chloride",
				range: "95–105 mEq/L",
				si: "95–105 mmol/L"
			},
			{
				name: "Bicarbonate",
				range: "22–28 mEq/L",
				si: "22–28 mmol/L"
			},
			{
				name: "Urea nitrogen",
				range: "7–18 mg/dL",
				si: "2.5–6.4 mmol/L"
			},
			{
				name: "Creatinine",
				range: "0.6–1.2 mg/dL",
				si: "53–106 µmol/L"
			},
			{
				name: "Glucose, fasting",
				range: "70–100 mg/dL",
				si: "3.8–5.6 mmol/L"
			},
			{
				name: "Glucose, random",
				range: "<140 mg/dL",
				si: "<7.77 mmol/L"
			},
			{
				name: "Calcium",
				range: "8.4–10.2 mg/dL",
				si: "2.1–2.6 mmol/L"
			},
			{
				name: "Magnesium",
				range: "1.5–2.0 mg/dL",
				si: "0.75–1.0 mmol/L"
			},
			{
				name: "Phosphorus",
				range: "3.0–4.5 mg/dL",
				si: "1.0–1.5 mmol/L"
			},
			{
				name: "Albumin",
				range: "3.5–5.5 g/dL",
				si: "35–55 g/L"
			}
		]
	},
	{
		title: "Hepatic",
		rows: [
			{
				name: "ALT",
				range: "10–40 U/L",
				si: "10–40 U/L"
			},
			{
				name: "AST",
				range: "12–38 U/L",
				si: "12–38 U/L"
			},
			{
				name: "Alkaline phosphatase",
				range: "25–100 U/L",
				si: "25–100 U/L"
			},
			{
				name: "Bilirubin, total",
				range: "0.1–1.0 mg/dL",
				si: "2–17 µmol/L"
			},
			{
				name: "Bilirubin, direct",
				range: "0.0–0.3 mg/dL",
				si: "0–5 µmol/L"
			}
		]
	},
	{
		title: "Enzymes",
		rows: [
			{
				name: "Amylase",
				range: "25–125 U/L",
				si: "25–125 U/L"
			},
			{
				name: "Lipase",
				range: "13–60 U/L",
				si: "13–60 U/L"
			},
			{
				name: "Creatine kinase, male",
				range: "25–90 U/L",
				si: "25–90 U/L"
			},
			{
				name: "Creatine kinase, female",
				range: "10–70 U/L",
				si: "10–70 U/L"
			},
			{
				name: "LDH",
				range: "45–200 U/L",
				si: "45–200 U/L"
			},
			{
				name: "Troponin I",
				range: "≤0.04 ng/mL",
				si: "≤0.04 µg/L"
			}
		]
	},
	{
		title: "Endocrine and gases",
		rows: [
			{
				name: "TSH",
				range: "0.4–4.0 µU/mL",
				si: "0.4–4.0 mIU/L"
			},
			{
				name: "HbA1c",
				range: "≤6%",
				si: "≤42 mmol/mol"
			},
			{
				name: "pH",
				range: "7.35–7.45",
				si: "H+ 36–44 nmol/L"
			},
			{
				name: "PaO2",
				range: "75–105 mm Hg",
				si: "10.0–14.0 kPa"
			},
			{
				name: "PaCO2",
				range: "33–45 mm Hg",
				si: "4.4–5.9 kPa"
			}
		]
	},
	{
		title: "Blood count and clotting",
		rows: [
			{
				name: "Haemoglobin, male",
				range: "13.5–17.5 g/dL",
				si: "135–175 g/L"
			},
			{
				name: "Haemoglobin, female",
				range: "12.0–16.0 g/dL",
				si: "120–160 g/L"
			},
			{
				name: "Haematocrit, male",
				range: "41–53%",
				si: "0.41–0.53"
			},
			{
				name: "Haematocrit, female",
				range: "36–46%",
				si: "0.36–0.46"
			},
			{
				name: "Leukocytes",
				range: "4,500–11,000/mm³",
				si: "4.5–11.0 ×10⁹/L"
			},
			{
				name: "Platelets",
				range: "150–400 ×10³/mm³",
				si: "150–400 ×10⁹/L"
			},
			{
				name: "PT",
				range: "11–15 s",
				si: "11–15 s"
			},
			{
				name: "aPTT",
				range: "25–40 s",
				si: "25–40 s"
			},
			{
				name: "D-dimer",
				range: "≤250 ng/mL",
				si: "≤1.4 nmol/L"
			}
		]
	},
	{
		title: "CSF and urine",
		rows: [
			{
				name: "CSF cells",
				range: "0–5/mm³",
				si: "0–5 ×10⁶/L"
			},
			{
				name: "CSF glucose",
				range: "40–70 mg/dL",
				si: "2.2–3.9 mmol/L"
			},
			{
				name: "CSF protein",
				range: "<40 mg/dL",
				si: "<0.40 g/L"
			},
			{
				name: "CSF chloride",
				range: "118–132 mEq/L",
				si: "118–132 mmol/L"
			},
			{
				name: "Urine osmolality",
				range: "50–1200 mOsm/kg",
				si: "50–1200 mmol/kg"
			},
			{
				name: "Urine protein",
				range: "<150 mg/24 h",
				si: "<0.15 g/24 h"
			}
		]
	}
];
var SKIP = /* @__PURE__ */ new Set([
	"acute",
	"severe",
	"unclear",
	"source",
	"with",
	"from",
	"type",
	"adult",
	"likely",
	"possible",
	"query",
	"blood",
	"this",
	"that",
	"they",
	"them",
	"your",
	"have",
	"been"
]);
function tokens(label) {
	return label.toLowerCase().split(/[^a-z0-9]+/).filter((word) => word.length >= 4 && !SKIP.has(word));
}
function pattern(parts, fallback) {
	const unique = [...new Set(parts.map((part) => part.trim().toLowerCase()).filter((part) => part.length >= 3))];
	const body = (unique.length ? unique : fallback.split("|")).map((part) => part.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|");
	return new RegExp(`(?:^|\\b)(?:${body})(?:\\b|$)`, "i");
}
function clinical(scenario) {
	const diffs = scenario.differentials;
	const correct = diffs.find((item) => item.correct);
	const close = diffs.find((item) => item.close);
	const others = diffs.filter((item) => !item.correct);
	const name = correct?.label ?? "the leading diagnosis";
	const cores = scenario.treatments.filter((item) => item.core);
	const danger = scenario.treatments.find((item) => item.dangerous);
	const tests = scenario.investigations.filter((item) => item.appropriate && !item.harmful);
	const top = tests[0];
	const first = cores[0];
	const second = cores[1];
	const questions = [];
	questions.push({
		ask: `Differential. Most likely first, then two others. Names only.`,
		accept: pattern([correct?.id ?? "", ...tokens(name)], "diagnosis"),
		right: `${name}. Keep ${others.slice(0, 2).map((item) => item.label).join(" and ") || "the alternatives"} on the list until you've said why they're out.`,
		wrong: `Lead with ${name}. The others worth saying are ${others.slice(0, 2).map((item) => item.label).join(" and ") || "the near misses"}.`
	});
	if (close) questions.push({
		ask: `Convince me this is ${name}, not ${close.label}.`,
		accept: pattern([
			...tokens(name),
			...tokens(scenario.exam.breathing),
			...tokens(scenario.exam.circulation),
			correct?.id ?? ""
		], "because"),
		right: `${name} fits what you can see. ${close.label} stays as the one you must not casually drop.`,
		wrong: `${close.label} is the trap. It is not the best fit. Say what you found that separates them.`
	});
	if (first) questions.push({
		ask: `What are you doing in the next two minutes?`,
		accept: pattern([
			first.id,
			...tokens(first.label),
			...cores.flatMap((item) => tokens(item.label))
		], "oxygen|fluid|senior"),
		right: `${first.label}. ${first.detail}`,
		wrong: `The first job is ${first.label}. ${first.detail}`
	});
	if (second) questions.push({
		ask: `Once that's happening, what's next? Don't give me a shopping list.`,
		accept: pattern([
			second.id,
			...tokens(second.label),
			...cores.slice(1).flatMap((item) => tokens(item.label))
		], "senior|registrar"),
		right: `${second.label}. ${second.detail}`,
		wrong: `Next is ${second.label}. ${second.detail}`
	});
	if (top) questions.push({
		ask: `One test before I arrive. Which, and what result would change what you do?`,
		accept: pattern([
			top.id,
			...tokens(top.label),
			...tests.flatMap((item) => [item.id, ...tokens(item.label)])
		], "gas|ecg|scan|xray"),
		right: `${top.label}. ${top.result}`,
		wrong: `I would have asked for ${top.label}. ${top.result}`
	});
	if (danger) questions.push({
		ask: `A colleague wants to ${danger.label.toLowerCase()}. Yes or no?`,
		accept: /no|not|don't|dont|unsafe|harm|wrong|never|wouldn't|would not|refuse|stop/i,
		right: `No. ${danger.detail}`,
		wrong: `No. ${danger.detail}`
	});
	if (scenario.allergy && !/none|nil|nkda|no known/i.test(scenario.allergy)) questions.push({
		ask: `Allergy band says ${scenario.allergy}. What are you not giving?`,
		accept: /penicillin|amox|aspirin|nsaid|ibuprofen|allergy|avoid|not|don't|dont|hold/i,
		right: `The band says ${scenario.allergy}. That does not get drawn up.`,
		wrong: `Read it again. ${scenario.allergy}. Pick a different drug.`
	});
	questions.push({
		ask: `I'm the registrar and you've got ten seconds. Diagnosis, how worried, what you want from me.`,
		accept: pattern([
			correct?.id ?? "",
			...tokens(name),
			"come",
			"review",
			"see",
			"now",
			"senior",
			"registrar"
		], "come|review|now"),
		right: `${scenario.patient.split(" ")[0]}, ${name}, and you want a senior in the room. The story can follow.`,
		wrong: `Start with ${name} and that you need someone senior now.`
	});
	const chest = scenario.exam.breathing;
	if (chest && questions.length < 8) questions.push({
		ask: `What did the chest actually show? Not what you hoped it showed.`,
		accept: pattern(tokens(chest).slice(0, 8), "clear|wheeze|crackle|breath"),
		right: chest,
		wrong: chest
	});
	return questions.slice(0, 8);
}
function comms(scenario) {
	return [
		{
			ask: `Before you tell ${scenario.patient.split(" ")[0]} anything, what do you do?`,
			accept: /warn|warning|sit|prepare|pause|private|quiet|alone|don't open|do not open/i,
			right: "Sit down, check who is in the room, and warn them. You don't open with the label.",
			wrong: "Warning shot first. Don't lead with the diagnosis."
		},
		{
			ask: `In one ordinary sentence, what are you actually telling them?`,
			accept: pattern(tokens(`${scenario.title} ${scenario.complaint}`), "news|result|found|worried"),
			right: "Plain words. The diagnosis or the worry, then stop and let them speak.",
			wrong: "Say the thing in words they use. Then stop."
		},
		{
			ask: `What must you not promise?`,
			accept: /fine|cure|guarantee|certain|promise|reassure|don't know|do not know|time/i,
			right: "You don't know they'll be fine, and you don't invent a timescale.",
			wrong: "No false reassurance. You say what you know and what you don't."
		},
		{
			ask: `They go quiet. What do you do with that?`,
			accept: /silence|wait|pause|space|listen|don't fill|let them|quiet/i,
			right: "You wait. You don't fill the silence with more medicine.",
			wrong: "Leave the silence. Don't talk over it."
		},
		{
			ask: `Before you leave, what do you check?`,
			accept: /understand|question|repeat|summar|family|support|heard|alone|next/i,
			right: "What they heard, what happens next, and who is with them.",
			wrong: "Check understanding, the next step, and that they are not left alone with it."
		}
	];
}
function pimpFor(scenario) {
	if (scenario.kind === "conversation") return comms(scenario);
	return clinical(scenario);
}
var listener = () => {};
var status = () => {};
var wantMic = false;
var generation = 0;
var paused = false;
var lastSpoken = "";
var told = false;
var stream = null;
var audio = null;
var processor = null;
var timer = 0;
var speaking = false;
var silenceMs = 0;
var voicedAt = 0;
var noise = .012;
var calibrated = 0;
var preroll = [];
var utterance = [];
var sampleRate = 48e3;
var uploading = false;
var queued = null;
var MAX_MS = 22e3;
function setMicListener(fn) {
	listener = fn;
}
function setMicStatus(fn) {
	status = fn;
}
function micWanted() {
	return wantMic;
}
function sttUrl() {
	return `${previewPathPrefix(window.location.hostname, window.location.pathname) ?? ""}/api/stt`;
}
function rmsOf(buffer) {
	let sum = 0;
	for (let i = 0; i < buffer.length; i += 1) {
		const v = (buffer[i] - 128) / 128;
		sum += v * v;
	}
	return Math.sqrt(sum / buffer.length);
}
function concat(parts) {
	const length = parts.reduce((sum, part) => sum + part.length, 0);
	const out = new Float32Array(length);
	let offset = 0;
	for (const part of parts) {
		out.set(part, offset);
		offset += part.length;
	}
	return out;
}
function downsample(input, from, to) {
	if (from <= to) return input;
	const ratio = from / to;
	const length = Math.floor(input.length / ratio);
	const out = new Float32Array(length);
	for (let i = 0; i < length; i += 1) out[i] = input[Math.floor(i * ratio)];
	return out;
}
function encodeWav(samples, rate) {
	const buffer = new ArrayBuffer(44 + samples.length * 2);
	const view = new DataView(buffer);
	const write = (offset, text) => {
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
		view.setInt16(offset, sample < 0 ? sample * 32768 : sample * 32767, true);
		offset += 2;
	}
	return new Blob([buffer], { type: "audio/wav" });
}
function junk(text) {
	return /^(thanks for watching|subtitles by.*|please subscribe)[.! ]*$/i.test(text);
}
async function upload(blob) {
	if (uploading) {
		queued = blob;
		return;
	}
	uploading = true;
	try {
		const body = new FormData();
		body.append("file", blob, "speech.wav");
		const res = await fetch(sttUrl(), {
			method: "POST",
			body
		});
		const data = await res.json().catch(() => ({}));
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
		if (next && wantMic) upload(next);
	}
}
function finishUtterance(keep) {
	speaking = false;
	silenceMs = 0;
	const parts = utterance;
	utterance = [];
	preroll = [];
	if (!keep || parts.length === 0) return;
	const audioSamples = downsample(concat(parts), sampleRate, 16e3);
	if (audioSamples.length < 5600) return;
	upload(encodeWav(audioSamples, 16e3));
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
	if (!speaking && calibrated < 10 && level < .06) {
		noise = noise * .75 + level * .25;
		calibrated += 1;
	}
	const startAt = Math.max(.012, Math.min(.04, noise * 2.8));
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
	if (level >= startAt * .65) silenceMs = 0;
	else silenceMs += 100;
	const elapsed = performance.now() - voicedAt;
	if (silenceMs >= 700 || elapsed >= MAX_MS) finishUtterance(elapsed >= 500);
}
var audioAnalyser = null;
function tearDownAudio() {
	window.clearInterval(timer);
	timer = 0;
	speaking = false;
	utterance = [];
	preroll = [];
	try {
		processor?.disconnect();
	} catch {}
	processor = null;
	audioAnalyser = null;
	stream?.getTracks().forEach((track) => track.stop());
	stream = null;
	audio?.close().catch(() => {});
	audio = null;
}
function disableMic() {
	generation += 1;
	wantMic = false;
	paused = false;
	told = false;
	queued = null;
	tearDownAudio();
}
async function enableMic() {
	disableMic();
	wantMic = true;
	told = false;
	const gen = generation;
	if (!navigator.mediaDevices?.getUserMedia) {
		wantMic = false;
		return "This browser can't open the microphone. Type instead.";
	}
	const Ctx = window.AudioContext || window.webkitAudioContext;
	if (!Ctx) {
		wantMic = false;
		return "This browser can't open the microphone. Type instead.";
	}
	audio = new Ctx();
	sampleRate = audio.sampleRate || 48e3;
	audio.resume();
	try {
		stream = await navigator.mediaDevices.getUserMedia({ audio: {
			echoCancellation: true,
			noiseSuppression: true,
			channelCount: 1
		} });
	} catch (error) {
		tearDownAudio();
		wantMic = false;
		const name = error instanceof DOMException ? error.name : "";
		if (name === "NotAllowedError" || name === "SecurityError") return "Microphone blocked. Allow the microphone when the browser asks, or type instead.";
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
	noise = .012;
	calibrated = 0;
	timer = window.setInterval(tick, 100);
	return null;
}
function pickVoice(role) {
	const voices = window.speechSynthesis.getVoices();
	const english = voices.filter((voice) => voice.lang.toLowerCase().startsWith("en"));
	const british = english.filter((voice) => /en[-_]gb/i.test(voice.lang));
	const natural = british.filter((voice) => /natural|neural|online|premium|enhanced|google/i.test(voice.name));
	const fits = (list) => list.some((v) => (role === "patient-f" || role === "nurse" ? /female|sonia|libby|serena|kate|martha/i : /\bmale|ryan|thomas|daniel|arthur|george/i).test(v.name));
	const pool = fits(natural) ? natural : fits(british) ? british : english.length ? english : voices;
	const female = role === "patient-f" || role === "nurse";
	return pool.find((voice) => (female ? /female|fiona|sonia|libby|serena|kate|martha/i : /\bmale|daniel|ryan|arthur|thomas|george/i).test(voice.name)) ?? pool[female ? 0 : Math.min(1, pool.length - 1)];
}
var PITCH = {
	"patient-f": 1.12,
	"patient-m": .86,
	nurse: 1.05,
	reg: .84,
	consultant: .78,
	crash: .9
};
function userTalking() {
	return speaking && !paused;
}
function untilQuiet() {
	return new Promise((resolve) => {
		const start = performance.now();
		const step = () => {
			if (!userTalking() || performance.now() - start > 2e4) resolve();
			else window.setTimeout(step, 180);
		};
		step();
	});
}
var fxKind = "";
var fxStop = null;
function bedsideNoise(kind) {
	if (typeof window === "undefined") return;
	if (kind === fxKind) return;
	fxStop?.();
	fxStop = null;
	fxKind = kind;
	if (kind === "off") return;
	const ctx = new AudioContext();
	const master = ctx.createGain();
	master.gain.value = kind === "alarm" ? .08 : .12;
	master.connect(ctx.destination);
	const timers = [];
	if (kind === "alarm") {
		const beep = () => {
			const osc = ctx.createOscillator();
			const gain = ctx.createGain();
			osc.frequency.value = 880;
			osc.type = "square";
			gain.gain.setValueAtTime(1e-4, ctx.currentTime);
			gain.gain.exponentialRampToValueAtTime(.4, ctx.currentTime + .02);
			gain.gain.exponentialRampToValueAtTime(1e-4, ctx.currentTime + .18);
			osc.connect(gain).connect(master);
			osc.start();
			osc.stop(ctx.currentTime + .2);
		};
		beep();
		timers.push(window.setInterval(beep, 700));
	} else if (kind === "seize") {
		const thump = () => {
			const now = ctx.currentTime;
			const osc = ctx.createOscillator();
			const gain = ctx.createGain();
			osc.frequency.setValueAtTime(90, now);
			osc.frequency.exponentialRampToValueAtTime(40, now + .12);
			osc.type = "sine";
			gain.gain.setValueAtTime(1e-4, now);
			gain.gain.exponentialRampToValueAtTime(.7, now + .02);
			gain.gain.exponentialRampToValueAtTime(1e-4, now + .14);
			osc.connect(gain).connect(master);
			osc.start(now);
			osc.stop(now + .16);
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
			osc.frequency.exponentialRampToValueAtTime(140, now + .55);
			over.frequency.setValueAtTime(560, now);
			over.frequency.exponentialRampToValueAtTime(220, now + .55);
			gain.gain.setValueAtTime(1e-4, now);
			gain.gain.exponentialRampToValueAtTime(.28, now + .06);
			gain.gain.exponentialRampToValueAtTime(1e-4, now + .62);
			osc.connect(gain);
			over.connect(gain);
			gain.connect(master);
			osc.start(now);
			over.start(now);
			osc.stop(now + .64);
			over.stop(now + .64);
		};
		cry();
		timers.push(window.setInterval(cry, 1100));
	}
	fxStop = () => {
		timers.forEach((id) => window.clearInterval(id));
		ctx.close();
	};
}
var earToken = 0;
function recentSpeech() {
	return lastSpoken;
}
function speakAs(text, role, append = false) {
	if (typeof window === "undefined" || !window.speechSynthesis) return;
	const clipped = text.length > 420 ? `${text.slice(0, 410).trim()}…` : text;
	lastSpoken = append ? `${lastSpoken} ${clipped}` : clipped;
	const token = ++earToken;
	paused = true;
	if (!append) window.speechSynthesis.cancel();
	const utteranceVoice = new SpeechSynthesisUtterance(clipped);
	utteranceVoice.lang = "en-GB";
	utteranceVoice.rate = .98;
	utteranceVoice.pitch = 1 + (PITCH[role] - 1) * .3;
	const voice = pickVoice(role);
	if (voice) utteranceVoice.voice = voice;
	const ms = Math.min(16e3, 900 + lastSpoken.length * 68);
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
var ringToken = 0;
function ringBurst(ctx, when) {
	for (const freq of [400, 450]) {
		const osc = ctx.createOscillator();
		const gain = ctx.createGain();
		osc.type = "sine";
		osc.frequency.value = freq;
		gain.gain.setValueAtTime(1e-4, when);
		gain.gain.exponentialRampToValueAtTime(.06, when + .02);
		gain.gain.setValueAtTime(.06, when + .36);
		gain.gain.exponentialRampToValueAtTime(1e-4, when + .4);
		osc.connect(gain);
		gain.connect(ctx.destination);
		osc.start(when);
		osc.stop(when + .42);
	}
}
function playRing() {
	const token = ++ringToken;
	paused = true;
	const ctx = new AudioContext();
	const start = ctx.currentTime + .05;
	ringBurst(ctx, start);
	ringBurst(ctx, start + .55);
	return new Promise((resolve) => {
		window.setTimeout(() => {
			ctx.close().catch(() => {});
			if (token === ringToken) paused = false;
			resolve();
		}, 650);
	});
}
function ringThenSpeak(text, role) {
	playRing().then(() => speakAs(text, role));
}
if (typeof window !== "undefined") window.speechSynthesis?.addEventListener("voiceschanged", () => {
	window.speechSynthesis.getVoices();
});
var KEY = "medsim.history.v1";
function loadHistory() {
	try {
		const raw = JSON.parse(localStorage.getItem(KEY) || "[]");
		return Array.isArray(raw) ? raw : [];
	} catch {
		return [];
	}
}
function saveAttempt(id, total, domains) {
	const next = [...loadHistory(), {
		id,
		total,
		at: Date.now(),
		domains: domains.map((d) => [d.label, d.max ? d.score / d.max : 0])
	}].slice(-300);
	try {
		localStorage.setItem(KEY, JSON.stringify(next));
	} catch {}
	return next;
}
function bestFor(history, id) {
	const scores = history.filter((a) => a.id === id).map((a) => a.total);
	return scores.length ? Math.max(...scores) : null;
}
/** Unseen cases first (random), then the one with the lowest best mark. */
function nextCase(history, ids) {
	const unseen = ids.filter((id) => bestFor(history, id) === null);
	if (unseen.length) return unseen[Math.floor(Math.random() * unseen.length)];
	const last = history[history.length - 1]?.id;
	return ids.filter((id) => id !== last).sort((a, b) => bestFor(history, a) - bestFor(history, b))[0] ?? ids[0];
}
/** Lowest-scoring domain over the last 20 attempts, once seen at least twice. */
function weakest(history) {
	const sums = /* @__PURE__ */ new Map();
	for (const a of history.slice(-20)) for (const [label, part] of a.domains) sums.set(label, [...sums.get(label) ?? [], part]);
	return [...sums].filter(([, parts]) => parts.length > 1).map(([label, parts]) => ({
		label,
		percent: Math.round(100 * parts.reduce((s, p) => s + p, 0) / parts.length)
	})).sort((a, b) => a.percent - b.percent)[0] ?? null;
}
var PROGRESS_KEY = "medsim.progress.v1";
var LINES = [
	{
		id: "reg",
		label: "Registrar"
	},
	{
		id: "consultant",
		label: "Consultant"
	},
	{
		id: "crash",
		label: "2222"
	}
];
var CIRCUITS = [
	{
		specialty: "medicine",
		title: "Acute take",
		detail: "Stroke, bleed, anaphylaxis",
		ids: [
			"stroke",
			"bleed",
			"anaphylaxis"
		]
	},
	{
		specialty: "medicine",
		title: "The rest of the map",
		detail: "Eye, kidney, adrenal crisis",
		ids: [
			"glaucoma",
			"pyelo",
			"addison"
		]
	},
	{
		specialty: "medicine",
		title: "Ward round",
		detail: "Delirium, cord, fall",
		ids: [
			"delirium",
			"cord",
			"fall"
		]
	},
	{
		specialty: "medicine",
		title: "Comms circuit",
		detail: "News, diabetes, capacity",
		ids: [
			"news",
			"diabetes",
			"capacity"
		]
	},
	{
		specialty: "surgery",
		title: "Surgical take",
		detail: "Perforation, appendix, cold leg",
		ids: [
			"perforation",
			"appendix",
			"ischaemia"
		]
	},
	{
		specialty: "surgery",
		title: "Don't wait for a scan",
		detail: "Torsion, then the leg that is dying",
		ids: ["torsion", "fasciitis"]
	},
	{
		specialty: "obs",
		title: "Women's take",
		detail: "Ectopic, labour ward, 34 weeks",
		ids: [
			"ectopic",
			"pph",
			"preeclampsia"
		]
	},
	{
		specialty: "paeds",
		title: "Children's take",
		detail: "Wheeze, croup, a baby feeding less",
		ids: [
			"wheeze",
			"croup",
			"bronchiolitis"
		]
	},
	{
		specialty: "psychiatry",
		title: "Liaison",
		detail: "Voices, no sleep, a plan to die",
		ids: [
			"psychosis",
			"mania",
			"risk"
		]
	}
];
function clock(seconds) {
	return `${Math.floor(seconds / 60)}:${(seconds % 60).toString().padStart(2, "0")}`;
}
function round0(n) {
	return Math.round(n).toString();
}
function World({ shot, monitor, onReady }) {
	const ref = (0, import_react.useRef)(null);
	const api = (0, import_react.useRef)(null);
	const shotRef = (0, import_react.useRef)(shot);
	const monRef = (0, import_react.useRef)(monitor);
	const readyRef = (0, import_react.useRef)(onReady);
	const [epoch, setEpoch] = (0, import_react.useState)(0);
	shotRef.current = shot;
	monRef.current = monitor;
	readyRef.current = onReady;
	(0, import_react.useEffect)(() => {
		if (!ref.current) return;
		let dead = false;
		import("./cinematic-Db0TaUqu.mjs").then((mod) => {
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
	(0, import_react.useEffect)(() => {
		api.current?.setShot(shot);
	}, [shot]);
	(0, import_react.useEffect)(() => {
		api.current?.setMonitor(monitor);
	}, [monitor]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
		ref,
		className: "pointer-events-none absolute inset-0 h-full w-full",
		"aria-label": "Three-dimensional hospital"
	});
}
function shotFor(phase, motion, area, briefing, waiting) {
	if (phase === "menu") return "corridor";
	if (phase === "pimp" || phase === "grade" || motion === "office") return "office";
	if (waiting || briefing || motion === "walk") return "approach";
	if (motion === "run") return "run";
	if (area === "ward") return "ward";
	if (area === "clinic") return "clinic";
	return "resus";
}
function MedsimApp() {
	const [phase, setPhase] = (0, import_react.useState)("menu");
	const [caseId, setCaseId] = (0, import_react.useState)(null);
	const [sim, dispatch] = (0, import_react.useReducer)(reduceSim, null, () => createSim(getCase("sepsis")));
	const [running, setRunning] = (0, import_react.useState)(false);
	const [draft, setDraft] = (0, import_react.useState)("");
	const [voiceNote, setVoiceNote] = (0, import_react.useState)(null);
	const [micOn, setMicOn] = (0, import_react.useState)(false);
	const [talkTo, setTalkTo] = (0, import_react.useState)("patient");
	const [phoneOpen, setPhoneOpen] = (0, import_react.useState)(false);
	const [labsOpen, setLabsOpen] = (0, import_react.useState)(false);
	const [labQuery, setLabQuery] = (0, import_react.useState)("");
	const [osce, setOsce] = (0, import_react.useState)(true);
	const [mode, setMode] = (0, import_react.useState)("medium");
	const [briefing, setBriefing] = (0, import_react.useState)(false);
	const [loadingCase, setLoadingCase] = (0, import_react.useState)(false);
	const [casePct, setCasePct] = (0, import_react.useState)(0);
	const [outside, setOutside] = (0, import_react.useState)(false);
	const [canProceed, setCanProceed] = (0, import_react.useState)(false);
	const [outsideLine, setOutsideLine] = (0, import_react.useState)("");
	const [mask, setMask] = (0, import_react.useState)(null);
	const [left, setLeft] = (0, import_react.useState)(480);
	const [motion, setMotion] = (0, import_react.useState)("walk");
	const [grade, setGrade] = (0, import_react.useState)(null);
	const [lastGrade, setLastGrade] = (0, import_react.useState)(null);
	const [history, setHistory] = (0, import_react.useState)([]);
	(0, import_react.useEffect)(() => setHistory(loadHistory()), []);
	const [queue, setQueue] = (0, import_react.useState)(null);
	const [step, setStep] = (0, import_react.useState)(0);
	const [marks, setMarks] = (0, import_react.useState)([]);
	const [filter, setFilter] = (0, import_react.useState)("");
	const [firm, setFirm] = (0, import_react.useState)(null);
	const [guideId, setGuideId] = (0, import_react.useState)(null);
	const [booted, setBooted] = (0, import_react.useState)(false);
	const [bootPct, setBootPct] = (0, import_react.useState)(14);
	const [bootLabel, setBootLabel] = (0, import_react.useState)("Opening the hospital");
	const [pimpStep, setPimpStep] = (0, import_react.useState)(0);
	const [pimpNotes, setPimpNotes] = (0, import_react.useState)([]);
	const logRef = (0, import_react.useRef)(null);
	const sayRef = (0, import_react.useRef)(() => {});
	const finishing = (0, import_react.useRef)(false);
	const walkTimer = (0, import_react.useRef)(0);
	const heardLog = (0, import_react.useRef)(0);
	const questions = (0, import_react.useRef)([]);
	const greeted = (0, import_react.useRef)(null);
	const loadTimer = (0, import_react.useRef)(0);
	const replySeq = (0, import_react.useRef)(0);
	const fromMic = (0, import_react.useRef)(false);
	const pimpOpen = (0, import_react.useRef)(false);
	const pimpToken = (0, import_react.useRef)(0);
	(0, import_react.useEffect)(() => {
		if (phase !== "play" || !running) {
			heardLog.current = sim.log.length;
			return;
		}
		const fresh = sim.log.slice(heardLog.current);
		heardLog.current = sim.log.length;
		const result = [...fresh].reverse().find((line) => line.who === "result");
		if (result) speakAs(result.text.slice(0, 180), "nurse");
	}, [
		sim.log,
		running,
		phase
	]);
	(0, import_react.useEffect)(() => {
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
		warmTalk();
		window.speechSynthesis?.getVoices();
		return () => {
			gone = true;
			window.clearTimeout(cap);
			disableMic();
		};
	}, []);
	(0, import_react.useEffect)(() => {
		if (phase === "menu") {
			disableMic();
			setMicOn(false);
		}
	}, [phase]);
	(0, import_react.useEffect)(() => {
		(async () => {
			try {
				const raw = localStorage.getItem(PROGRESS_KEY);
				if (!raw) return;
				const saved = JSON.parse(raw);
				if (saved.last) setLastGrade(saved.last);
			} catch {}
		})();
	}, []);
	(0, import_react.useEffect)(() => {
		if (!running) return;
		let acc = 0;
		let last = performance.now();
		let frame = 0;
		const tick = (now) => {
			acc += (now - last) / 1e3;
			last = now;
			if (acc >= .5) {
				dispatch({
					type: "tick",
					dt: Math.min(acc, 1)
				});
				acc = 0;
			}
			frame = requestAnimationFrame(tick);
		};
		frame = requestAnimationFrame(tick);
		return () => cancelAnimationFrame(frame);
	}, [running]);
	(0, import_react.useEffect)(() => {
		if (!osce || !running) return;
		const id = window.setInterval(() => setLeft((value) => Math.max(0, value - 1)), 1e3);
		return () => window.clearInterval(id);
	}, [osce, running]);
	(0, import_react.useEffect)(() => {
		logRef.current?.scrollTo({ top: logRef.current.scrollHeight });
	}, [
		sim.log,
		pimpNotes,
		pimpStep
	]);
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
	function boot(id, circuit = false) {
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
			dispatch({
				type: "boot",
				state: next
			});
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
				const pct = Math.min(100, Math.round((Date.now() - started) / 2600 * 100));
				setCasePct(pct);
				if (pct < 100) return;
				window.clearInterval(loadTimer.current);
				setLoadingCase(false);
				if (stationArea(next.scenario) === "clinic") {
					const line = outsideScript(next.scenario, nurseNameFor(next.scenario.id));
					setOutside(true);
					setOutsideLine(line);
					setTalkTo("nurse");
					window.setTimeout(() => speakAs(line, "nurse"), 350);
					window.setTimeout(() => setCanProceed(true), Math.min(8e3, 1400 + Math.min(line.length, 280) * 22));
					return;
				}
				if (osce) {
					setBriefing(true);
					setLeft(480);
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
		if (osce) setLeft(480);
		armWalk();
	}
	function voiceFor(who) {
		if (who === "patient") return /\b(mrs|miss|ms)\b/i.test(sim.scenario.patient) ? "patient-f" : "patient-m";
		return who;
	}
	function placeCall(id) {
		setTalkTo(id);
		if (id !== "reg" && id !== "consultant" && id !== "crash") return;
		if (greeted.current === id) return;
		greeted.current = id;
		const role = voiceFor(id);
		(async () => {
			await untilQuiet();
			if (greeted.current !== id) return;
			ringThenSpeak("Hello, how can I help?", role);
		})();
	}
	function say(text) {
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
		dispatch({
			type: "say",
			text: clean,
			to: talkTo,
			hold: seq
		});
		setDraft("");
		if (plan.role === "crash" || /2222|crash trolley|peri-arrest/.test(clean.toLowerCase())) armRun();
		const phone = plan.role === "reg" || plan.role === "consultant" || plan.role === "crash";
		const openLine = phone && greeted.current !== plan.role;
		if (openLine) greeted.current = plan.role;
		(async () => {
			let line = plan.speech;
			if (phone && openLine) {
				await playRing();
				if (seq !== replySeq.current) return;
				if (!/^hello\b/i.test(line)) line = `Hello, how can I help? ${line}`;
			}
			if (seq !== replySeq.current && plan.who !== "patient") return;
			if (plan.who === "patient") {
				let spoken = false;
				if (await tailorLine(briefFrom(sim, clean, plan), (sentence, soFar) => {
					dispatch({
						type: "rewrite",
						who: "patient",
						id: seq,
						text: soFar
					});
					if (seq !== replySeq.current) return;
					speakAs(sentence, plan.role, spoken);
					spoken = true;
				})) return;
				line = plan.speech;
				dispatch({
					type: "rewrite",
					who: "patient",
					id: seq,
					text: line
				});
			}
			if (seq !== replySeq.current) return;
			speakAs(line, plan.role);
		})();
	}
	sayRef.current = say;
	function startCircuit(ids) {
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
			const previous = JSON.parse(localStorage.getItem(PROGRESS_KEY) || "{}");
			const best = Math.max(previous.best ?? 0, result.total);
			localStorage.setItem(PROGRESS_KEY, JSON.stringify({
				last: label,
				best,
				n: (previous.n ?? 0) + 1
			}));
		} catch {}
		pimpOpen.current = false;
		window.setTimeout(() => openQuestion(0, "Sit down."), 400);
	}
	function heardHimself(text) {
		const said = text.toLowerCase().replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();
		const spoken = recentSpeech().toLowerCase().replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();
		if (!said || !spoken) return false;
		if (spoken.includes(said) || said.includes(spoken.slice(0, 48))) return true;
		const words = said.split(" ").filter((word) => word.length > 3);
		if (words.length < 3) return false;
		return words.filter((word) => spoken.includes(word)).length / words.length > .6;
	}
	function openQuestion(index, preface = "") {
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
	function answerPimp(text, mic = false) {
		const current = questions.current[pimpStep];
		if (!current) return;
		if (mic && (!pimpOpen.current || heardHimself(text))) return;
		pimpOpen.current = false;
		const reply = current.accept.test(text) ? current.right : current.wrong;
		setDraft("");
		setPimpNotes((prev) => [
			...prev,
			`You: ${text}`,
			reply
		]);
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
		}, 1e3 + reply.length * 68);
	}
	function toggleMic() {
		if (micOn) {
			disableMic();
			setMicOn(false);
			setVoiceNote(null);
			return;
		}
		setVoiceNote("Allow the microphone.");
		enableMic().then((problem) => {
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
	(0, import_react.useEffect)(() => {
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
	}, [
		phase,
		sim.dead,
		sim.seizing,
		sim.scenario.id,
		running,
		loadingCase,
		briefing,
		outside
	]);
	(0, import_react.useEffect)(() => {
		if (left === 0 && osce && running && phase === "play" && !briefing && !sim.dead) finish();
	}, [
		left,
		osce,
		running,
		phase,
		briefing,
		sim.dead
	]);
	(0, import_react.useEffect)(() => {
		if (sim.dead && running) setRunning(false);
	}, [sim.dead, running]);
	const scenario = caseId && phase !== "menu" ? sim.scenario : null;
	const news = scenario ? news2(sim.vitals, sim.oxygen) : 0;
	const frameShot = shotFor(phase, motion, scenario ? stationArea(scenario) : null, briefing, loadingCase || outside);
	const monitor = scenario && sim.obs && scenario.kind === "emergency" && phase === "play" && !briefing ? {
		hr: sim.vitals.hr,
		spo2: sim.vitals.spo2,
		sbp: sim.vitals.sbp,
		dbp: sim.vitals.dbp,
		rr: sim.vitals.rr,
		temp: sim.vitals.temp,
		news,
		oxygen: sim.oxygen
	} : null;
	const needle = filter.trim().toLowerCase();
	const labNeedle = labQuery.trim().toLowerCase();
	const asking = questions.current[pimpStep];
	const firmMeta = FIRMS.find((item) => item.id === firm);
	const firmCases = CASES.filter((item) => listedIn(item.id, mode) && (!firm || specialtyOf(item) === firm));
	const menu = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute inset-y-0 left-0 w-[min(42rem,72%)] bg-gradient-to-r from-ink/80 via-ink/35 to-transparent" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative z-20 flex h-full flex-col md:flex-row",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "flex flex-1 flex-col justify-between px-6 py-8 md:px-12 md:py-14",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "max-w-xl",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm font-medium tracking-[0.2em] text-teal uppercase",
						children: "District general · on call"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-3 font-display text-6xl font-semibold tracking-tight md:text-7xl",
						children: "MEDSIM"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 max-w-md text-lg text-foam/85",
						children: firmMeta ? `${firmMeta.title}. ${firmMeta.detail} The camera walks. You talk. Nothing is listed for you.` : `${CASES.length} stations on the UKMLA map. You are the FY1. The camera walks. You talk. Nothing is listed for you.`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-4 flex flex-wrap gap-2",
						children: MODES.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: `min-h-11 rounded-full px-4 text-sm font-medium ${mode === item.id ? item.id === "intense" ? "bg-alert text-foam" : "bg-teal text-foam" : "bg-foam/15 text-foam"}`,
							onClick: () => {
								setMode(item.id);
								setFirm(null);
							},
							children: item.title
						}, item.id))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 max-w-md text-sm text-foam/70",
						children: MODES.find((item) => item.id === mode)?.detail
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-6 flex flex-wrap gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: `min-h-11 rounded-full px-4 text-sm font-medium ${osce ? "bg-teal text-foam" : "bg-foam/15 text-foam"}`,
							onClick: () => setOsce(true),
							children: "8-minute stations"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: `min-h-11 rounded-full px-4 text-sm font-medium ${osce ? "bg-foam/15 text-foam" : "bg-teal text-foam"}`,
							onClick: () => setOsce(false),
							children: "Untimed"
						})]
					}),
					lastGrade && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-4 text-sm text-foam/70",
						children: ["Last mark: ", lastGrade]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 text-sm text-foam/80",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "font-display text-2xl text-foam",
								children: ["Level ", Math.floor(history.reduce((n, a) => n + a.total, 0) / 500) + 1]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "my-2 h-2 w-56 overflow-hidden rounded-full bg-white/15",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-full bg-teal",
									style: { width: `${history.reduce((n, a) => n + a.total, 0) % 500 / 5}%` }
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
								new Set(history.map((a) => a.id)).size,
								" of ",
								CASES.length,
								" patients seen"
							] }),
							weakest(history) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
								"Weakest area: ",
								weakest(history).label,
								" (",
								weakest(history).percent,
								"%)"
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "mt-2 min-h-11 rounded-full bg-teal px-5 font-medium text-foam",
								onClick: () => boot(nextCase(history, CASES.filter((item) => listedIn(item.id, mode)).map((c) => c.id))),
								children: "See next patient"
							})
						]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-md text-sm text-foam/70",
				children: "After each patient the consultant takes you to the office and questions you."
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "flex max-h-[62%] flex-col gap-3 overflow-y-auto bg-foam/95 px-5 py-6 text-ink md:max-h-full md:w-[28rem]",
			children: [!firm && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-medium tracking-[0.18em] text-teal uppercase",
					children: "Choose a firm"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-3xl",
					children: "Who are you covering?"
				}),
				FIRMS.map((item) => {
					const count = CASES.filter((scenario) => specialtyOf(scenario) === item.id && listedIn(scenario.id, mode)).length;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						className: "rounded-2xl border border-line px-4 py-4 text-left",
						onClick: () => {
							setFirm(item.id);
							setFilter("");
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block text-xs tracking-[0.14em] text-teal uppercase",
								children: item.where
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mt-1 block font-display text-2xl",
								children: item.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mt-1 block text-sm text-mist",
								children: item.detail
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mt-2 block text-sm text-ink",
								children: count === 1 ? "1 patient" : `${count} patients`
							})
						]
					}, item.id);
				})
			] }), firm && firmMeta && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "self-start text-sm font-medium text-teal",
					onClick: () => setFirm(null),
					children: "All firms"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-3xl",
					children: firmMeta.title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-mist",
					children: firmMeta.where
				}),
				CIRCUITS.filter((circuit) => circuit.specialty === firm && circuit.ids.every((id) => listedIn(id, mode))).map((circuit) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					className: "flex min-h-11 items-center justify-between rounded-2xl border border-line px-4 py-3 text-left",
					onClick: () => startCircuit(circuit.ids),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block font-medium",
						children: circuit.title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block text-sm text-mist",
						children: circuit.detail
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-sm text-teal",
						children: circuit.ids.length
					})]
				}, circuit.title)),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					value: filter,
					onChange: (event) => setFilter(event.target.value),
					placeholder: "Find a patient",
					className: "min-h-11 rounded-2xl border border-line bg-paper px-3"
				}),
				firmCases.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-mist",
					children: "No patients on this firm at this level. Intense cases are in medicine and surgery."
				}),
				[
					"acute",
					"ward",
					"clinic"
				].map((place) => {
					const items = firmCases.filter((item) => stationArea(item) === place).filter((item) => {
						if (!needle) return true;
						return `${item.complaint} ${item.bay}`.toLowerCase().includes(needle);
					});
					if (!items.length) return null;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-xs font-medium tracking-[0.18em] text-teal uppercase",
							children: place === "acute" ? "On take" : place === "ward" ? "Ward" : "Clinic"
						}), items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: "flex min-h-11 items-center justify-between gap-3 rounded-2xl border border-line px-4 py-3 text-left",
							onClick: () => boot(item.id),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block font-medium",
								children: item.complaint
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "block text-sm text-mist",
								children: [item.bay, bestFor(history, item.id) !== null && ` · best ${bestFor(history, item.id)}`]
							})] }), item.kind === "conversation" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, {
								className: "size-4 shrink-0 text-teal",
								"aria-hidden": "true"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, {
								className: "size-4 shrink-0 text-teal",
								"aria-hidden": "true"
							})]
						}, item.id))]
					}, place);
				})
			] })]
		})]
	})] });
	const whoLabel = talkTo === "patient" ? "patient" : talkTo === "nurse" ? "nurse" : talkTo === "reg" ? "registrar" : talkTo === "consultant" ? "consultant" : "crash team";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "relative h-dvh overflow-hidden bg-[#c5d0d6] text-foam",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(World, {
				shot: frameShot,
				monitor: phase === "menu" ? null : monitor,
				onReady: () => {
					setBootPct(100);
					setBootLabel("You're on call");
					window.setTimeout(() => setBooted(true), 280);
				}
			}),
			sim.dead && phase === "play" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "absolute inset-0 z-40 flex items-center justify-center bg-black/80 px-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-[min(28rem,100%)] rounded-3xl bg-foam p-6 text-ink",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs tracking-[0.18em] text-alert uppercase",
							children: "Time of death"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-2 font-display text-4xl",
							children: "No signs of life"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm leading-6",
							children: "The patient deteriorated and died. In intense mode that is a failed resuscitation, not a cutscene."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "mt-4 min-h-11 rounded-full bg-ink px-5 text-foam",
							onClick: finish,
							children: "Debrief"
						})
					]
				})
			}),
			sim.seizing && phase === "play" && running && !sim.dead && !loadingCase && !briefing && !outside && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "pointer-events-none absolute top-[18%] left-1/2 z-20 w-[min(24rem,88vw)] -translate-x-1/2",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "convulsion rounded-3xl bg-black/60 p-3 text-foam shadow-lg",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
						viewBox: "0 0 360 170",
						className: "w-full",
						"aria-hidden": "true",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
								x: "28",
								y: "112",
								width: "304",
								height: "16",
								rx: "6",
								fill: "#1c3a40"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
								cx: "78",
								cy: "142",
								r: "9",
								fill: "#0c2428"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
								cx: "286",
								cy: "142",
								r: "9",
								fill: "#0c2428"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("g", {
								className: "limb-r",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
									d: "M214 108 L268 92 L318 112",
									fill: "none",
									stroke: "#f2c7a5",
									strokeWidth: "12",
									strokeLinecap: "round"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
								d: "M128 108 C168 78 214 86 228 112 L196 122 L122 120 Z",
								fill: "#e7f2ef"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("g", {
								className: "limb-l",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
									d: "M150 100 L96 68 L62 92",
									fill: "none",
									stroke: "#f2c7a5",
									strokeWidth: "12",
									strokeLinecap: "round"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
									cx: "112",
									cy: "86",
									r: "24",
									fill: "#f2c7a5"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
									d: "M98 78 h12 M118 74 h12",
									stroke: "#16343a",
									strokeWidth: "2.4",
									strokeLinecap: "round"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
									d: "M100 98 q12 8 22 -2",
									fill: "none",
									stroke: "#9f2d2d",
									strokeWidth: "2.2"
								})
							] })
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-center text-sm text-amber-200",
						children: "Tonic-clonic seizure. Nothing goes in the mouth."
					})]
				})
			}),
			phase === "play" && running && !sim.dead && !sim.seizing && !loadingCase && !briefing && !outside && crisisOf(sim.scenario.id) === "scream" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "pointer-events-none absolute top-24 left-1/2 z-20 -translate-x-1/2 rounded-full bg-alert/90 px-4 py-2 text-sm text-foam",
				children: "Screaming. Control the bleeding before the history."
			}),
			!booted && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "absolute inset-0 z-50 flex flex-col items-center justify-center bg-ink text-foam",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs tracking-[0.28em] text-teal uppercase",
						children: "District general"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-3 font-display text-6xl font-semibold tracking-tight md:text-7xl",
						children: "MEDSIM"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-8 text-sm text-foam/80",
						children: bootLabel
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-3 h-1 w-56 overflow-hidden rounded-full bg-white/15",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-full bg-teal transition-[width] duration-300",
							style: { width: `${bootPct}%` }
						})
					})
				]
			}),
			phase === "menu" && menu,
			phase !== "menu" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute inset-x-0 top-0 z-10 h-24 bg-gradient-to-b from-ink/55 to-transparent" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute inset-x-0 bottom-0 z-10 h-64 bg-gradient-to-t from-ink/80 via-ink/25 to-transparent" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
					className: "relative z-20 flex items-center gap-2 px-3 pt-3 md:px-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "min-h-11 rounded-full bg-foam/95 px-4 text-sm font-medium text-ink",
							onClick: () => {
								setPhase("menu");
								setRunning(false);
								setBriefing(false);
								setMicOn(false);
							},
							children: "Board"
						}),
						osce && (running || briefing) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: `rounded-full bg-foam/95 px-3 py-2 text-sm font-medium ${left < 60 ? "text-alert" : "text-ink"}`,
							children: clock(left)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: `rounded-full px-3 py-2 text-xs font-medium tracking-wide uppercase ${mode === "intense" ? "bg-alert text-foam" : "bg-foam/95 text-ink"}`,
							children: mode
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "ml-auto flex items-center gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: `min-h-11 rounded-full px-4 text-sm font-medium ${guideId ? "bg-teal text-foam" : "bg-foam/95 text-ink"}`,
									onClick: () => {
										setGuideId((id) => id ? null : "index");
										setLabsOpen(false);
									},
									children: "Guide"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: `min-h-11 rounded-full px-4 text-sm font-medium ${labsOpen ? "bg-teal text-foam" : "bg-foam/95 text-ink"}`,
									onClick: () => {
										setLabsOpen((open) => !open);
										setPhoneOpen(false);
										setGuideId(null);
									},
									children: "Labs"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									"aria-pressed": micOn,
									className: `inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-medium ${micOn ? "bg-teal text-foam" : "bg-foam/95 text-ink"}`,
									onClick: toggleMic,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, {
										className: "size-4",
										"aria-hidden": "true"
									}), micOn ? "Mic on" : "Mic"]
								})
							]
						})
					]
				}),
				voiceNote && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "relative z-20 mx-3 mt-2 max-w-md rounded-full bg-foam/95 px-4 py-2 text-sm text-ink",
					children: voiceNote
				}),
				micOn && !voiceNote && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "relative z-20 mx-3 mt-2 text-sm text-foam/90",
					children: "Listening. Pause when you finish a line."
				}),
				guideId && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "absolute top-16 right-3 z-30 flex max-h-[min(34rem,72vh)] w-[min(26rem,calc(100%-1.5rem))] flex-col overflow-hidden rounded-3xl border border-white/40 bg-foam/95 text-ink shadow-lg",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between border-b border-line px-4 py-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs tracking-[0.16em] text-teal uppercase",
							children: "Trust guidelines"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "text-sm text-mist",
							onClick: () => setGuideId(null),
							children: "Close"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "overflow-y-auto px-4 py-3",
						children: guideId === "index" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-col gap-2",
							children: GUIDES.map((guide) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "rounded-2xl border border-line px-3 py-3 text-left",
								onClick: () => setGuideId(guide.id),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block font-medium",
									children: guide.title.replace("Trust guideline · ", "")
								})
							}, guide.id))
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "text-sm text-teal",
								onClick: () => setGuideId("index"),
								children: "All guidelines"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mt-2 font-display text-2xl",
								children: GUIDES.find((guide) => guide.id === guideId)?.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
								className: "mt-3 list-decimal space-y-2 pl-4 text-sm leading-6",
								children: GUIDES.find((guide) => guide.id === guideId)?.steps.map((step) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: step }, step))
							})
						] })
					})]
				}),
				labsOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "absolute top-16 right-3 z-30 flex max-h-[min(32rem,70vh)] w-[min(24rem,calc(100%-1.5rem))] flex-col overflow-hidden rounded-3xl border border-white/40 bg-foam/95 text-ink shadow-lg",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "border-b border-line px-4 py-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs tracking-[0.16em] text-teal uppercase",
							children: "NBME reference ranges"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: labQuery,
							onChange: (event) => setLabQuery(event.target.value),
							placeholder: "Search sodium, Hb, gases…",
							className: "mt-2 min-h-11 w-full rounded-xl border border-line bg-paper px-3"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "overflow-y-auto px-4 py-3",
						children: NBME_LABS.map((group) => {
							const rows = group.rows.filter((row) => `${row.name} ${row.range} ${row.si}`.toLowerCase().includes(labNeedle));
							if (!rows.length) return null;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mb-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-xs font-medium tracking-[0.14em] text-mist uppercase",
									children: group.title
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "mt-1",
									children: rows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "flex items-baseline justify-between gap-3 border-b border-line/70 py-1.5 text-sm",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: row.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-right text-mist",
											children: [row.range, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "block text-xs",
												children: row.si
											})]
										})]
									}, row.name))
								})]
							}, group.title);
						})
					})]
				}),
				scenario && phase === "play" && !briefing && !loadingCase && !outside && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "absolute top-16 left-3 z-10 flex max-h-[calc(100dvh-11rem)] w-[17rem] flex-col gap-2 overflow-y-auto",
					children: [scenario.kind === "emergency" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "overflow-hidden rounded-md border border-black/60 bg-black/80 font-mono text-[11px] text-white shadow-lg",
						children: [sim.obs ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between border-b border-white/10 px-2 py-1 text-[10px] tracking-widest text-white/60",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "BEDSIDE" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: news >= 7 ? "text-red-400" : "text-emerald-300",
									children: [
										"NEWS ",
										news,
										" · GCS ",
										Math.round(sim.vitals.gcs)
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
								viewBox: "0 0 160 28",
								className: "h-7 w-full",
								"aria-hidden": "true",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("polyline", {
									className: "ecg-trace",
									fill: "none",
									stroke: sim.vitals.hr > 110 || sim.vitals.hr < 50 ? "#f87171" : "#4ade80",
									strokeWidth: "1.4",
									points: "0,16 18,16 24,16 28,6 32,24 36,14 42,16 70,16 76,16 80,8 84,22 88,15 96,16 130,16 136,16 140,7 144,23 148,15 160,16"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 gap-x-3 px-2 pb-2 leading-tight",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: sim.vitals.hr > 110 ? "text-red-400" : "text-emerald-300",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "block text-[9px] text-white/50",
											children: "HR"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-lg",
											children: round0(sim.vitals.hr)
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: sim.vitals.spo2 < 94 ? "text-red-400" : "text-sky-300",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "block text-[9px] text-white/50",
											children: ["SpO2", sim.oxygen ? " O2" : ""]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-lg",
											children: round0(sim.vitals.spo2)
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: sim.vitals.sbp < 100 ? "text-amber-300" : "text-white",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "block text-[9px] text-white/50",
												children: "NIBP"
											}),
											round0(sim.vitals.sbp),
											"/",
											round0(sim.vitals.dbp)
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: sim.vitals.rr >= 24 ? "text-amber-300" : "text-white",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "block text-[9px] text-white/50",
												children: "RR · TEMP"
											}),
											round0(sim.vitals.rr),
											" · ",
											sim.vitals.temp.toFixed(1),
											"°"
										]
									})
								]
							})
						] }) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "border-t border-red-900/80 bg-red-950/80 px-2 py-1 text-[10px] text-red-200",
							children: ["ALLERGY ", scenario.allergy]
						})]
					}), (sim.ix.length > 0 || sim.pending.some((item) => item.kind === "ix")) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-md border border-black/60 bg-black/85 p-2 font-mono text-[11px] text-white shadow-lg",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "px-1 pb-1 text-[10px] tracking-widest text-white/60",
							children: "RESULTS"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
							className: "space-y-2",
							children: [sim.pending.filter((item) => item.kind === "ix").map((item) => {
								const label = scenario.investigations.find((entry) => entry.id === item.id)?.label ?? item.id;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "border-t border-white/10 pt-1 text-white/70",
									children: [
										"Awaiting ",
										label,
										" · ",
										Math.max(1, Math.ceil(item.left)),
										"s"
									]
								}, `wait-${item.id}`);
							}), sim.ix.map((id) => {
								const test = scenario.investigations.find((entry) => entry.id === id);
								if (!test) return null;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "border-t border-white/10 pt-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block text-emerald-300",
										children: test.label
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block leading-snug text-white/90",
										children: test.result
									})]
								}, id);
							})]
						})]
					})]
				}),
				loadingCase && scenario && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "case-load absolute inset-0 z-30 flex items-center justify-center bg-ink/80 px-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "w-[min(28rem,100%)] rounded-3xl bg-foam p-6 text-ink",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs tracking-[0.18em] text-teal uppercase",
								children: "Preparing the station"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mt-2 font-display text-3xl",
								children: scenario.complaint
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm text-mist",
								children: "Notes, allergy band, and the nurse's history. You cannot go in yet."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-4 h-2 overflow-hidden rounded-full bg-line",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-full bg-teal",
									style: { width: `${casePct}%` }
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm",
								children: casePct < 40 ? "Reading the notes" : casePct < 75 ? "Checking the allergy band" : "The nurse is ready"
							})
						]
					})
				}),
				outside && !loadingCase && scenario && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "absolute top-1/2 left-1/2 z-20 w-[min(32rem,calc(100%-2rem))] -translate-x-1/2 -translate-y-1/2 rounded-3xl bg-foam/95 p-5 text-ink",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs tracking-[0.16em] text-teal uppercase",
							children: "Outside the clinic room"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-1 font-display text-3xl",
							children: scenario.complaint
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 max-h-48 overflow-y-auto text-sm leading-6",
							children: outsideLine
						}),
						canProceed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "mt-4 min-h-11 rounded-full bg-teal px-5 text-foam",
							onClick: proceedIn,
							children: "Proceed"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "thinking mt-4 text-sm text-mist",
							children: "The nurse is still talking."
						})
					]
				}),
				sim.oxygen && phase === "play" && !briefing && !loadingCase && !outside && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "pointer-events-none absolute top-[18%] left-1/2 z-10 w-56 -translate-x-1/2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
						viewBox: "0 0 220 180",
						className: "w-full drop-shadow-lg",
						"aria-hidden": "true",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
								d: "M40 70c20-40 120-40 140 0 8 18 6 40-8 54-18 18-40 24-62 24s-44-6-62-24c-14-14-16-36-8-54z",
								fill: "none",
								stroke: "#d7fff6",
								strokeWidth: "8"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
								d: "M78 118c8 16 56 16 64 0",
								fill: "none",
								stroke: "#9ee7d8",
								strokeWidth: "6"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
								cx: "86",
								cy: "96",
								r: "10",
								fill: "#08342f",
								stroke: "#d7fff6",
								strokeWidth: "4"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
								cx: "134",
								cy: "96",
								r: "10",
								fill: "#08342f",
								stroke: "#d7fff6",
								strokeWidth: "4"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
								d: "M110 150c0 18 8 28 8 28",
								fill: "none",
								stroke: "#7dcfbf",
								strokeWidth: "6"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
								d: "M30 78c-16 8-22 28-18 48",
								fill: "none",
								stroke: "#7dcfbf",
								strokeWidth: "5"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
								d: "M190 78c16 8 22 28 18 48",
								fill: "none",
								stroke: "#7dcfbf",
								strokeWidth: "5"
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "rounded-full bg-black/70 px-3 py-1 text-center text-xs text-emerald-200",
						children: [mask ?? "Oxygen mask", " on"]
					})]
				}),
				briefing && !outside && !loadingCase && scenario && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "absolute top-1/2 left-1/2 z-20 w-[min(28rem,calc(100%-2rem))] -translate-x-1/2 -translate-y-1/2 rounded-3xl bg-foam/95 p-5 text-ink",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs tracking-[0.16em] text-teal uppercase",
							children: "Outside the door"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-1 font-display text-3xl",
							children: scenario.complaint
						}),
						queue && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 text-sm text-mist",
							children: [
								"Station ",
								step + 1,
								" of ",
								queue.length
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm leading-6",
							children: doorNote(scenario)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "mt-4 min-h-11 rounded-full bg-teal px-5 text-foam",
							onClick: enterStation,
							children: "Walk in"
						})
					]
				}),
				phase === "play" && !briefing && !loadingCase && !outside && scenario && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "absolute inset-x-0 bottom-0 z-20 mx-auto flex w-full max-w-xl flex-col gap-2 px-3 pb-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							ref: logRef,
							className: "max-h-36 space-y-1 overflow-y-auto rounded-2xl bg-ink/55 px-3 py-2 text-sm backdrop-blur-sm",
							children: sim.log.slice(-8).map((line, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: line.who === "you" ? "text-foam" : "text-foam/80",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-medium",
									children: [line.who === "you" ? "You" : line.who === "nurse" ? nurseNameFor(scenario.id) : line.who === "patient" ? scenario.patient : line.who === "reg" ? "Registrar" : line.who === "consultant" ? "Consultant" : line.who === "crash" ? "Crash team" : "Note", ". "]
								}), line.text.replace(/^(Nurse|Patient|You):\s*/i, "")]
							}, `${line.who}-${index}`))
						}),
						phoneOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex gap-2",
							children: LINES.map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: `min-h-11 flex-1 rounded-full text-sm ${talkTo === line.id ? "bg-teal text-foam" : "bg-foam/95 text-ink"}`,
								onClick: () => placeCall(line.id),
								children: line.label
							}, line.id))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							className: "flex flex-col gap-2 rounded-3xl bg-foam/95 p-2 text-ink",
							onSubmit: (event) => {
								event.preventDefault();
								say(draft);
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex gap-1 px-1",
								children: [["patient", "nurse"].map((who) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: `min-h-10 rounded-full px-3 text-sm capitalize ${talkTo === who ? "bg-ink text-foam" : "text-mist"}`,
									onClick: () => {
										setTalkTo(who);
										setPhoneOpen(false);
										greeted.current = null;
									},
									children: who
								}, who)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									className: `ml-auto inline-flex min-h-10 items-center gap-1 rounded-full px-3 text-sm ${phoneOpen || talkTo !== "patient" && talkTo !== "nurse" ? "bg-ink text-foam" : "text-mist"}`,
									onClick: () => setPhoneOpen((open) => !open),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, {
										className: "size-3.5",
										"aria-hidden": "true"
									}), "Phone"]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									value: draft,
									onChange: (event) => setDraft(event.target.value),
									placeholder: `Say it to the ${whoLabel}`,
									className: "min-h-11 min-w-0 flex-1 rounded-full border border-line bg-paper px-4"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "submit",
									className: "min-h-11 rounded-full bg-teal px-4 text-foam",
									children: "Say"
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "self-center text-sm text-foam/80 underline-offset-2 hover:underline",
							onClick: finish,
							children: "Hand over to the consultant"
						})
					]
				}),
				phase === "pimp" && scenario && asking && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "absolute inset-x-0 bottom-0 z-20 mx-auto w-full max-w-xl px-3 pb-3",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-3xl bg-foam/95 p-4 text-ink",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs tracking-[0.16em] text-teal uppercase",
								children: [
									"Consultant · ",
									pimpStep + 1,
									" of ",
									questions.current.length
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 font-display text-2xl leading-snug",
								children: asking.ask
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-sm text-mist",
								children: "He waits. Answer this one before he asks the next."
							}),
							pimpNotes.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm text-mist",
								children: pimpNotes[pimpNotes.length - 1]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
								className: "mt-3 flex gap-2",
								onSubmit: (event) => {
									event.preventDefault();
									say(draft);
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									value: draft,
									onChange: (event) => setDraft(event.target.value),
									placeholder: "Answer in your own words",
									className: "min-h-11 min-w-0 flex-1 rounded-full border border-line bg-paper px-4"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "submit",
									className: "min-h-11 rounded-full bg-ink px-4 text-foam",
									children: "Answer"
								})]
							})
						]
					})
				}),
				phase === "grade" && grade && scenario && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "absolute inset-x-0 bottom-0 z-20 mx-auto max-h-[78vh] w-full max-w-xl overflow-y-auto px-3 pb-3",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "debrief rounded-3xl bg-foam/95 p-5 text-ink",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "stars",
								"aria-label": "star rating",
								children: "★".repeat(grade.critical.length ? 0 : grade.total >= 80 ? 3 : grade.total >= 65 ? 2 : grade.total >= 50 ? 1 : 0).padEnd(3, "☆")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs tracking-[0.16em] text-teal uppercase",
								children: ["After the brief", queue ? ` · ${step + 1}/${queue.length}` : ""]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								className: "font-display text-4xl",
								children: [
									grade.letter,
									" · ",
									grade.total
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-1 text-sm text-mist",
								children: [scenario.title, ukmlaFor(scenario.id) ? ` · ${ukmlaFor(scenario.id)}` : ""]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-3 space-y-2",
								children: grade.domains.map((domain) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex justify-between",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: domain.label }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
											domain.score,
											"/",
											domain.max
										] })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-1 h-1 overflow-hidden rounded-full bg-line",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "h-full bg-teal",
											style: { width: `${domain.max ? domain.score / domain.max * 100 : 0}%` }
										})
									})]
								}, domain.label))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-4 grid gap-3 text-sm md:grid-cols-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-medium",
									children: "What worked"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "mt-1 list-disc pl-4",
									children: grade.didWell.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: item }, item))
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-medium",
									children: "Missed"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "mt-1 list-disc pl-4",
									children: grade.missed.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: item }, item))
								})] })]
							}),
							grade.critical.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-3 list-disc pl-4 text-sm text-alert",
								children: grade.critical.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: item }, item))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-sm",
								children: grade.model
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-1 text-sm text-mist",
								children: ["Revise: ", grade.revise.join(" · ")]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-4 flex flex-col gap-2 sm:flex-row",
								children: [queue && step < queue.length - 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "min-h-11 flex-1 rounded-full bg-teal px-4 text-foam",
									onClick: () => {
										const next = step + 1;
										setStep(next);
										boot(queue[next], true);
									},
									children: "Next patient"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "min-h-11 flex-1 rounded-full border border-line px-4",
									onClick: () => boot(scenario.id, Boolean(queue)),
									children: "Run it again"
								})]
							})
						]
					})
				})
			] })
		]
	});
}
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MedsimApp, {});
}
export { Home as component };
