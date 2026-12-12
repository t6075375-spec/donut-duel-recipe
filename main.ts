// Donut Duel: Recipes Go Head to Head
// A tiny Node 22 program: it validates one donut recipe
// and writes it where the grader looks for entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The recipe I would bet on: a soft potato-flour-free
// brioche-style dough, a long cold-friendly proof, a
// precise fry, and a brown-butter glaze that sets
// shiny instead of soaking in. Exact grams,
// times and temperatures so a beginner can repeat it.
const RECIPE = [
  "Brown-Butter Glazed Donuts (12)",
  "Dough: 500g bread flour, 60g sugar, 7g instant yeast,",
  "8g salt, 240ml warm milk (40C), 2 eggs, 60g soft butter.",
  "Mix flour, sugar, yeast, salt, milk, eggs; knead 5 min,",
  "add butter, knead 5 more until smooth and elastic.",
  "Proof covered 60-75 min until doubled. Roll 1.5cm thick,",
  "cut 8cm rings with 3cm holes. Proof on floured parchment",
  "30 min until puffy and a fingertip dent springs back slow.",
  "Fry in neutral oil at 175C, 60-75 seconds per side,",
  "until deep golden. Drain on a rack 2 min.",
  "Glaze: brown 80g butter until nutty, whisk in 200g icing",
  "sugar, 3 tbsp milk, 1 tsp vanilla, pinch of salt.",
  "Dip warm donuts once, let set 10 min. Eat same day.",
].join("\n");

const LIMIT = 1000;

function validate(text: string): void {
  if (!text.trim()) throw new Error("recipe must not be blank");
  if (text.length > LIMIT) {
    throw new Error(`recipe is ${text.length} chars, limit ${LIMIT}`);
  }
  for (const need of ["500g", "175C", "Glaze"]) {
    if (!text.includes(need)) throw new Error(`recipe missing ${need}`);
  }
}

function outputDir(): string {
  const env = process.env.MAKEFUN_OUTPUT_DIR;
  if (env) return env;
  try {
    mkdirSync("/output", { recursive: true });
    return "/output";
  } catch {
    return join(process.cwd(), "out");
  }
}

validate(RECIPE);
const dir = outputDir();
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), RECIPE, "utf8");
if (dir !== "/output") {
  try {
    mkdirSync("/output", { recursive: true });
    writeFileSync("/output/entry.txt", RECIPE, "utf8");
  } catch {
    // The primary directory already holds the entry.
  }
}
console.log(RECIPE);
console.log(`recipe written: ${RECIPE.length}/${LIMIT} characters`);
