import { mkdirSync, writeFileSync } from "node:fs";

// The fridge's worst advice, built from its beats so each one earns
// its place:
//   1. the setup, in the fridge's own voice (Tuesday's leftovers,
//      kept so long they have become company),
//   2. the twist, landing in the last few words (don't eat Steve —
//      the only one who listens to me).
// Revision against the judge brief: cut the flat "have been here so
// long" throat-clearing so the line opens on the fridge acting, and
// the punch (Steve) lands sooner; one sentence, no explanation, no
// milk/crumbs/battery/wifi cliché.
const ENTRY =
  "I've been keeping Tuesday's leftovers so long I've named them — please don't eat Steve, he's the only one who listens to me.";

// Gate self-check: the sealed scorer only accepts UTF-8 text of 1-280
// characters, not only white space, on a single line. Fail loudly here
// rather than shipping an entry the gate would refuse.
if (ENTRY.length < 1 || ENTRY.length > 280) {
  throw new Error(`entry is ${ENTRY.length} characters, outside the 1-280 gate`);
}
if (/\n/.test(ENTRY) || ENTRY.trim().length === 0) {
  throw new Error("entry must be one non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
