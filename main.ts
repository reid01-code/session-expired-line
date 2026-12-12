// Twenty minutes of careful typing, reclassified as a warm-up exercise.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Your session has expired: for your security, please log in again, re-enter the code we just sent, and pretend the last 20 minutes of typing were a warm-up.";

const REQUIRED_PHRASES = ["session has expired", "log in again"] as const;

function checkShape(candidate: string): void {
  const problems: string[] = [];

  if (candidate.length < 1 || candidate.length > 199) {
    problems.push(`length ${candidate.length} is outside 1..199`);
  }
  if (candidate.includes("\n") || candidate.includes("\r")) {
    problems.push("contains a line break");
  }
  if (candidate.startsWith(" ") || candidate.endsWith(" ")) {
    problems.push("has whitespace at an edge");
  }
  if (candidate.includes("  ")) {
    problems.push("contains a double space");
  }

  const folded = candidate.toLowerCase();
  for (const phrase of REQUIRED_PHRASES) {
    if (!folded.includes(phrase)) {
      problems.push(`missing required phrase "${phrase}"`);
    }
  }
  // Order matters: the expiry notice comes first, the demand to log in
  // again after it — that is the sequence that actually stings.
  if (
    folded.indexOf("session has expired") >
    folded.indexOf("log in again")
  ) {
    problems.push("expiry notice must precede the log-in demand");
  }
  if (!candidate.endsWith(".")) {
    problems.push("must end with a period");
  }
  if (/[^\x20-\x7e]/.test(candidate)) {
    problems.push("must be plain printable ASCII");
  }

  if (problems.length > 0) {
    throw new Error(`invalid entry line: ${problems.join("; ")}`);
  }
}

function main(): void {
  checkShape(LINE);

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outputDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }

  mkdirSync(outputDir, { recursive: true });
  const target = join(outputDir, "entry.txt");
  const expected = `${LINE}\n`;
  writeFileSync(target, expected, "utf8");

  if (readFileSync(target, "utf8") !== expected) {
    throw new Error("entry.txt contents differ from the expected bytes");
  }

  process.stdout.write(expected);
}

main();
