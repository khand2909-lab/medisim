import { createServer } from "vite";

const server = await createServer({ server: { middlewareMode: true }, appType: "custom" });
try {
  const mod = await server.ssrLoadModule("/src/game/sim-check.ts");
  const result = mod.runSimCheck();
  console.log(`sim-check ok · ${result.stations} stations · sepsis ${result.sepsis} · unsafe torsion ${result.torsion}`);
} finally {
  await server.close();
}
