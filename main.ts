import { mkdirSync, writeFileSync } from "node:fs";

// Lost things turn up when you stop looking — check the jacket.
const entryLine =
  "You will find what you lost the moment you stop looking — probably in the jacket you already checked twice.";

const targets = ["/output/entry.txt", "output/entry.txt"];

for (const dest of targets) {
  const dir = dest.slice(0, dest.lastIndexOf("/")) || ".";
  mkdirSync(dir, { recursive: true });
  writeFileSync(dest, entryLine + "\n", "utf8");
}

console.log(entryLine);
console.log(`Saved the fortune to ${targets.length} places, ${entryLine.length} characters long.`);
