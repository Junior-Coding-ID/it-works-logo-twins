import { mkdirSync, writeFileSync } from "node:fs";

const entry = "My Mac called Logo.svg and logo.svg twins; Linux CI couldn't find Logo.svg at 10:42.";

if (entry.trim().length === 0) {
  throw new Error("Entry must not be blank.");
}

if (entry.length < 1 || entry.length > 199) {
  throw new Error(`Entry length ${entry.length} is outside the allowed range 1-199.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
