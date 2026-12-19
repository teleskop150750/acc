import { lessons } from "../src/entities/lesson/model/lessons.ts";
import { readFileSync } from "node:fs";

const phrases = JSON.parse(
  readFileSync(new URL("../src/shared/lib/audio/phrases.json", import.meta.url), "utf8"),
);
process.stdout.write(JSON.stringify({ lessons, phrases }));
