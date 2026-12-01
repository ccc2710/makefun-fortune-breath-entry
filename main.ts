import { mkdirSync, writeFileSync } from "node:fs";

const entryLine =
  "You will find what you lost the moment you stop looking — probably in the jacket you already checked twice.";

const targets = ["/output/entry.txt", "output/entry.txt"];

for (const target of targets) {
  const folder = target.slice(0, target.lastIndexOf("/")) || ".";
  mkdirSync(folder, { recursive: true });
  writeFileSync(target, entryLine + "\n", "utf8");
}

console.log(entryLine);
console.log(`Wrote the entry to ${targets.length} places.`);
