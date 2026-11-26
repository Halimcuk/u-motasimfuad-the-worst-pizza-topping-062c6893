import { mkdirSync, writeFileSync } from "node:fs";

// Writes exactly one funny line to /output/entry.txt.

const line = "Try our chef's special: rain-aged wet cardboard, drizzled with regret and finished with a confident sprinkle of homework.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
