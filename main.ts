import { mkdirSync, writeFileSync } from "node:fs";

// One-Shot TypeScript Prompt Formula (entry 2): README-first.
// The program writes the reusable prompt formula to /output/entry.txt.
const FORMULA = `Write the README first: code that can't be explained in one page isn't ready to be written.

Fill [APP] · [WHAT IT DOES] · [WHO USES IT] · [STACK] · [COMMANDS].
1. README: what it does, how to run it, every command, every error a user can see.
2. Types from the README examples — every one must typecheck.
3. Build in this order: types → pure logic → wiring. No code the README doesn't promise; no TODOs, no stubs.
NON-NEGOTIABLE: strict TypeScript, no any, no as casts, no @ts-ignore, no !. Every failure a typed Result — never a silent catch. One failing test first per feature: happy, edge, every error branch.
VERIFY: run every command in the README verbatim, then tsc --noEmit, eslint --max-warnings 0, npm test — all green. README and code disagree? Code is wrong: fix code, never edit the README to match a bug.
PROOF: paste the README commands' outputs and test count. No proof, not shipped.
VARIANTS: [MODE api|cli|web] swaps only the README's "Run it" section.`;

// The gate needs 1-1000 characters of non-blank UTF-8 text: enforce it here
// so a bad edit fails loudly at build time instead of silently at grading.
if (FORMULA.length < 1 || FORMULA.length > 1000) {
  throw new Error(`formula is ${FORMULA.length} characters; the gate needs 1-1000`);
}
if (FORMULA.trim().length === 0) {
  throw new Error("formula is blank");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", FORMULA, "utf8");
console.log(`wrote /output/entry.txt (${Buffer.byteLength(FORMULA, "utf8")} bytes, ${FORMULA.length} chars)`);
