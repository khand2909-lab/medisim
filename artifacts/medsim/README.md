# MEDSIM Beta

**Tagline:** Your hospital. Your patients. Your decisions.

## What works (Priority 1-6 achieved for one case)

- Polished main menu
- 3D low-poly hospital (corridor, ED with bed/patient/nurse, GP room, ward beds)
- Third-person doctor character with WASD movement, mouse look (pointer lock), basic walk animation
- One complete A-E sepsis scenario:
  - Nurse handover
  - Interactive A-E assessments with findings
  - Observations monitor (HR, BP, RR, SpO2, Temp, GCS, NEWS2)
  - Request investigations (Bloods, CXR, ECG) with scenario-specific results
  - Treatments (O2, IV fluids, Antibiotics) that dynamically improve physiology
  - Time-based deterioration if untreated
  - Escalate option
  - A+ to U grading with domain-style feedback and model answer
- Text chat with patient (scripted responses, remembers simple history)
- Voice input via Web Speech API (push-to-talk) + TTS for responses
- Interaction prompts, HUD

## How to play

1. Open `index.html` in a modern browser (Chrome recommended for voice).
2. Click "Start Simulation".
3. Walk around with WASD (hold Shift to sprint). Click to lock mouse for look.
4. Approach the patient in the ED (left side) or use the action panel.
5. Perform A-E, request tests, treat, chat, then "Complete Scenario" for grade.

## Limitations / Next steps

- Only 1 full scenario (Sepsis). Others (Asthma, ACS, DKA, CAP) are placeholders for future.
- Scripted patient dialogue (not full LLM). For advanced AI, add OpenAI/Anthropic key and replace chat handler.
- Voice requires browser permission and Web Speech support.
- Movement/collision is basic (no full physics). Camera is simple third-person follow.
- No full ward round or communication scenarios yet (Priority 7-8).
- Progress saving not implemented (localStorage easy to add).
- Visuals are procedural low-poly matching requested style (bright, teal/white, clinical).

## Required for expansion

- LLM API key for natural patient dialogue.
- More 3D assets if desired (current are fully procedural for reliability).

This is a functional playable beta focused on the core A-E experience.