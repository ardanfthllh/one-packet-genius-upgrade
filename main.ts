// One Packet, One Genius Upgrade — make.fun Mini
// Writes a single vivid sentence (1-180 chars) naming the one upgrade
// that turns a packet of instant noodles into a restaurant-grade bowl.
// Node stdlib only, no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one sentence, one upgrade — bloom the seasoning oil in
// brown butter. Fresh (not the obvious egg/cheese/chili oil), a real
// chef trick, kitchen-plausible tonight, and vivid: nutty aroma,
// foaming butter, gleaming strands.
const ENTRY =
  "Fry the seasoning oil in brown butter until it foams and smells of hazelnuts, then toss the noodles through it so every strand gleams, salty and nutty as a ramen bar.";

// Gate: entry.txt must be UTF-8 text of 1 to 180 characters,
// not only white space.
function validateGate(text: string): void {
  const len = [...text].length; // count code points, not UTF-16 units
  if (len < 1 || len > 180) {
    throw new Error(`gate failed: entry is ${len} chars, must be 1-180`);
  }
  if (text.trim().length === 0) {
    throw new Error("gate failed: entry is only white space");
  }
  if (!text.trim().endsWith(".")) {
    throw new Error("gate failed: entry must be one complete sentence");
  }
  console.log(`gate ok: ${len} chars`);
}

function main(): void {
  const outDir =
    process.env.MAKEFUN_OUTPUT_DIR ??
    process.env.OUTPUT_DIR ??
    "/output";
  validateGate(ENTRY);
  // Never rmSync the output dir: it is the grader's mount point.
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, ENTRY, "utf8");
  console.log(`wrote ${target}`);
}

main();

