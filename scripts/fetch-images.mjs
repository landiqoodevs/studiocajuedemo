// Downloads the genuine product photos listed in js/products.js into assets/images/products/.
// Usage (Node 18+):  node scripts/fetch-images.mjs      then set IMAGE_BASE to "assets/images/products/" in js/config.js
import fs from "node:fs"; import vm from "node:vm"; import path from "node:path";
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1")), "..");
const ctx = { globalThis: {} }; ctx.window = ctx.globalThis; vm.createContext(ctx);
for (const f of ["config", "products"]) vm.runInContext(fs.readFileSync(path.join(root, "js", f + ".js"), "utf8"), ctx);
const g = ctx.globalThis, base = "https://studiocajue.com/images/", out = path.join(root, "assets/images/products");
fs.mkdirSync(out, { recursive: true }); const failed = []; let ok = 0;
for (const p of g.CAJUE_PRODUCTS) for (const f of p.images) {
  const name = f.split("?")[0];
  try { const r = await fetch(base + f); if (!r.ok) throw new Error(r.status); fs.writeFileSync(path.join(out, name), Buffer.from(await r.arrayBuffer())); ok++; }
  catch (e) { failed.push(name + " (" + e.message + ")"); }
}
console.log(`Downloaded ${ok}. Failed: ${failed.length}`); failed.forEach(x => console.log(" -", x));
console.log("Optional: convert to WebP (e.g. cwebp -q 80 in.jpg -o out.webp) and update the filenames in js/products.js.");
