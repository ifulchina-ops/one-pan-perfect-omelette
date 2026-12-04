// One Pan, One Perfect Omelette — R2 resubmit.
//
// Writes one complete omelette recipe to /output/entry.txt: exact
// amounts, numbered steps with times and heat, two variations and
// three tips. R1 ("Golden Base, Steam-Fluffed Top", Gruyere and
// chive) placed #465/2,135: the lid-steam technique was sound,
// but the main flavour sat in the field's most crowded cluster
// (Gruyere, brown butter and chive titles dominate the board).
// This R2 keeps the proven technique — a deep golden base with
// a 30-second lid-steam finish — and moves the flavour to a
// golden masala: turmeric and cumin in the eggs, onion and
// tomato cooked jammy and dry, coriander scattered over. The
// variations (paneer-pea, coconut-mustard) stay workable in an
// ordinary kitchen. No network, no input, no secrets: the
// recipe is fixed in this file.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised after the first draft: every extra now carries an
// exact amount (pepper included), the pan is named nonstick so
// a beginner grabs the right one, and the tomato is deseeded
// so step 2 can honestly reach "pan dry" in 1 minute.
const ENTRY = `Golden Masala Omelette (serves 1)
3 large eggs (150g), 1/4 tsp salt, 1/4 tsp turmeric, 1/2 tsp cumin, 1 small green chili chopped, 2 tbsp coriander chopped, 40g onion diced, 60g tomato deseeded+diced, 15g butter, 1 tsp oil, 1/8 tsp pepper.
1) Whisk eggs, salt, turmeric, cumin 30 sec; rest 5 min (salt tenderises).
2) 20cm nonstick pan, medium heat 1 min. Butter+oil; onion 2 min till soft, golden edges. Tomato+chili 1 min till jammy, pan dry.
3) Eggs in. Stir small curds 20 sec, smooth flat. Coriander over.
4) Low heat, lid on 30 sec: steam puffs top fluffy, base sets deep golden.
5) Off heat, rest 1 min. Fold onto warm plate while glossy; pepper, more coriander.
Variations: (a) Paneer-pea: 40g paneer + 30g peas at step 3. (b) Coconut-mustard: 1/2 tsp mustard seeds crackled in butter at step 2; 2 tbsp coconut on top.
Tips: 1) Gentle heat stops proteins squeezing out water, so never rubbery. 2) Cook tomato dry: wet filling makes eggs soggy. 3) Pull while glossy; rest cooks centre.`;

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
