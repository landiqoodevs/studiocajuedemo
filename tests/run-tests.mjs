// Logic tests for cart + WhatsApp. Run: node tests/run-tests.mjs
import fs from "node:fs"; import vm from "node:vm"; import assert from "node:assert";
const store = {}; const g = { localStorage: { getItem: k => store[k] ?? null, setItem: (k, v) => { store[k] = v; } } };
g.window = g; g.globalThis = g; vm.createContext(g);
for (const f of ["config", "products", "cart", "whatsapp"]) vm.runInContext(fs.readFileSync(new URL(`../js/${f}.js`, import.meta.url), "utf8"), g);
const { CajueCart: C, CajueWA: W, CAJUE_CONFIG: cfg, CAJUE_PRODUCTS: P } = g; let n = 0;
const t = (name, fn) => { fn(); n++; console.log("ok  " + name); };
t("5 products, all priced 2999", () => { assert.equal(P.length, 5); assert(P.every(p => p.price === 2999 && p.was === 4499)); });
t("slugs/ids unique", () => { assert.equal(new Set(P.map(p => p.slug)).size, 5); assert.equal(new Set(P.map(p => p.id)).size, 5); });
t("add / merge / count / subtotal", () => { C.add(1); C.add(1, 2); C.add(3); assert.equal(C.count(), 4); assert.equal(C.subtotal(), 4 * 2999); });
t("invalid quantities rejected", () => { for (const q of [0, -1, 1.5, NaN, "2", null]) assert.equal(C.add(1, q), false); assert.equal(C.count(), 4); assert.equal(C.add(99), false); });
t("max quantity clamp", () => { C.add(1, 50); assert.equal(C.lines().find(l => l.p.id === 1).q, cfg.MAX_QTY); });
t("decrease to zero removes", () => { C.setQty(1, 0); assert(!C.lines().some(l => l.p.id === 1)); });
t("persistence reload", () => { C.reload(); assert.equal(C.count(), 1); });
t("corrupt storage is safe", () => { store["cajue-demo-cart-v1"] = "{bad"; C.reload(); assert.equal(C.count(), 0); store["cajue-demo-cart-v1"] = JSON.stringify([{ id: 1, q: 2 }, { id: 77, q: 1 }, { id: 2, q: -3 }]); C.reload(); assert.equal(C.count(), 2); });
t("remove & clear", () => { C.remove(1); assert.equal(C.count(), 0); C.add(2); C.clear(); assert.equal(C.count(), 0); });
t("order message is dynamic and correct", () => {
  C.add(1, 2); C.add(3); const m = W.order(C.lines());
  assert(m.startsWith("Hello Studio Cajue! I'd like to order:\n\n1. The Cherry Kiss Bag\n   Quantity: 2\n   Price: ₹2,999\n   Total: ₹5,998"));
  assert(m.includes("2. The Wild Kiss Bag\n   Quantity: 1") && m.includes("Order Subtotal: ₹8,997") && m.endsWith("next steps for my order?"));
});
t("wa.me URL round-trips through encoding", () => { const m = W.order(C.lines()), u = W.url("919999999999", m); assert(u.startsWith("https://wa.me/919999999999?text=")); assert.equal(decodeURIComponent(u.split("?text=")[1]), m); assert(!/[\n ]/.test(u)); });
t("DEMO_MODE default is on and never targets the real number", () => { assert.equal(cfg.DEMO_MODE, true); assert.equal(W.target().number, ""); cfg.WHATSAPP_TEST = "911111111111"; assert.equal(W.target().number, "911111111111"); assert.notEqual(W.target().number, cfg.WHATSAPP_LIVE); });
t("live mode targets the live number", () => { cfg.DEMO_MODE = false; assert.deepEqual({ ...W.target() }, { mode: "live", number: cfg.WHATSAPP_LIVE }); });
t("no unsupported claims in catalogue", () => { const s = JSON.stringify(P).toLowerCase(); for (const w of ["limited", "bestseller", "best seller", "review", "guarantee", "in stock"]) assert(!s.includes(w), w); });
console.log(`\n${n} tests passed`);
