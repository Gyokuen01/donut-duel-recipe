import { mkdirSync, writeFileSync } from "node:fs";

// Donut Duel entry: one complete donut recipe, written to /output/entry.txt.
// The recipe is fixed text: same bytes on every run.
const RECIPE = `Brown-Butter Brioche Donuts with Vanilla-Bean Glaze (makes 12)

Dough: 500g bread flour, 10g instant yeast, 60g caster sugar, 8g fine salt, 2 eggs (100g), 180ml whole milk at 38\u00b0C, 60g soft unsalted butter.
Glaze: 150g icing sugar, 30ml whole milk, 1 tsp vanilla-bean paste, pinch of salt.

1. Whisk flour, yeast, sugar and salt. Add eggs and milk; knead 8 minutes until smooth. Beat in butter a piece at a time; knead 6 minutes more until glossy and stretchy.
2. Cover and prove 60 minutes at 24\u00b0C until doubled in size.
3. Roll to 1.5cm thick on a floured surface. Cut 12 rings with an 8cm cutter and a 3cm hole. Rest 30 minutes until puffy.
4. Fry in sunflower oil at 180\u00b0C, 60 seconds per side, until deep golden; let the oil return to 180\u00b0C between batches. Drain 2 minutes on a wire rack.
5. Whisk the glaze until smooth. Dip each warm donut once and set 10 minutes until the glaze crackles.

Soft inside, crisp outside; the glaze sets thin and never sticky.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
