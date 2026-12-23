import type { Scenario } from "@/game/scenarios";

export type PimpQuestion = {
  ask: string;
  accept: RegExp;
  right: string;
  wrong: string;
};

const SKIP = new Set(["acute", "severe", "unclear", "source", "with", "from", "type", "adult", "likely", "possible", "query", "blood", "this", "that", "they", "them", "your", "have", "been"]);

function tokens(label: string) {
  return label
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((word) => word.length >= 4 && !SKIP.has(word));
}

function pattern(parts: string[], fallback: string) {
  const unique = [...new Set(parts.map((part) => part.trim().toLowerCase()).filter((part) => part.length >= 3))];
  const body = (unique.length ? unique : fallback.split("|")).map((part) => part.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|");
  return new RegExp(`(?:^|\\b)(?:${body})(?:\\b|$)`, "i");
}

function clinical(scenario: Scenario): PimpQuestion[] {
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
  const questions: PimpQuestion[] = [];

  questions.push({
    ask: `Differential. Most likely first, then two others. Names only.`,
    accept: pattern([correct?.id ?? "", ...tokens(name)], "diagnosis"),
    right: `${name}. Keep ${others.slice(0, 2).map((item) => item.label).join(" and ") || "the alternatives"} on the list until you've said why they're out.`,
    wrong: `Lead with ${name}. The others worth saying are ${others.slice(0, 2).map((item) => item.label).join(" and ") || "the near misses"}.`,
  });

  if (close) {
    questions.push({
      ask: `Convince me this is ${name}, not ${close.label}.`,
      accept: pattern([...tokens(name), ...tokens(scenario.exam.breathing), ...tokens(scenario.exam.circulation), correct?.id ?? ""], "because"),
      right: `${name} fits what you can see. ${close.label} stays as the one you must not casually drop.`,
      wrong: `${close.label} is the trap. It is not the best fit. Say what you found that separates them.`,
    });
  }

  if (first) {
    questions.push({
      ask: `What are you doing in the next two minutes?`,
      accept: pattern([first.id, ...tokens(first.label), ...cores.flatMap((item) => tokens(item.label))], "oxygen|fluid|senior"),
      right: `${first.label}. ${first.detail}`,
      wrong: `The first job is ${first.label}. ${first.detail}`,
    });
  }

  if (second) {
    questions.push({
      ask: `Once that's happening, what's next? Don't give me a shopping list.`,
      accept: pattern([second.id, ...tokens(second.label), ...cores.slice(1).flatMap((item) => tokens(item.label))], "senior|registrar"),
      right: `${second.label}. ${second.detail}`,
      wrong: `Next is ${second.label}. ${second.detail}`,
    });
  }

  if (top) {
    questions.push({
      ask: `One test before I arrive. Which, and what result would change what you do?`,
      accept: pattern([top.id, ...tokens(top.label), ...tests.flatMap((item) => [item.id, ...tokens(item.label)])], "gas|ecg|scan|xray"),
      right: `${top.label}. ${top.result}`,
      wrong: `I would have asked for ${top.label}. ${top.result}`,
    });
  }

  if (danger) {
    questions.push({
      ask: `A colleague wants to ${danger.label.toLowerCase()}. Yes or no?`,
      accept: /no|not|don't|dont|unsafe|harm|wrong|never|wouldn't|would not|refuse|stop/i,
      right: `No. ${danger.detail}`,
      wrong: `No. ${danger.detail}`,
    });
  }

  if (scenario.allergy && !/none|nil|nkda|no known/i.test(scenario.allergy)) {
    questions.push({
      ask: `Allergy band says ${scenario.allergy}. What are you not giving?`,
      accept: /penicillin|amox|aspirin|nsaid|ibuprofen|allergy|avoid|not|don't|dont|hold/i,
      right: `The band says ${scenario.allergy}. That does not get drawn up.`,
      wrong: `Read it again. ${scenario.allergy}. Pick a different drug.`,
    });
  }

  questions.push({
    ask: `I'm the registrar and you've got ten seconds. Diagnosis, how worried, what you want from me.`,
    accept: pattern([correct?.id ?? "", ...tokens(name), "come", "review", "see", "now", "senior", "registrar"], "come|review|now"),
    right: `${scenario.patient.split(" ")[0]}, ${name}, and you want a senior in the room. The story can follow.`,
    wrong: `Start with ${name} and that you need someone senior now.`,
  });

  const chest = scenario.exam.breathing;
  if (chest && questions.length < 8) {
    questions.push({
      ask: `What did the chest actually show? Not what you hoped it showed.`,
      accept: pattern(tokens(chest).slice(0, 8), "clear|wheeze|crackle|breath"),
      right: chest,
      wrong: chest,
    });
  }

  return questions.slice(0, 8);
}

function comms(scenario: Scenario): PimpQuestion[] {
  const who = scenario.patient.split(" ")[0];
  return [
    {
      ask: `Before you tell ${who} anything, what do you do?`,
      accept: /warn|warning|sit|prepare|pause|private|quiet|alone|don't open|do not open/i,
      right: "Sit down, check who is in the room, and warn them. You don't open with the label.",
      wrong: "Warning shot first. Don't lead with the diagnosis.",
    },
    {
      ask: `In one ordinary sentence, what are you actually telling them?`,
      accept: pattern(tokens(`${scenario.title} ${scenario.complaint}`), "news|result|found|worried"),
      right: "Plain words. The diagnosis or the worry, then stop and let them speak.",
      wrong: "Say the thing in words they use. Then stop.",
    },
    {
      ask: `What must you not promise?`,
      accept: /fine|cure|guarantee|certain|promise|reassure|don't know|do not know|time/i,
      right: "You don't know they'll be fine, and you don't invent a timescale.",
      wrong: "No false reassurance. You say what you know and what you don't.",
    },
    {
      ask: `They go quiet. What do you do with that?`,
      accept: /silence|wait|pause|space|listen|don't fill|let them|quiet/i,
      right: "You wait. You don't fill the silence with more medicine.",
      wrong: "Leave the silence. Don't talk over it.",
    },
    {
      ask: `Before you leave, what do you check?`,
      accept: /understand|question|repeat|summar|family|support|heard|alone|next/i,
      right: "What they heard, what happens next, and who is with them.",
      wrong: "Check understanding, the next step, and that they are not left alone with it.",
    },
  ];
}

export function pimpFor(scenario: Scenario): PimpQuestion[] {
  if (scenario.kind === "conversation") return comms(scenario);
  return clinical(scenario);
}
