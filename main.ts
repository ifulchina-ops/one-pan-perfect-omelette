// One Pan, One Perfect Omelette.
//
// Writes one complete omelette recipe to /output/entry.txt: exact
// amounts, numbered steps with times and heat, two variations and
// three tips. The signature technique is a golden base set over
// medium heat, then a 30-second lid-steam finish on low heat so the
// top puffs fluffy while the underside turns golden. No network, no
// input, no secrets: the recipe is fixed in this file.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `One Pan, One Perfect Omelette (serves 1)
3 large eggs (150g), 1/4 tsp fine salt, 1 tsp water, 15g butter, 30g grated Gruyere, 1 tbsp chives, 1/8 tsp black pepper.
1) Whisk eggs, salt, water 30 sec till smooth; rest 5 min (salt dissolves, eggs turn tender).
2) 20cm nonstick pan, medium heat 1 min (hot, no smoke). Butter in; swirl until foaming, nutty, no brown specks (30 sec).
3) Eggs in. Stir small curds 20 sec, then smooth flat. Scatter cheese.
4) Low heat, lid on 30 sec: steam puffs the top fluffy while the base sets golden.
5) Off heat, rest 1 min. Fold onto a warm plate while the top is still glossy; carryover heat finishes it. Chives, pepper.
Variations: (a) Mushroom-miso: sear 80g mushrooms dry 3 min; 1 tsp miso butter at step 2. (b) Kimchi-cheddar: 40g chopped kimchi, 30g cheddar, sesame on top.
Tips: 1) Gentle heat stops egg proteins squeezing out water, so never rubbery. 2) Pull while glossy; the rest cooks the centre. 3) Warm plate, eat at once: cold plates firm eggs fast.`;

function main(): void {
  // The gate accepts 1 to 1000 characters of UTF-8 text, not only
  // white space; fail loudly instead of ever writing an invalid entry.
  if (ENTRY.length < 1 || ENTRY.length > 1000 || ENTRY.trim() === "") {
    throw new Error(`entry is ${ENTRY.length} chars, must be 1-1000`);
  }
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf-8");
}

main();
