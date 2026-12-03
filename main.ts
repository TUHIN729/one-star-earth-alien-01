// One-Star Earth: An Alien's Verdict
// Writes a two-sentence one-star review of planet Earth, filed by a
// disappointed alien tourist, to the output path.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const review =
  "The listing promised complimentary oxygen, but the air is 78 percent nitrogen filler and the sunrise is a queue for a window. " +
  "One star: the view is decent, the amenities are a scam, and I will not be rebooking this planet.";

const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, review, "utf8");
