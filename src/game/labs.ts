export type LabRow = { name: string; range: string; si: string };

export type LabGroup = { title: string; rows: LabRow[] };

/** Reference ranges from the NBME laboratory values sheet. */
export const NBME_LABS: LabGroup[] = [
  {
    title: "Serum",
    rows: [
      { name: "Sodium", range: "136–146 mEq/L", si: "136–146 mmol/L" },
      { name: "Potassium", range: "3.5–5.0 mEq/L", si: "3.5–5.0 mmol/L" },
      { name: "Chloride", range: "95–105 mEq/L", si: "95–105 mmol/L" },
      { name: "Bicarbonate", range: "22–28 mEq/L", si: "22–28 mmol/L" },
      { name: "Urea nitrogen", range: "7–18 mg/dL", si: "2.5–6.4 mmol/L" },
      { name: "Creatinine", range: "0.6–1.2 mg/dL", si: "53–106 µmol/L" },
      { name: "Glucose, fasting", range: "70–100 mg/dL", si: "3.8–5.6 mmol/L" },
      { name: "Glucose, random", range: "<140 mg/dL", si: "<7.77 mmol/L" },
      { name: "Calcium", range: "8.4–10.2 mg/dL", si: "2.1–2.6 mmol/L" },
      { name: "Magnesium", range: "1.5–2.0 mg/dL", si: "0.75–1.0 mmol/L" },
      { name: "Phosphorus", range: "3.0–4.5 mg/dL", si: "1.0–1.5 mmol/L" },
      { name: "Albumin", range: "3.5–5.5 g/dL", si: "35–55 g/L" },
    ],
  },
  {
    title: "Hepatic",
    rows: [
      { name: "ALT", range: "10–40 U/L", si: "10–40 U/L" },
      { name: "AST", range: "12–38 U/L", si: "12–38 U/L" },
      { name: "Alkaline phosphatase", range: "25–100 U/L", si: "25–100 U/L" },
      { name: "Bilirubin, total", range: "0.1–1.0 mg/dL", si: "2–17 µmol/L" },
      { name: "Bilirubin, direct", range: "0.0–0.3 mg/dL", si: "0–5 µmol/L" },
    ],
  },
  {
    title: "Enzymes",
    rows: [
      { name: "Amylase", range: "25–125 U/L", si: "25–125 U/L" },
      { name: "Lipase", range: "13–60 U/L", si: "13–60 U/L" },
      { name: "Creatine kinase, male", range: "25–90 U/L", si: "25–90 U/L" },
      { name: "Creatine kinase, female", range: "10–70 U/L", si: "10–70 U/L" },
      { name: "LDH", range: "45–200 U/L", si: "45–200 U/L" },
      { name: "Troponin I", range: "≤0.04 ng/mL", si: "≤0.04 µg/L" },
    ],
  },
  {
    title: "Endocrine and gases",
    rows: [
      { name: "TSH", range: "0.4–4.0 µU/mL", si: "0.4–4.0 mIU/L" },
      { name: "HbA1c", range: "≤6%", si: "≤42 mmol/mol" },
      { name: "pH", range: "7.35–7.45", si: "H+ 36–44 nmol/L" },
      { name: "PaO2", range: "75–105 mm Hg", si: "10.0–14.0 kPa" },
      { name: "PaCO2", range: "33–45 mm Hg", si: "4.4–5.9 kPa" },
    ],
  },
  {
    title: "Blood count and clotting",
    rows: [
      { name: "Haemoglobin, male", range: "13.5–17.5 g/dL", si: "135–175 g/L" },
      { name: "Haemoglobin, female", range: "12.0–16.0 g/dL", si: "120–160 g/L" },
      { name: "Haematocrit, male", range: "41–53%", si: "0.41–0.53" },
      { name: "Haematocrit, female", range: "36–46%", si: "0.36–0.46" },
      { name: "Leukocytes", range: "4,500–11,000/mm³", si: "4.5–11.0 ×10⁹/L" },
      { name: "Platelets", range: "150–400 ×10³/mm³", si: "150–400 ×10⁹/L" },
      { name: "PT", range: "11–15 s", si: "11–15 s" },
      { name: "aPTT", range: "25–40 s", si: "25–40 s" },
      { name: "D-dimer", range: "≤250 ng/mL", si: "≤1.4 nmol/L" },
    ],
  },
  {
    title: "CSF and urine",
    rows: [
      { name: "CSF cells", range: "0–5/mm³", si: "0–5 ×10⁶/L" },
      { name: "CSF glucose", range: "40–70 mg/dL", si: "2.2–3.9 mmol/L" },
      { name: "CSF protein", range: "<40 mg/dL", si: "<0.40 g/L" },
      { name: "CSF chloride", range: "118–132 mEq/L", si: "118–132 mmol/L" },
      { name: "Urine osmolality", range: "50–1200 mOsm/kg", si: "50–1200 mmol/kg" },
      { name: "Urine protein", range: "<150 mg/24 h", si: "<0.15 g/24 h" },
    ],
  },
];
