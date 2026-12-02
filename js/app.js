/* Page controllers: home, shop, product. */
(function (g) {
  var P = g.CAJUE_PRODUCTS, U = g.CajueUI, WA = g.CajueWA, d = document, page = d.body.dataset.page;
  var $ = function (s) { return d.querySelector(s); };

  function home() {
    if (!P.length) { $("#bento").innerHTML = '<p class="mut">New bags are coming soon.</p>'; $("#hero").hidden = true; $("#colours").hidden = true; $("#edit").closest("section").hidden = true; U.reveal(); return; }
    var h = $("#heroImg"), sw = $("#swatches");
    sw.innerHTML = P.map(function (p, i) { return '<button class="sw" style="--c:' + p.dot + '" data-i="' + i + '" aria-label="' + p.colour + '" aria-pressed="false"></button>'; }).join("");
    function set(i) {
      var p = P[i]; h.style.opacity = .35; h.onload = function () { h.style.opacity = 1; };
      h.src = U.img(p, 0); h.alt = p.name; $("#heroName").textContent = p.name; $("#heroPrice").innerHTML = U.price(p); $("#heroLink").href = U.pUrl(p);
      $("#hero").style.setProperty("--tint", p.tint); [].forEach.call(sw.children, function (b, k) { b.setAttribute("aria-pressed", k === i); });
    }
    sw.addEventListener("click", function (e) { var b = e.target.closest(".sw"); if (b) set(+b.dataset.i); });
    set(0);
    $("#bento").innerHTML = P.map(function (p, i) { return U.card(p, i === 0 ? "feat" : ""); }).join("");
    $("#rail").innerHTML = P.map(function (p) { return '<a class="chip" href="' + U.pUrl(p) + '"><i style="background:' + p.dot + '"></i>' + p.colour + "<small>" + p.finish + "</small></a>"; }).join("");
    var ed = [[2, 3], [0, 2], [4, 1]].filter(function (e) { return P[e[0]] && P[e[0]].images[e[1]]; }); /* built-in catalogue: the approved photo picks */
    if (g.CAJUE_CONFIG.LIVE_SOURCE === "supabase" || ed.length < 3) { /* live data: pick up to 3 gallery photos from whatever products exist */
      var pool = []; P.forEach(function (p, i) { p.images.slice(1).forEach(function (u, k) { pool.push([i, k + 1]); }); });
      ed = [0, 1, 2].map(function (n) { return pool[Math.floor(n * pool.length / 3)]; }).filter(function (v, i, a) { return v && a.indexOf(v) === i; });
    }
    if (!ed.length) $("#edit").closest("section").hidden = true;
    else $("#edit").innerHTML = ed.map(function (e) { var p = P[e[0]]; return '<figure class="reveal"><img src="' + U.img(p, e[1]) + '" width="800" height="1000" loading="lazy" decoding="async" alt="' + p.name + ' gallery photo"></figure>'; }).join("");
    U.reveal();
  }

  function shop() {
    var q = $("#q"), f = $("#f"), s = $("#s"), out = $("#sgrid"), c = $("#count");
    var fin = P.map(function (p) { return p.finish; }).filter(function (v, i, a) { return a.indexOf(v) === i; });
    f.innerHTML = '<option value="all">All bags</option>' + fin.map(function (x) { return '<option>' + x + "</option>"; }).join("");
    q.value = new URLSearchParams(location.search).get("q") || "";
    function draw() {
      var t = q.value.trim().toLowerCase(), l = P.filter(function (p) { return (f.value === "all" || p.finish === f.value) && (!t || (p.name + " " + p.colour + " " + p.finish).toLowerCase().indexOf(t) > -1); });
      if (s.value === "az") l = l.slice().sort(function (a, b) { return a.name.localeCompare(b.name); });
      out.innerHTML = l.length ? l.map(function (p) { return U.card(p); }).join("") : '<p class="mut">No bags match. <button class="link" id="clr">Clear filters</button></p>';
      c.textContent = l.length + " of " + P.length + " bags"; U.reveal(out);
    }
    [q, f, s].forEach(function (e) { e.addEventListener("input", draw); });
    d.addEventListener("click", function (e) { if (e.target.id === "clr") { q.value = ""; f.value = "all"; s.value = "feat"; draw(); } });
    draw();
  }

  function product() {
    var slug = new URLSearchParams(location.search).get("p"), p = P.filter(function (x) { return x.slug === slug; })[0], m = $("#pdp");
    if (!p) { m.innerHTML = '<div class="wrap sec"><h1>We couldn’t find that bag</h1><p><a class="btn" href="shop.html">See all bags</a></p></div>'; return; }
    d.title = p.name + " | studiocajue"; $('meta[name="description"]').content = p.name + ": " + p.lead + " Handmade vegan leather, made to order, ready in 5-7 days.";
    var n = p.images.length;
    m.innerHTML = '<div class="wrap pdp"><div class="gal"><div class="track" id="track">' + p.images.map(function (_, i) { return '<div class="slide"><img ' + (i ? 'data-src="' + U.esc(U.img(p, i)) + '"' : 'src="' + U.esc(U.img(p, 0)) + '" fetchpriority="high"') + ' width="800" height="1000" alt="' + U.esc(p.name) + " photo " + (i + 1) + ' of ' + n + '"></div>'; }).join("") + '</div>' +
      '<div class="dots" id="dots">' + p.images.map(function (_, i) { return '<button data-s="' + i + '" aria-label="Photo ' + (i + 1) + '" aria-current="' + (i === 0) + '"></button>'; }).join("") + '</div></div>' +
      '<div class="info"><nav class="crumb" aria-label="Breadcrumb"><a href="../index.html">Home</a> / <a href="shop.html">Shop</a> / ' + p.colour + '</nav><h1>' + U.esc(p.name) + '</h1><p class="price big">' + U.price(p) + '</p>' +
      '<p class="lead">' + p.lead + "</p>" + p.body.map(function (x) { return "<p>" + x + "</p>"; }).join("") +
      (p.list ? '<ul class="dets">' + p.list.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul>" : "") + (p.end ? '<p class="em">' + p.end + "</p>" : "") +
      '<dl>' + (p.specs || []).map(function (r) { return "<div><dt>" + r[0] + "</dt><dd>" + r[1] + "</dd></div>"; }).join("") + '</dl>' +
      '<div class="buy"><div class="q lg"><button id="qm" aria-label="Fewer">−</button><output id="qv">1</output><button id="qp" aria-label="More">+</button></div>' + (p.soldOut ? '<button class="btn" disabled>Sold out</button>' : '<button class="btn" id="addB" data-add="' + p.id + '" data-qty="1">Add to bag</button>') + '<button class="btn ghost" data-wa="enquiry" data-id="' + p.id + '">Ask on WhatsApp</button></div>' +
      '<p class="mut sm">Made to order, ready in 5-7 days. Delivery time and charges depend on your location and are confirmed with you on WhatsApp before you pay.</p></div></div>' +
      '<section class="sec light"><div class="wrap"><h2>More from the collection</h2><div class="rel">' + P.filter(function (x) { return x !== p; }).map(function (x) { return U.card(x); }).join("") + "</div></div></section>";
    var qty = 1, set = function (v) { qty = Math.min(Math.max(v, 1), g.CAJUE_CONFIG.MAX_QTY); $("#qv").textContent = qty; if ($("#addB")) $("#addB").dataset.qty = qty; };
    $("#qm").onclick = function () { set(qty - 1); }; $("#qp").onclick = function () { set(qty + 1); };
    var tr = $("#track"), slides = tr.children, dots = $("#dots").children;
    var load = function (im) { if (im.dataset.src) { im.src = im.dataset.src; im.removeAttribute("data-src"); } };
    if ("IntersectionObserver" in g) { /* only the visible slide and its direct neighbours load */
      var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) load(e.target.querySelector("img")); }); }, { root: tr, rootMargin: "0px 100% 0px 100%" });
      var ac = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) [].forEach.call(dots, function (b, k) { b.setAttribute("aria-current", slides[k] === e.target); }); }); }, { root: tr, threshold: .6 });
      [].forEach.call(slides, function (s) { io.observe(s); ac.observe(s); });
    } else [].forEach.call(tr.querySelectorAll("img"), load);
    $("#dots").addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) { var s = slides[+b.dataset.s]; load(s.querySelector("img")); tr.scrollTo({ left: s.offsetLeft, behavior: "smooth" }); } });
    U.reveal();
  }
  ({ home: home, shop: shop, product: product })[page]();
})(window);
