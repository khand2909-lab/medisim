import assert from "node:assert/strict";
import { CASES, getCase, type CaseId } from "@/game/scenarios";
import { planReply, createSim, gradeSim, reduceSim } from "@/game/logic";
import { doorNote } from "@/game/scenarios";
import { listedIn } from "@/game/difficulty";

function say(state: ReturnType<typeof createSim>, text: string, to: "nurse" | "patient" = "nurse") {
  return reduceSim(state, { type: "say", text, to });
}

export function runSimCheck() {
  const ids = CASES.map((item) => item.id);
  assert.equal(new Set(ids).size, ids.length, "duplicate case id");
  assert.ok(CASES.length >= 40, `expected a broad bank, got ${CASES.length}`);

  for (const scenario of CASES) {
    const sim = createSim(scenario);
    assert.equal(sim.scenario.id, scenario.id);
    if (scenario.kind !== "emergency") continue;
    assert.ok(scenario.differentials.some((item) => item.correct), `${scenario.id} needs a correct diagnosis`);
    for (const system of ["airway", "breathing", "circulation", "disability", "exposure"] as const) {
      assert.ok(scenario.exam[system]?.length, `${scenario.id} missing ${system}`);
    }
    assert.ok(scenario.treatments.some((item) => item.core), `${scenario.id} has no core treatment`);
    const ecg = say(sim, "can you do an ecg");
    assert.ok(ecg.orderedIx.includes("ecg"), `${scenario.id} did not take an ECG`);
    const echo = say(createSim(scenario), "lets do a bedside echo. any abnormalities?");
    assert.ok(echo.orderedIx.includes("echo"), `${scenario.id} did not do an echo`);
    assert.match(echo.log.map((line) => line.text).join(" "), /echo|effusion|ventricle|ST|sinus/i);
    const film = say(createSim(scenario), "chest x-ray");
    assert.ok(film.orderedIx.includes("cxr"), `${scenario.id} chest x-ray`);
    const head = say(createSim(scenario), "ct head");
    const defined = scenario.investigations.find((item) => item.id === "cthead");
    if (defined?.harmful) {
      assert.ok(!head.orderedIx.includes("cthead"), `${scenario.id} should not CT the head without a reason`);
      const justified = say(createSim(scenario), "ct head because I am worried about a bleed");
      assert.ok(justified.orderedIx.includes("cthead"), `${scenario.id} CT with a reason`);
    } else {
      assert.ok(head.orderedIx.includes("cthead"), `${scenario.id} ct head`);
    }
  }

  let sepsis = createSim(getCase("sepsis"));
  sepsis = say(sepsis, "Hello, I'm the doctor. Any cough or chest pain?", "patient");
  sepsis = say(sepsis, "Let's do an A to E");
  sepsis = say(
    sepsis,
    "This is sepsis. Non-rebreathe oxygen at 15 litres, give fluids, take blood cultures, and give antibiotics because he is septic. Call the registrar.",
  );
  sepsis = say(sepsis, "chest x-ray, venous gas and lactate");
  assert.equal(sepsis.dx, "sepsis");
  assert.ok(sepsis.assessed.length >= 5, "A to E should cover every system");
  for (const id of ["oxygen", "fluids", "antibiotic", "escalate"]) {
    assert.ok(sepsis.orderedTx.includes(id), `sepsis missing ${id}`);
  }
  assert.ok(sepsis.orderedIx.includes("cultures"));
  assert.ok(!sepsis.culturesLate, "cultures should be in before the antibiotic");
  const marked = gradeSim(sepsis);
  const untouched = gradeSim(createSim(getCase("sepsis")));
  assert.ok(marked.total > untouched.total + 30, `good sepsis ${marked.total} vs empty ${untouched.total}`);

  let torsion = createSim(getCase("torsion"));
  torsion = say(torsion, "send him home");
  assert.ok(torsion.dangerous.length > 0, "sending a torsion home must be flagged");
  const scan = say(createSim(getCase("torsion")), "get a scrotal ultrasound before theatre");
  assert.ok(!scan.orderedIx.includes("scrotal"), "the nurse should not delay theatre for a scan");
  assert.match(scan.log.map((line) => line.text).join(" "), /theatre|delay|indication/i);
  const badMark = gradeSim(torsion);
  assert.ok(badMark.domains.find((item) => item.label === "Management")!.score < 20);

  let eye = createSim(getCase("glaucoma"));
  eye = say(eye, "This is acute angle closure. Give acetazolamide and call ophthalmology tonight.");
  assert.ok(eye.orderedTx.includes("acetazolamide"));
  assert.ok(eye.orderedTx.includes("escalate"));
  assert.equal(eye.dx, "glaucoma");

  const stem = doorNote(getCase("sepsis")).toLowerCase();
  assert.doesNotMatch(stem, /sepsis|pneumonia|penicillin/);
  assert.match(stem, /breathless/i);
  const intro = planReply(
    createSim(getCase("sepsis")),
    "Hi nurse, what is your name? My name is Daniel. I am one of the doctors here. Can you tell me about this patient and why they've come in?",
    "nurse",
  );
  assert.match(intro.speech, /Daniel/);
  assert.match(intro.speech, /Ellis/);
  assert.match(intro.speech, /breathless/i);
  assert.doesNotMatch(intro.speech, /what do you need|name it/i);
  const who = planReply(createSim(getCase("sepsis")), "What is the patient's name?", "nurse");
  assert.match(who.speech, /Ellis/);
  assert.doesNotMatch(who.speech, /name it|what do you need/i);
  const mine = planReply(createSim(getCase("asthma")), "What the fuck is your name?", "nurse");
  assert.match(mine.speech, /My name is [A-Z][a-z]+/);
  assert.match(mine.speech, /I am the nurse/);
  assert.doesNotMatch(mine.speech, /what exactly do you want|say it as an order/i);
  const probe = planReply(createSim(getCase("asthma")), "Put on the oxygen saturation probe and tell me the patient's respiratory rate.", "nurse");
  assert.equal(probe.orders, undefined);
  assert.match(probe.speech, /Respiratory rate/);
  assert.doesNotMatch(probe.speech, /Drawing up Oxygen|non-rebreathe/i);
  const vague = planReply(createSim(getCase("asthma")), "Give the patient oxygen.", "nurse");
  assert.equal(vague.orders, undefined);
  assert.match(vague.speech, /Venturi|non-rebreathe/i);
  const mask = planReply(createSim(getCase("asthma")), "15 litres via non rebreathe", "nurse");
  assert.ok(mask.orders?.some((item) => item.id === "oxygen"));
  const tablet = planReply(createSim(getCase("asthma")), "Give the patient oral paracetamol.", "nurse");
  assert.match(tablet.speech, /Paracetamol/i);
  assert.doesNotMatch(tablet.speech, /what exactly|fetch something|say it as an order/i);
  const hello = planReply(
    createSim(getCase("panic")),
    "Hi there, my name is Daniel. I am one of the Foundation Year One doctors. Can I check your name and date of birth, please?",
    "patient",
  );
  assert.match(hello.speech, /Daniel/);
  assert.match(hello.speech, /Lewis/);
  assert.match(hello.speech, /date of birth/i);
  assert.doesNotMatch(hello.speech, /attacks actually are|comes out of nowhere/i);
  const explained = planReply(
    createSim(getCase("panic")),
    "So panic attacks are moments where you feel really scared. They are nothing to do with your actual heart muscle.",
    "patient",
  );
  assert.doesNotMatch(explained.speech, /comes out of nowhere/);
  assert.match(explained.speech, /panic|heart trace|frightened|ordinary words/i);
  const again = planReply(
    {
      ...createSim(getCase("panic")),
      log: [
        { who: "patient", text: explained.speech },
        { who: "you", text: "again" },
      ],
    },
    "So panic attacks are moments where you feel really scared. They are nothing to do with your actual heart muscle.",
    "patient",
  );
  assert.notEqual(again.speech, explained.speech);

  const bay = createSim(getCase("sepsis"));
  const airway = planReply(bay, "Airway. Can they talk, and is there stridor? Head tilt chin lift if not.", "nurse");
  assert.match(airway.speech, /Patent|stridor/i);
  assert.doesNotMatch(airway.speech, /haven't got|already had that/i);
  const chest = planReply(bay, "Listen to the chest and check expansion.", "nurse");
  assert.match(chest.speech, /Crackles|bronchial/i);
  const crt = planReply(bay, "Capillary refill and heart sounds.", "nurse");
  assert.match(crt.speech, /refill|Cool hands/i);
  assert.equal(crt.orders, undefined);
  const bm = planReply(bay, "Check a BM.", "nurse");
  assert.match(bm.speech, /6\.4/);
  assert.doesNotMatch(bm.speech, /haven't got/i);
  const exposed = planReply(bay, "Expose the patient and look for a rash.", "nurse");
  assert.match(exposed.speech, /rash|38\.8/i);
  const survey = planReply(bay, "Let's do a full A to E.", "nurse");
  assert.match(survey.speech, /Airway/);
  assert.match(survey.speech, /Breathing/);
  assert.match(survey.speech, /Exposure/);
  const repeatAirway = planReply(
    { ...bay, log: [...bay.log, { who: "nurse", text: airway.speech }] },
    "Is the airway still patent?",
    "nurse",
  );
  assert.match(repeatAirway.speech, /Patent|stridor/i);
  const notes = planReply(createSim(getCase("sepsis")), "Past medical history, drug history, allergies and family history?", "nurse");
  assert.match(notes.speech, /I am the nurse|Hypertension|Amlodipine|Penicillin/i);
  assert.match(notes.speech, /Amlodipine/);
  assert.match(notes.speech, /anaphylaxis/i);
  const patientPmh = planReply(createSim(getCase("sepsis")), "What is your past medical history and what tablets do you take?", "patient");
  assert.match(patientPmh.speech, /blood pressure|amlodipine/i);

  let crisis = createSim(getCase("addison"));
  crisis = say(crisis, "IV hydrocortisone now, IV crystalloid, and IV glucose. Call the registrar. This is adrenal crisis.");
  assert.ok(crisis.orderedTx.includes("steroid"));
  assert.ok(crisis.orderedTx.includes("fluids"));
  assert.ok(crisis.orderedTx.includes("dextrose"));
  assert.ok(crisis.orderedTx.includes("escalate"));

  const cores: CaseId[] = ["pyelo", "fasciitis", "preeclampsia", "croup", "risk", "torsion", "glaucoma", "addison", "rtc", "gsw", "phaeo", "malaria", "seizure"];
  for (const id of cores) {
    const scenario = getCase(id);
    let sim = createSim(scenario);
    for (const treatment of scenario.treatments.filter((item) => item.core)) {
      const line = treatment.id === "oxygen"
        ? "Non-rebreathe oxygen at 15 litres"
        : treatment.culturesBefore
          ? `${treatment.label}. Take blood cultures first.`
          : treatment.label;
      sim = say(sim, line);
      assert.ok(sim.orderedTx.includes(treatment.id), `${id}: saying "${line}" did not order ${treatment.id}`);
    }
  }

  const hardChest = planReply(createSim(getCase("sepsis"), "hard"), "Listen to his chest.", "nurse");
  assert.match(hardChest.speech, /crepitations/);
  assert.match(hardChest.speech, /SpO2/);
  const easyChest = planReply(createSim(getCase("sepsis"), "easy"), "Listen to his chest.", "nurse");
  assert.match(easyChest.speech, /abnormal/);
  assert.doesNotMatch(easyChest.speech, /crepitations/);
  assert.equal(listedIn("rtc", "medium"), false);
  assert.equal(listedIn("rtc", "intense"), true);
  assert.equal(listedIn("panic", "easy"), true);
  assert.equal(listedIn("sepsis", "hard"), true);
  assert.equal(createSim(getCase("seizure"), "intense").seizing, true);
  assert.equal(createSim(getCase("sepsis"), "medium").obs, false);
  assert.equal(createSim(getCase("rtc"), "intense").obs, true);

  let crashed = createSim(getCase("rtc"), "intense");
  for (let i = 0; i < 200; i += 1) crashed = reduceSim(crashed, { type: "tick", dt: 0.5 });
  assert.equal(crashed.dead, true);
  assert.equal(gradeSim(crashed).total, 0);

  let held = createSim(getCase("rtc"), "intense");
  held = say(held, "Non-rebreathe oxygen at 15 litres. Pelvic binder. Tranexamic acid. Activate the major haemorrhage protocol. Call the trauma team.");
  for (let i = 0; i < 40; i += 1) held = reduceSim(held, { type: "tick", dt: 0.5 });
  assert.equal(held.dead, false);
  assert.ok(held.tx.includes("oxygen") && held.tx.includes("binder") && held.tx.includes("blood"));

  let fitting = createSim(getCase("seizure"), "intense");
  fitting = say(fitting, "Non-rebreathe oxygen at 15 litres. IV lorazepam 4 mg. Call the registrar.");
  for (let i = 0; i < 24; i += 1) fitting = reduceSim(fitting, { type: "tick", dt: 0.5 });
  assert.equal(fitting.seizing, false);
  assert.equal(fitting.dead, false);

  let ward = createSim(getCase("sepsis"), "medium");
  for (let i = 0; i < 200; i += 1) ward = reduceSim(ward, { type: "tick", dt: 0.5 });
  assert.equal(ward.dead, false);

  return { stations: CASES.length, sepsis: marked.total, torsion: badMark.total };
}
