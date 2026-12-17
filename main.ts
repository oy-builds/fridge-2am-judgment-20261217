// The fridge has watched the door open four times tonight.
// Its group-chat verdict is one sentence, written to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// Punchline last: the whole shelf is awake, and even the milk is faking sleep
// to end the visit. Premise (fourth opening, 2 AM) lands in the first words.
const verdict =
  "Fourth opening at 2 AM — even the milk has started pretending to be asleep.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", verdict + "\n", "utf8");
console.log(verdict);
