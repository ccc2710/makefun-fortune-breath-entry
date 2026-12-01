import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "You will find what you lost the moment you stop looking — probably in the jacket you already checked twice.";

const destinations = ["/output/entry.txt", "output/entry.txt"];

for (const path of destinations) {
  const slash = path.lastIndexOf("/");
  const folder = slash > 0 ? path.slice(0, slash) : ".";
  mkdirSync(folder, { recursive: true });
  writeFileSync(path, `${entry}\n`, "utf8");
}

console.log(entry);
console.log(`Saved ${destinations.length} copies of the fortune (${entry.length} chars).`);
