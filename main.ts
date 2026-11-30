import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "My last commit said 'definitely fixed this' and the build is still red at midnight — so the tests aren't broken, my certainty is.";

if (!entry || entry.length > 180) {
  throw new Error("entry must be 1-180 characters and non-empty");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");