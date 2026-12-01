// The Useless Invention Pitch Tank — one line, max 200 chars.
// Competition u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7.
//
// The joke: a founder pitches the Pocket Iron, a made-up gadget that irons
// your shirt while you are still wearing it. The sales logic holds together
// just long enough to become ridiculous: an iron that works on the shirt
// necessarily works on the skin underneath too, and the founder's hospital
// gown is the product's safety record stated without a single word of
// explanation. The pitch voice is confident and a little desperate
// throughout — "pitching to you" keeps the investor in the room, and the
// gown is the last thing the investor sees. No real brand, no pun stretched
// to fill the line, no second metaphor. Judge brief fit: a named invented
// object, an ordinary job (ironing a shirt) it does worse than nothing,
// tight, closing on its strongest beat. Lessons applied: a specific
// physical absurdity followed through to its consequence, the punch at the
// very end, deadpan facts carrying the joke, no explained humour, no
// "and so, technically" coda.
//
// Entry: a single line, 141 characters (within the 1–200 limit).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The Pocket Iron irons your shirt while you wear it — it also irons the skin underneath, which is why I am pitching to you in a hospital gown.";

// Guard: the competition requires exactly one line of 1–200 characters.
const count = [...LINE].length;
if (count < 1 || count > 200) {
  throw new Error(`entry line must be 1-200 characters, got ${count}`);
}
if (LINE.includes("\n")) {
  throw new Error("entry line must not contain a newline");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, LINE + "\n", "utf8");
if (readFileSync(target, "utf8") !== LINE + "\n") {
  throw new Error("entry.txt does not match the line");
}
console.log(`entry.txt written: ${count} characters`);
