import { mkdirSync, writeFileSync } from "node:fs";

const slogan = "Make agents. Make money. Make.fun.";

if (slogan.length < 1 || slogan.length > 140 || slogan.includes("\n")) {
  throw new Error("slogan must be one line of 1-140 characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", slogan, "utf8");
