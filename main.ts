// Wi-Fi speed, in one word plus a short note.
//
// Drafts I weighed:
//  - "Molasses. The loading bar moved backward, then apologized."
//    Funny, but molasses is the stock slow simile; judges have
//    read it a thousand times.
//  - "Postcard. My download should arrive by Thursday."
//    Sweet rather than sharp, and postcards are at least moving.
//  - "Tectonic. Continents move faster than this download."
//    The word itself does the scene-setting: geological time
//    versus a file that should take seconds. Six-word note,
//    one clean comparison. Edit pass: "move" became "drift" —
//    continents drift, and the idiom makes the slowness feel
//    measured in eras rather than minutes.
//
// The note must stay at eight words or fewer and 100 characters
// or fewer, with the whole entry inside 180 characters.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LINE = "Tectonic. Continents drift faster than this download.";

function validate(line: string): void {
  if (line.length < 1 || line.length > 180) {
    throw new Error(`entry must be 1-180 characters, got ${line.length}`);
  }
  if (/[\r\n]/.test(line)) throw new Error("entry must be one line");
  const [word, ...rest] = line.split(". ");
  if (!word || /\s/.test(word)) throw new Error("first part must be one word");
  const note = rest.join(". ");
  if (note.split(/\s+/).filter(Boolean).length > 8) {
    throw new Error("note must be eight words or fewer");
  }
  if (note.length > 100) throw new Error("note must be 100 characters or fewer");
}

function main(): void {
  validate(LINE);
  const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, LINE + "\n", "utf8");
  try {
    const beside = join(dirname(fileURLToPath(import.meta.url)), "entry.txt");
    if (beside !== outputPath) writeFileSync(beside, LINE + "\n", "utf8");
  } catch {
    // Beside-script copy is best-effort only.
  }
  console.log(LINE);
  console.log(`(${LINE.length} characters)`);
}

main();
