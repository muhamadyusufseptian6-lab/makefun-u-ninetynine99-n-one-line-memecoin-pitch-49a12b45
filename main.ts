// One-Line Memecoin Pitch — $SOCK
// Writes the entry line to <MAKEFUN_OUTPUT_DIR>/entry.txt.
// Deterministic, stdlib-only, no network, no randomness, no clock.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one sentence, 93 chars, inside the kit gate of 1-160 chars.
// $SOCK is the invented coin; the pitch only works for that name —
// a laundry room's reserve currency whose supply leaks one sock per load.
const LINE: string =
  "$SOCK, the laundry's reserve currency: 11 socks in, 10 out, and the dryer pockets the spread.";

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// Self-check against the kit gate before writing: the sealed scorer
// requires entry.txt to be UTF-8 text of 1 to 160 characters, not only
// whitespace. Fail loudly instead of shipping an invalid entry.
if (LINE.length < 1 || LINE.length > 160 || LINE.trim().length === 0) {
  throw new Error(`entry line violates the 1-160 char gate (${LINE.length} chars)`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be exactly one line");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
