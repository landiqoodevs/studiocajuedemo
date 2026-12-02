/* Cart logic: no DOM. Persists to localStorage (demo only: nothing is sent anywhere). */
(function (g) {
  var C = g.CAJUE_CONFIG, KEY = "cajue-demo-cart-v1", items = [], subs = [];
  var find = function (id) { return (g.CAJUE_PRODUCTS || []).filter(function (p) { return p.id === id && !p.soldOut; })[0]; };
  var clamp = function (q) { return Math.min(Math.max(q, 0), C.MAX_QTY); };
  var ok = function (q) { return typeof q === "number" && isFinite(q) && Math.floor(q) === q; };
  function load() {
    try {
      var a = JSON.parse(g.localStorage.getItem(KEY));
      if (Array.isArray(a)) items = a.filter(function (i) { return i && find(i.id) && ok(i.q) && i.q > 0; }).map(function (i) { return { id: i.id, q: clamp(i.q) }; });
    } catch (e) { items = []; }
  }
  function commit() { try { g.localStorage.setItem(KEY, JSON.stringify(items)); } catch (e) {} subs.forEach(function (f) { f(); }); }
  var Cart = {
    add: function (id, q) { q = q === undefined ? 1 : q; if (!find(id) || !ok(q) || q < 1) return false; var it = items.filter(function (i) { return i.id === id; })[0]; if (it) it.q = clamp(it.q + q); else items.push({ id: id, q: clamp(q) }); commit(); return true; },
    setQty: function (id, q) { if (!ok(q)) return false; var i = items.map(function (x) { return x.id; }).indexOf(id); if (i < 0) return false; if (q < 1) items.splice(i, 1); else items[i].q = clamp(q); commit(); return true; },
    remove: function (id) { items = items.filter(function (i) { return i.id !== id; }); commit(); },
    clear: function () { items = []; commit(); },
    lines: function () { return items.map(function (i) { var p = find(i.id); return { p: p, q: i.q, total: p.price * i.q }; }); },
    count: function () { return items.reduce(function (n, i) { return n + i.q; }, 0); },
    subtotal: function () { return Cart.lines().reduce(function (s, l) { return s + l.total; }, 0); },
    onChange: function (f) { subs.push(f); },
    reload: load
  };
  load();
  g.CajueCart = Cart;
  if (typeof module !== "undefined") module.exports = Cart;
})(typeof window !== "undefined" ? window : globalThis);
