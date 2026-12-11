// One Line: The Moon's Review of Earth — entry program.
// Writes the Moon's one-line review of Earth to /output/entry.txt.
// Gate (RULES.txt): UTF-8 text of 1 to 140 characters, not only
// whitespace. One line, English, no links, no lists.
//
// Judge brief, criteria in order: (1) Moon's voice reviewing Earth,
// (2) a concrete Moon-specific observation (tides it pulls, phases,
// Earth's lights, being stared back at), (3) wit or emotional sting,
// (4) quotability, (5) originality against the field.
//
// Candidates brainstormed and scored against that brief:
//  1. "I pull your tides toward me twice a day, and still you push me
//     3.8 centimetres farther away every year." (103)
//     Concrete tides + recession; sting yes; quotable; original.
//  2. "Twelve of you visited, left footprints that will outlast your
//     cities, then never came back." (91)
//     Concrete visit; devastating; footprints angle is common.
//  3. "I have shown you the same face for four billion years, and you
//     still call me mysterious." (88)
//     Tidal locking; witty; less sting than 1.
//  4. "For four billion years you were dark; then in one blink you lit
//     up, stared back, and started dimming." (101)
//     Lights + stared back; ending vague.
//  5. "Occasionally I step exactly into your sunlight, and suddenly
//     everyone remembers to look up." (91)
//     Eclipse; witty; thinner sting.
//  6. "When you see me dark, I see you full; we have never once seen
//     each other the same way." (86)
//     Phases; risks generic poetry on criterion 2.
//  7. "I drag your oceans back and forth all day and you write the
//     love poems to the sun." (82)
//     Tides; witty; sun-poem angle likely crowded.
//  8. "You howled at me, blamed me for madness, landed on me once,
//     then went back to your phones." (90)
//     Witty; concrete detail thinner.
//  9. "Four billion years of tides, and the best review I get is a
//     wolf howling at 3 a.m." (82)
//     Review framing; concrete detail thin.
// 10. "Beautiful, loud, and littering: you even left six flags and a
//     golf ball on the reviewer." (88)
//     Strong wit and review voice; concretes not in the brief's list.
// 11. "I raised your tides, steadied your seasons, and you repaid me
//     with footprints and fifty years of silence." (105)
//     Concrete; "steadied your seasons" needs explaining.
// 12. "Three stars: gorgeous oceans I have to move myself, tenants
//     who visited once and trashed the lobby." (99)
//     Star-rating framing is the field's most obvious move.
//
// Best three refined: candidate 1 (timescale + tides + drift),
// candidate 2 (footprints + silence), candidate 10 (littering
// reviewer). The drift line leads on criterion 2 because the brief
// names the tides itself, and the 3.8-centimetre recession is a
// specific, rarely used fact with a quiet sting.
//
// Revision: the first build used candidate 1 with the four-billion-
// year timescale (131 chars). Refining it traded the timescale —
// which the scoring criteria never name — for candidate 2's
// footprints, a second concrete the brief rewards (being visited
// and stared back at), and put the line in the present tense as a
// three-beat parallel: pull, keep, drift. "Toward me" against
// "farther apart" is the sting: the Moon pulls Earth close twice a
// day, preserves its footprints untouched, and still the two drift
// apart. Trying to keep the timescale as well ran to 141-150 chars,
// over the gate, so the concretes won the space.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const LINE =
  "I pull your tides toward me twice a day, keep your footprints untouched, and still we drift 3.8 centimetres farther apart every year.";

const OUTPUT_PATHS: string[] = ["/output/entry.txt", join("output", "entry.txt")];

function validate(line: string): void {
  // Count characters the way the gate does: Unicode code points of
  // the UTF-8 text. The line is plain ASCII, so code points, UTF-16
  // units and bytes all agree at 133.
  const count = [...line].length;
  if (count < 1 || line.trim().length === 0) {
    throw new Error("entry line must not be empty or only whitespace");
  }
  if (count > 140) {
    throw new Error(`entry line is ${count} chars, over the 140 limit`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be a single line");
  }
  if (/https?:|www\./i.test(line)) {
    throw new Error("entry line must not contain a link");
  }
  if (/^\s*([-*+]|\d+[.)])\s/.test(line)) {
    throw new Error("entry line must not be a list item");
  }
  if (!/^[\x20-\x7e]+$/.test(line)) {
    throw new Error("entry line must be printable ASCII");
  }
}

function main(): void {
  validate(LINE);
  let written: string | null = null;
  for (const path of OUTPUT_PATHS) {
    try {
      mkdirSync(dirname(path) || ".", { recursive: true });
      writeFileSync(path, LINE + "\n", "utf8");
      written = path;
      break;
    } catch {
      continue;
    }
  }
  if (written === null) {
    throw new Error("could not write entry.txt to any output path");
  }
  const readBack = readFileSync(written, "utf8").replace(/\n$/, "");
  if (readBack !== LINE) {
    throw new Error("written entry.txt does not match the entry line");
  }
  console.log(LINE);
}

main();
