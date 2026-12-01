import * as fs from "node:fs";
import * as path from "node:path";

/** Expected number of recipe lines and the max length (chars) of the text and file. */
const EXPECTED_LINES = 8;
const MAX_LENGTH = 1000;

/** The recipe card, one entry per output line. */
const lines: string[] = [
  // Title
  "MISO-BUTTER CORN RAMEN",
  // Broth base and seasonings
  "BOOST: 1 pack miso noodles, 550ml water, 1 Tbsp miso, 1 tsp soy, 1 tsp sesame oil, 1/2 tsp sugar, 1 garlic clove + 3cm ginger, grated.",
  // Protein and vegetables
  "PROTEIN+VEG: 80g ground pork, 80g frozen corn, 60g bean sprouts, 1 spring onion sliced.",
  // Egg prep
  "EGG: 1 egg, boiled 6 min 30 sec, peeled, halved.",
  // Toppings
  "TOPPINGS: 10g butter, 1/2 tsp chili oil, 1/2 tsp sesame seeds, 1 torn nori sheet.",
  // Cooking steps
  "STEPS: 1) Medium-high: fry pork in the sesame oil 3 min till crisp-edged; add garlic, ginger, corn, 30 sec. 2) Add water, boil; noodles and sprouts in, simmer medium 3 min, loosening often. 3) Off heat, stir in packet, miso (never boil it), soy, sugar, 20 sec till glossy. 4) Warm bowl: egg on top, butter melting on it, onion, nori, chili oil, seeds.",
  // Variations
  "VARIATIONS: 1) Spicy: +1 tsp gochujang, no butter. 2) Creamy: swap 150ml water for milk, add a cheese slice.",
  // Tips
  "TIPS: 1) Undercook noodles 30 sec; they finish in the broth. 2) Miso off the boil, or its aroma dies. 3) Sprouts late, bowl eaten at once: nothing goes soggy.",
];

// --- Sanity checks on the data ---
if (lines.length !== EXPECTED_LINES) {
  throw new Error(`expected ${EXPECTED_LINES} lines, got ${lines.length}`);
}
lines.forEach((line, i) => {
  if (line.trim().length === 0) throw new Error(`line ${i + 1} is empty`);
  if (/[\r\n]/.test(line)) throw new Error(`line ${i + 1} contains a line break`);
  if (!/^[\x20-\x7e]*$/.test(line)) throw new Error(`line ${i + 1} has non-printable-ASCII chars`);
});

const text = lines.join("\n");
if (text.length < 1 || text.length > MAX_LENGTH) {
  throw new Error(`text length ${text.length} out of range 1..${MAX_LENGTH}`);
}
const content = text + "\n";
if (content.length > MAX_LENGTH) {
  throw new Error(`file length ${content.length} exceeds ${MAX_LENGTH}`);
}

// --- Write the output file ---

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });
const outFile = path.join(outDir, "entry.txt");
fs.writeFileSync(outFile, content, "utf8");
console.log(`wrote ${fs.statSync(outFile).size} bytes to ${outFile}`);
