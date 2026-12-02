/* Optional live data from Supabase (published products, active announcement, store settings).
   Runs BEFORE the storefront scripts. Anything that fails -> the built-in catalogue in products.js is used, so the site never breaks.
   Uses only the public "anon" key via plain fetch (no library). Row Level Security guarantees visitors can read published content only. */
(function (g, d) {
  var C = g.CAJUE_CONFIG, me = d.currentScript, root = d.body.dataset.root || "./", FALLBACK = g.CAJUE_PRODUCTS, KEY = "cajue-live-cache-v1";
  var next = (me.dataset.next || "").split(",");
  function boot() { next.forEach(function (n) { var s = d.createElement("script"); s.src = root + "js/" + n + ".js"; s.async = false; d.head.appendChild(s); }); }
  if (!C.SUPABASE_URL || !C.SUPABASE_ANON_KEY) return boot();           // not configured: exactly the previous behaviour

  var base = C.SUPABASE_URL.replace(/\/$/, ""), H = { apikey: C.SUPABASE_ANON_KEY, Authorization: "Bearer " + C.SUPABASE_ANON_KEY };
  var COLORS = [[/cherry|burgundy|wine|red/i, "#7a1230", "#6b1428"], [/midnight|black/i, "#111", "#4a1a2e"], [/wild|leopard/i, "radial-gradient(circle at 30% 30%,#d9a45a,#7a4a1c 60%,#2a1608)", "#5a3a1c"], [/brunette|chocolate/i, "#4a2218", "#3b1f17"], [/mocha|caramel|tan|brown/i, "#b8570f", "#7a3b12"], [/cream|ivory|white|nude|beige/i, "#e8dccd", "#5b4a3a"], [/pink|rose/i, "#c9788f", "#6b2a40"], [/green|olive/i, "#4a6b4f", "#24382a"], [/blue|navy/i, "#2d4a7a", "#16233d"]];
  var SYM = { INR: "₹", USD: "$", EUR: "€", GBP: "£" };
  function get(path, ms) {
    var c = new AbortController(), t = setTimeout(function () { c.abort(); }, ms);
    return fetch(base + "/rest/v1/" + path, { headers: H, signal: c.signal }).then(function (r) { clearTimeout(t); if (!r.ok) throw new Error(r.status); return r.json(); });
  }
  function fetchAll(ms) {
    return Promise.all([
      get("products?select=id,slug,name,short_description,description,price,sale_price,availability,sort_order,collections(name),product_images(path,alt_text,sort_order,is_cover)&status=eq.published&order=sort_order.asc,updated_at.desc", ms),
      get("announcements?select=title,message,link_url,link_label&order=created_at.desc&limit=1", ms).catch(function () { return []; }),
      get("store_settings?select=*&id=eq.1", ms).catch(function () { return []; })
    ]).then(function (r) { var out = { products: r[0], ann: r[1], settings: r[2][0] || null, at: Date.now() }; try { localStorage.setItem(KEY, JSON.stringify(out)); } catch (e) {} return out; });
  }
  function adapt(rows) {
    return rows.map(function (r) {
      var fb = FALLBACK.filter(function (p) { return p.slug === r.slug; })[0] || {};           // keep specs / features / 3D model of a bag that already exists on the site
      var imgs = (r.product_images || []).slice().sort(function (a, b) { return (b.is_cover - a.is_cover) || (a.sort_order - b.sort_order); });
      var urls = imgs.map(function (i) { return base + "/storage/v1/object/public/" + (C.BUCKET || "product-images") + "/" + i.path; });
      var col = COLORS.filter(function (c) { return c[0].test(r.name); })[0] || [0, "#8a7d70", "#3a2a30"];
      var colour = r.name.replace(/^the\s+/i, "").replace(/\s+bag$/i, "").replace(/\s+kiss$/i, "") || r.name;
      var body = (r.description || r.short_description || "").split(/\n{1,}/).map(function (s) { return s.trim(); }).filter(Boolean);
      var sale = r.sale_price != null && Number(r.sale_price) < Number(r.price);
      return { id: parseInt(String(r.id).replace(/-/g, "").slice(0, 8), 16), slug: r.slug, name: r.name, colour: colour, finish: (r.collections && r.collections.name) || "All bags",
        price: sale ? Number(r.sale_price) : Number(r.price), was: sale ? Number(r.price) : null, soldOut: r.availability === "sold_out", tint: col[2], dot: col[1],
        images: urls.length ? urls : (fb.images || []), link: urls[0] || fb.link || "", lead: r.short_description || fb.lead || "", body: body.length ? body : (fb.body || []),
        list: fb.list, end: fb.end, specs: fb.specs || [], model3D: fb.model3D || null };
    });
  }
  function apply(data) {
    var live = data && data.products && data.products.length ? adapt(data.products) : null;
    if (live) { g.CAJUE_PRODUCTS = live; C.LIVE_SOURCE = "supabase"; } else if (data && data.products && !C.EMPTY_MEANS_EMPTY) C.LIVE_SOURCE = "fallback-empty";
    else if (data && data.products) { g.CAJUE_PRODUCTS = []; C.LIVE_SOURCE = "supabase"; }
    if (data) {
      g.CAJUE_ANN = data.ann || [];
      var s = data.settings; if (s) { if (s.whatsapp_number) C.WHATSAPP_LIVE = s.whatsapp_number; if (s.instagram_url) C.INSTAGRAM = s.instagram_url; if (s.contact_email) C.EMAIL = s.contact_email; if (SYM[s.currency]) C.CURRENCY = SYM[s.currency]; }
    }
  }
  var cache = null; try { cache = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
  var limit = cache ? 1200 : 3000, done = false;
  Promise.race([fetchAll(limit + 4000), new Promise(function (_, rej) { setTimeout(rej, limit); })])
    .then(function (data) { apply(data); }, function () { apply(cache); })     // slow or failed: last good copy, else built-in catalogue
    .then(function () { done = true; boot(); });
})(window, document);
