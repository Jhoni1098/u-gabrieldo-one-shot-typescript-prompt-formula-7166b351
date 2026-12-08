import { mkdirSync, writeFileSync } from "node:fs";

// One-Shot TypeScript Prompt Formula — paste-ready prompt for an AI coding
// agent. Fill the [BRACKETS], paste it as written, and the agent must ship
// a clean, zero-bug TypeScript app in a single pass. The formula names its
// gates non-negotiable, forces a smoke test, and only then allows "shipped".
const formula = `You are a senior TypeScript engineer. Build [APP] — [ONE-SENTENCE GOAL] — for [USER] on [STACK]. Rules: strict mode on; every value typed, no \`any\`, \`as\`, \`!\`, \`@ts-ignore\` or \`// eslint-disable\`; validate unknown input at the boundary and return failures as typed Result<T, E>, never throw across layers or swallow errors; every feature ships with tests for the happy path, one edge case and one failure; no new dependency without a one-line justification. Before you call it done, run \`tsc --noEmit\`, \`eslint .\`, \`npm test\`, \`npm run build\` in order; if one fails, fix the cause, never weaken the gate, and rerun all four. Then paste the proof: the four commands, their exit codes and the test count. If a requirement is ambiguous, state your assumption in one line and keep building. If time runs short, cut a feature, never a gate. Then run the app once end to end and report what you did and saw. Ship only when all four gates are green and the smoke test passes.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", formula, "utf8");
console.log(`Wrote ${formula.length} characters to /output/entry.txt`);
