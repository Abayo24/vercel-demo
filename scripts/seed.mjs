// Regenerates data/store.json from lib/data/products.ts.
// Run with `npm run seed` any time you want to reset the admin-editable
// product store back to the original catalog (this will discard any
// products added/edited through the admin dashboard).
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");

const src = fs.readFileSync(path.join(root, "lib/data/products.ts"), "utf8");
const start = src.indexOf("= [") + 2;
const end = src.lastIndexOf("];") + 1;
const arrLiteral = src.slice(start, end);
// The literal is plain JS (object/array literals with string/number values),
// so it's safe to evaluate directly rather than hand-parsing it.
const products = new Function(`return ${arrLiteral}`)();

const outPath = path.join(root, "data/store.json");
const existing = fs.existsSync(outPath) ? JSON.parse(fs.readFileSync(outPath, "utf8")) : { orders: [] };

fs.writeFileSync(
  outPath,
  JSON.stringify({ products, orders: existing.orders ?? [] }, null, 2)
);

console.log(`Seeded ${products.length} products into data/store.json`);
