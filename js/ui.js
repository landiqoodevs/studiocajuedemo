/* Shared UI: header, footer, bag drawer, search, WhatsApp preview dialog, product card. */
(function (g) {
  var C = g.CAJUE_CONFIG, P = g.CAJUE_PRODUCTS, Cart = g.CajueCart, WA = g.CajueWA, d = document;
  var root = d.body.dataset.root || "./";
  var $ = function (s, r) { return (r || d).querySelector(s); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  function img(p, i) { var f = p.images[i]; if (!f) return ""; if (/^https?:/.test(f)) return f; var b = C.IMAGE_BASE; if (!/^https?:/.test(b)) b = root + b; return b + f; }
  var pUrl = function (p) { return root + "pages/product.html?p=" + p.slug; };
  var price = function (p) { return (p.was ? '<s><span class="vh">Was </span>' + WA.money(p.was) + '</s> ' : '') + '<span class="now"><span class="vh">Now </span>' + WA.money(p.price) + "</span>"; };

  function card(p, cls) {
    return '<article class="card reveal ' + (cls || "") + '"><a class="tile" href="' + pUrl(p) + '" data-alt="' + esc(img(p, 1)) + '" aria-label="View ' + esc(p.name) + '">' +
      '<img src="' + esc(img(p, 0)) + '" width="800" height="1000" loading="lazy" decoding="async" alt="' + esc(p.name) + '"><span class="tag">' + p.colour + "</span></a>" +
      '<div class="meta"><h3><a href="' + pUrl(p) + '">' + esc(p.name) + '</a></h3><p class="price">' + price(p) + '</p><div class="row"><a class="link" href="' + pUrl(p) + '">View bag</a>' + (p.soldOut ? '<button class="btn sm" disabled>Sold out</button>' : '<button class="btn sm" data-add="' + p.id + '">Add to bag</button>') + '</div></div></article>';
  }

  function barText() { var A = (g.CAJUE_ANN || [])[0]; if (!A) return "<span>Made to order · ready in " + C.LEAD_TIME + " · order on WhatsApp</span>";
    return "<span>" + esc(A.title) + ": " + esc(A.message) + (A.link_url && /^https?:/i.test(A.link_url) ? ' <a href="' + esc(A.link_url) + '" target="_blank" rel="noopener"><u>' + esc(A.link_label || "Learn more") + "</u></a>" : "") + "</span>"; }
  function shell() {
    d.body.insertAdjacentHTML("afterbegin",
      '<a class="skip" href="#main">Skip to content</a><div class="bar">' + barText() + (C.DEMO_MODE ? '<span class="demo">Preview mode</span>' : "") + "</div>" +
      '<header class="hd"><div class="wrap hd-in"><a class="brand" href="' + root + 'index.html"><img src="' + root + 'assets/images/logo/logo.webp" width="32" height="24" alt=""><span>studiocajue</span></a>' +
      '<nav class="menu" id="menu" aria-label="Main"><a href="' + root + 'pages/shop.html">Shop</a><a href="' + root + 'index.html#colours">Colours</a><a href="' + root + 'index.html#how">How to order</a><a href="' + root + 'index.html#about">About</a><a href="' + root + 'index.html#faq">Good to know</a></nav>' +
      '<div class="tools"><button class="ib" id="sBtn" aria-label="Search"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg></button><button class="ib" id="bBtn" aria-label="Open bag">Bag <b id="cnt">0</b></button><button class="ib burger" id="mBtn" aria-label="Menu" aria-expanded="false" aria-controls="menu"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button></div></div></header>');
    d.body.insertAdjacentHTML("beforeend",
      '<footer class="ft"><div class="wrap"><div><b class="serif">studiocajue</b><p>Handmade vegan leather bags. Made to order, ready in ' + C.LEAD_TIME + '.</p></div>' +
      '<div><a href="' + root + 'pages/shop.html">Shop</a><a href="' + root + 'index.html#how">How to order</a><a href="' + root + 'index.html#faq">Good to know</a></div>' +
      '<div><a href="' + C.INSTAGRAM + '" target="_blank" rel="noopener">Instagram</a><a href="mailto:' + C.EMAIL + '">' + C.EMAIL + '</a><button class="link" data-wa="support">Chat on WhatsApp</button></div></div><p class="wrap fine">© 2026 studiocajue · Website redesign concept</p></footer>' +
      '<div class="ov" id="ov" data-close></div><aside class="dr" id="dr" aria-label="Your bag" aria-hidden="true"><div class="dh"><h2>Your bag</h2><button class="ib" id="cl" data-close aria-label="Close bag">Close</button></div><div class="li" id="li"></div><div class="df" id="df"></div></aside>' +
      '<button class="bagbar" id="bagbar" hidden></button>' +
      '<dialog id="sd" aria-label="Search"><form method="dialog"><button class="ib x" aria-label="Close search">Close</button></form><input id="sq" type="search" placeholder="Search bags or colours" aria-label="Search bags"><ul id="sr"></ul></dialog>' +
      '<dialog id="pv" aria-labelledby="pvT"><form method="dialog"><button class="ib x" aria-label="Close preview">Close</button></form><h2 id="pvT">WhatsApp message preview</h2>' +
      '<p class="mut" id="pvN"></p><pre id="pvMsg" class="bubble"></pre><div class="row"><button class="btn" id="pvCopy">Copy message</button><a class="btn ghost" id="pvTest" target="_blank" rel="noopener" hidden>Open test chat</a></div></dialog>');
  }

  /* WhatsApp hand-off. Demo: preview only. Live: opens WhatsApp (customer still presses Send). */
  function handoff(msg) {
    var t = WA.target();
    if (t.mode === "live") { g.open(WA.url(t.number, msg), "_blank", "noopener"); return; }
    $("#pvMsg").textContent = msg;
    $("#pvN").textContent = "Demo mode: this is exactly what the customer’s WhatsApp would be prefilled with. Nothing was sent, and the business number was not contacted.";
    var a = $("#pvTest"); if (t.number) { a.hidden = false; a.href = WA.url(t.number, msg); } else a.hidden = true;
    $("#pvCopy").textContent = "Copy message";
    $("#pv").showModal();
  }

  function renderCart() {
    var L = Cart.lines(), n = Cart.count();
    $("#cnt").textContent = n;
    var bb = $("#bagbar"); bb.hidden = !n; bb.innerHTML = "View bag · " + n + " · " + WA.money(Cart.subtotal());
    $("#li").innerHTML = L.length ? L.map(function (l) {
      return '<div class="it"><img src="' + esc(img(l.p, 0)) + '" width="64" height="80" alt=""><div><b>' + esc(l.p.name) + "</b><small>" + WA.money(l.p.price) + ' each</small><div class="q"><button data-qd="-1" data-id="' + l.p.id + '" aria-label="Fewer ' + esc(l.p.name) + '">−</button><output>' + l.q + '</output><button data-qd="1" data-id="' + l.p.id + '" aria-label="More ' + esc(l.p.name) + '">+</button></div></div><div class="end"><b>' + WA.money(l.total) + '</b><button class="link" data-rm="' + l.p.id + '">Remove</button></div></div>';
    }).join("") : '<p class="mut">Your bag is empty. Pick a bag to start your order.</p>';
    $("#df").innerHTML = L.length ? '<div class="sub"><span>Subtotal</span><b>' + WA.money(Cart.subtotal()) + '</b></div><p class="mut sm">Made to order, ready in ' + C.LEAD_TIME + '. Delivery and UPI payment are confirmed with you on WhatsApp.</p><button class="btn" data-wa="cart">Proceed to WhatsApp</button><button class="btn ghost" data-close>Continue shopping</button>' : '<a class="btn" href="' + root + 'pages/shop.html">Shop the collection</a>';
  }
  function drawer(on) {
    $("#dr").classList.toggle("on", on); $("#ov").classList.toggle("on", on); $("#dr").setAttribute("aria-hidden", !on);
    d.documentElement.style.overflow = on ? "hidden" : ""; if (on) $("#cl").focus(); else $("#bBtn").focus({ preventScroll: true });
  }

  function reveal(scope) {
    var els = (scope || d).querySelectorAll(".reveal:not(.in)");
    if (!("IntersectionObserver" in g)) { [].forEach.call(els, function (e) { e.classList.add("in"); }); return; }
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }); }, { threshold: .1 });
    [].forEach.call(els, function (e) { io.observe(e); });
  }

  function bind() {
    d.addEventListener("click", function (e) {
      var t = e.target.closest("[data-add],[data-qd],[data-rm],[data-wa],[data-close],#bBtn,#bagbar,#sBtn,#mBtn,#pvCopy,.menu a");
      if (!t) return;
      if (t.dataset.add) { Cart.add(+t.dataset.add, +t.dataset.qty || 1); drawer(true); }
      else if (t.dataset.qd) { var l = Cart.lines().filter(function (x) { return x.p.id === +t.dataset.id; })[0]; if (l) Cart.setQty(l.p.id, l.q + +t.dataset.qd); }
      else if (t.dataset.rm) Cart.remove(+t.dataset.rm);
      else if (t.dataset.wa) { var w = t.dataset.wa; if (w === "cart" && Cart.count()) handoff(WA.order(Cart.lines())); else if (w === "enquiry") handoff(WA.enquiry(P.filter(function (p) { return p.id === +t.dataset.id; })[0])); else if (w === "support") handoff(WA.support()); }
      else if (t.hasAttribute("data-close")) drawer(false);
      else if (t.id === "bBtn" || t.id === "bagbar") drawer(true);
      else if (t.id === "sBtn") { $("#sd").showModal(); $("#sq").focus(); }
      else if (t.id === "mBtn") { var o = d.body.classList.toggle("menu-open"); t.setAttribute("aria-expanded", o); }
      else if (t.id === "pvCopy") { (navigator.clipboard ? navigator.clipboard.writeText($("#pvMsg").textContent) : Promise.reject()).then(function () { t.textContent = "Copied"; }, function () { t.textContent = "Select the text and copy"; }); }
      else if (t.matches(".menu a")) { d.body.classList.remove("menu-open"); $("#mBtn").setAttribute("aria-expanded", "false"); }
    });
    d.addEventListener("keydown", function (e) { if (e.key === "Escape") drawer(false); });
    /* hover: second photo loads only on first hover */
    d.addEventListener("mouseover", function (e) { var t = e.target.closest(".tile[data-alt]"); if (!t || !t.dataset.alt) return; var i = t.querySelector("img"); if (!i.dataset.o) i.dataset.o = i.src; i.src = t.dataset.alt; });
    d.addEventListener("mouseout", function (e) { var t = e.target.closest(".tile[data-alt]"); if (t && !t.contains(e.relatedTarget)) { var i = t.querySelector("img"); if (i.dataset.o) i.src = i.dataset.o; } });
    $("#sq").addEventListener("input", function () {
      var q = this.value.trim().toLowerCase(), r = q ? P.filter(function (p) { return (p.name + " " + p.colour + " " + p.finish).toLowerCase().indexOf(q) > -1; }) : [];
      $("#sr").innerHTML = r.length ? r.map(function (p) { return '<li><a href="' + pUrl(p) + '">' + esc(p.name) + "<small>" + p.finish + " · " + WA.money(p.price) + "</small></a></li>"; }).join("") : (q ? '<li class="mut">No bags match “' + esc(q) + '”.</li>' : "");
    });
    [].forEach.call(d.querySelectorAll("[data-news]"), function (f) {
      f.addEventListener("submit", function (e) {
        e.preventDefault(); var v = f.elements[0].value.trim(), m = f.querySelector(".msg"), ph = v.replace(/[\s\-().]/g, "");
        var ok = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v) || /^\+?\d{10,14}$/.test(ph);
        m.className = "msg " + (ok ? "ok" : "err"); m.textContent = ok ? "Thanks. This is a demo form, so nothing was saved." : "Enter a valid email or WhatsApp number (10-14 digits).";
        if (ok) f.reset();
      });
    });
  }

  shell(); Cart.onChange(renderCart); renderCart(); bind(); reveal();
  g.CajueUI = { card: card, img: img, pUrl: pUrl, price: price, reveal: reveal, esc: esc };
})(window);
