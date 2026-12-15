import { mkdirSync, writeFileSync } from "node:fs";

// The fridge keeps the count its owner hopes nobody kept: two spoonfuls,
// one guilty pause, and a hallway checked for witnesses at 3 a.m.
const line =
  "I counted: two spoonfuls of frosting, one guilty pause, then you checked the hallway like the cake might report you.";

if (line.length < 1 || line.length > 160) {
  throw new Error(`entry must be 1-160 characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
