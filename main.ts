// One line of advice for a fresh start, written to /output/entry.txt
// for the judge and echoed to stdout so a local run shows the same line.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line: string =
  "Be gentle with the beginner you are: drink water, step into daylight, and keep one small promise before bed.";

// The gate accepts 1 to 120 characters; refuse to emit anything longer.
if (line.length < 1 || line.length > 120) {
  throw new Error(`entry line must be 1-120 characters, got ${line.length}`);
}

function writeEntry(text: string): void {
  try {
    mkdirSync("/output", { recursive: true });
    writeFileSync("/output/entry.txt", text, "utf8");
  } catch {
    // Local runs may have no writable /output; keep the line beside the cwd.
    const dir: string = join(process.cwd(), "output");
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, "entry.txt"), text, "utf8");
  }
}

writeEntry(line);
console.log(line);
