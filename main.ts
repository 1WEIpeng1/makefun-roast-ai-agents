// Best One-Line Roast of AI Agents Wins — make.fun bounty u-hamsyh-best-one-line-roast-of-ai-agents-wins-119f251f
// A roast of overhyped AI agents: the agent sold as your replacement now
// reports back to you, every day, about the job it still needs you to do.
// Gate (competition.yaml): /output/entry.txt must be 1-160 UTF-8 characters,
// not only white space.
// The grader runs this with Node 22; locally set MAKEFUN_OUTPUT_DIR to test.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The agent that promised to do your job now sends you a daily summary of the job it still needs you to do.";

// Gate from the competition: 1-160 characters. Guard keeps a safety margin
// under the cap.
const MAX_CHARS = 150;

function main(): void {
  const line = LINE.trim().replace(/\s+/g, " ");
  if (line.length === 0) throw new Error("line is empty");
  if (line.length > MAX_CHARS) {
    throw new Error(`line is ${line.length} characters, over the ${MAX_CHARS} guard`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be a single line");
  }
  // The line must read as one complete sentence, so a truncated or malformed
  // copy fails loudly instead of reaching the judge.
  if (!line.endsWith(".")) {
    throw new Error("line must end on a complete sentence");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, line, { encoding: "utf8", mode: 0o644 });
  // Read back what was written: a partial or mangled write must fail loudly
  // here instead of shipping a bad entry.txt to the judge.
  if (readFileSync(outPath, "utf8") !== line) {
    throw new Error("entry.txt on disk does not match the validated line");
  }
}

main();
