import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// One-Pound Banana Cake: a pound of each of the five — flour, butter,
// sugar, eggs and very ripe bananas — so the recipe is perfectly
// balanced and impossible to mis-measure. Creaming the butter and sugar
// pale gives the rise; black-spotted bananas and a spoon of lemon juice
// keep the crumb moist and the banana flavour loud.
const RECIPE = [
  "One-Pound Banana Cake",
  "Flour 1 lb (454 g); butter 1 lb (454 g), softened; sugar 1 lb (454 g); eggs 1 lb (454 g), about 9 large; very ripe bananas 1 lb (454 g), about 3 large, mashed.",
  "Heat oven to 180C (350F). Butter and line a 23 cm round tin. Cream butter and sugar 4 min until pale. Beat in eggs one at a time, then the bananas. Fold in the flour in two goes.",
  "Bake 55-60 min until a skewer comes out clean and the top springs back. Cool 15 min in the tin, then turn out.",
  "Variations: 1) Walnut-cinnamon: fold in 100 g chopped walnuts and 1 tsp cinnamon. 2) Chocolate swirl: marble through 100 g melted dark chocolate.",
  "Tips: 1) Moist crumb: black-spotted bananas, and stop mixing once the flour disappears. 2) Even rise: room-temperature eggs and butter, and do not open the oven before 45 min. 3) Banana flavour: mash the bananas with 1 tbsp lemon juice and a pinch of salt to sharpen the fruit.",
].join("\n");

const OUT_DIR = "/output";
const OUT_PATH = `${OUT_DIR}/entry.txt`;

// The gate: /output/entry.txt must be UTF-8 text of 1-1000 characters,
// not only whitespace. Fail loudly instead of writing a bad entry.
const text = RECIPE.trim();
if (text.length < 1 || text.length > 1000 || text.trim().length === 0) {
  throw new Error(
    `entry failed the gate: ${text.length} characters (must be 1-1000, non-blank)`,
  );
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_PATH, text, "utf8");

// Read-back self-check (revision): prove the file on disk is byte-for-byte
// the gated text, so a silent write failure can never ship a wrong entry.
if (readFileSync(OUT_PATH, "utf8") !== text) {
  throw new Error("entry failed the gate: /output/entry.txt does not match");
}
