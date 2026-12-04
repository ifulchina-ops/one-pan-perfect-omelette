// One Pan, One Perfect Omelette — R3 resubmit.
//
// Writes one complete omelette recipe to /output/entry.txt: exact
// amounts, numbered steps with times and heat, two variations and
// three tips. R2 ("Golden Masala Omelette") placed #40/2,559
// with score 658933, up from R1 #465/2,135: the masala flavour
// (turmeric, cumin, jammy tomato, coriander) clearly beat the
// crowded Gruyere cluster, and the lid-steam finish kept the top
// fluffy over a golden base. This R3 keeps that proven masala
// angle and improves it where R2 was thin: the butter is foamed
// nutty and gold with mustard seeds popped in it, grated cheddar
// melts under the lid steam, and every step now carries a
// doneness cue a beginner can see (foaming, popping, golden
// edges, no puddle, glossy). The variations stay workable in an
// ordinary kitchen (paneer-pea, coconut-lime). No network, no
// input, no secrets: the recipe is fixed in this file.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised after the first R3 draft: the draft ran 1,186 chars,
// over the 1,000 gate, so wording was tightened line by line
// (prep words kept where a beginner needs them — chili chopped,
// onion diced, tomato deseeded) until the text fit at 997 chars
// with every amount, time and doneness cue intact. The cheddar
// is scattered with half the coriander so it melts evenly under
// the lid instead of clumping in the centre.
const ENTRY = `Golden Masala Cheese Omelette (serves 1)
3 eggs (150g), 1/4 tsp salt, 1 tsp water, 1/4 tsp turmeric, 1/2 tsp cumin, 1 chili chopped, 40g onion diced, 60g tomato deseeded, 30g cheddar, 2 tbsp coriander, 15g butter, 1 tsp oil, 1/2 tsp mustard seeds, 1/8 tsp pepper.
1) Whisk eggs, salt, water, turmeric, cumin 30 sec; rest 5 min (tenderises).
2) 20cm nonstick pan, medium 1 min. Butter+oil 30 sec foaming, nutty, gold; mustard 10 sec popping.
3) Onion 2 min, golden edges. Tomato+chili 1 min jammy, no puddle.
4) Eggs in. Stir small curds 20 sec, smooth flat. Cheddar + half coriander over.
5) Low, lid 30 sec: steam puffs top fluffy, cheese melts, base golden. Off heat rest 1 min. Fold onto warm plate glossy; pepper + coriander.
Variations: (a) Paneer-pea: 40g paneer+30g peas step 4, no cheddar. (b) Coconut-lime: 2 tbsp coconut+1 tsp lime on top.
Tips: 1) Gentle heat stops proteins squeezing out water: never rubbery. 2) Dry tomato: wet filling = soggy eggs. 3) Pull glossy; rest cooks centre.`;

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
