// One-Star Reviews of Planet Earth
// Writes the funniest one-line 1-star review of Planet Earth to /output/entry.txt.
// The review is a fixed, hand-written line: deterministic by design.
import { mkdirSync, writeFileSync } from "node:fs";

const review =
  "One star. This planet is 71% water and somehow none of it is drinkable. False advertising.";

// Gate: the entry must be 1-159 characters, a single line, not only whitespace.
const chars = [...review];
if (chars.length < 1 || chars.length > 159 || review.trim().length === 0) {
  throw new Error(`Review is ${chars.length} characters; must be 1-159.`);
}
if (review.includes("\n") || review.includes("\r")) {
  throw new Error("Review must be a single line.");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review, "utf8");
