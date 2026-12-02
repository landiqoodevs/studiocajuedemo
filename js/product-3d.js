/* Optional "View in 3D" for product pages. Isolated: nothing loads until the customer clicks the button.
   Library: Google <model-viewer> (built on Three.js). Pinned version, loaded on demand from a CDN.
   To self-host, download that file to assets/vendor/ and change MV_URL. */
(function (g) {
  var MV_URL = "https://cdn.jsdelivr.net/npm/@google/model-viewer@3.5.0/dist/model-viewer.min.js";
  var INIT = "0deg 78deg 110%", TIMEOUT = 30000, d = document;
  var root = d.body.dataset.root || "./", P = g.CAJUE_PRODUCTS || [];
  var slug = new URLSearchParams(location.search).get("p");
  var p = P.filter(function (x) { return x.slug === slug; })[0];
  var lib = null, token = 0;

  function webgl() { try { var c = d.createElement("canvas"); return !!(c.getContext("webgl2") || c.getContext("webgl")); } catch (e) { return false; } }
  function modelUrl() { return root + p.model3D; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  /* Show the button only for a configured, existing, supported model. HEAD request: no body downloaded. */
  function init() {
    if (!p || typeof p.model3D !== "string" || !/\.(glb|gltf)$/i.test(p.model3D) || !webgl() || !d.querySelector(".gal")) return;
    fetch(modelUrl(), { method: "HEAD" }).then(function (r) {
      if (!r.ok || /text\/html/i.test(r.headers.get("content-type") || "")) return;
      var b = d.createElement("button"); b.type = "button"; b.className = "btn ghost sm v3d-btn"; b.textContent = "↻ View in 3D";
      b.setAttribute("aria-label", "View " + p.name + " in 3D"); b.addEventListener("click", function () { open(b); });
      d.querySelector(".gal").appendChild(b);
    }).catch(function () {});
  }

  function loadLib() {
    if (!lib) lib = g.customElements.get("model-viewer") ? Promise.resolve() : import(MV_URL).catch(function (e) { lib = null; throw e; });
    return lib;
  }

  function open(btn) {
    var my = ++token, mv = null, timer, el = d.createElement("dialog");
    el.className = "v3d"; el.setAttribute("aria-label", "3D view of " + p.name); el.dataset.product = p.slug;
    el.innerHTML = '<div class="v3d-top"><b>' + esc(p.name) + '</b><button type="button" class="v3d-i" data-a="x" aria-label="Close 3D view">✕</button></div>' +
      '<div class="v3d-stage"><div class="v3d-st" role="status"><i aria-hidden="true"></i><span>Loading 3D view…</span></div>' +
      '<div class="v3d-bar" hidden><button type="button" class="v3d-i" data-a="in" aria-label="Zoom in">+</button><button type="button" class="v3d-i" data-a="out" aria-label="Zoom out">−</button><button type="button" class="v3d-i" data-a="reset" aria-label="Reset view">↻</button></div></div>' +
      '<p class="v3d-hint" hidden>Drag to rotate · pinch or scroll to zoom</p>';
    var st = el.querySelector(".v3d-st"), bar = el.querySelector(".v3d-bar"), hint = el.querySelector(".v3d-hint");
    function fail() { if (my !== token) return; clearTimeout(timer); if (mv) mv.remove(); mv = null; bar.hidden = hint.hidden = true;
      st.innerHTML = '<span>Sorry, the 3D view couldn’t load. Your photos are still available.</span><button type="button" class="btn sm" data-a="x">Close</button>'; }
    function zoom(f) { if (!mv || !mv.getCameraOrbit) return; var o = mv.getCameraOrbit(); mv.cameraOrbit = o.theta + "rad " + o.phi + "rad " + (o.radius * f) + "m"; }
    el.addEventListener("click", function (e) {
      var a = e.target.closest("[data-a]"); if (!a) return; a = a.dataset.a;
      if (a === "x") el.close(); else if (a === "in") zoom(.8); else if (a === "out") zoom(1.25);
      else if (a === "reset" && mv) { mv.cameraOrbit = INIT; mv.jumpCameraToGoal && mv.jumpCameraToGoal(); }
    });
    el.addEventListener("close", function () { /* Escape, ✕ or Close: release everything */
      token++; clearTimeout(timer); if (mv) { mv.removeAttribute("src"); mv.remove(); mv = null; } el.remove();
      d.documentElement.classList.remove("v3d-lock"); btn.focus({ preventScroll: true });
    });
    d.body.appendChild(el); d.documentElement.classList.add("v3d-lock"); el.showModal();
    timer = setTimeout(fail, TIMEOUT);
    loadLib().then(function () {
      if (my !== token) return;
      mv = d.createElement("model-viewer");
      [["src", modelUrl()], ["alt", "3D model of " + p.name], ["camera-controls", ""], ["disable-pan", ""], ["interaction-prompt", "none"], ["environment-image", "neutral"], ["shadow-intensity", ".7"],
        ["camera-orbit", INIT], ["min-camera-orbit", "auto 15deg 60%"], ["max-camera-orbit", "auto 165deg 220%"]].forEach(function (a) { mv.setAttribute(a[0], a[1]); });
      mv.addEventListener("load", function () { if (my !== token) return; clearTimeout(timer); st.hidden = true; bar.hidden = hint.hidden = false; });
      mv.addEventListener("error", fail);
      el.querySelector(".v3d-stage").insertBefore(mv, st);
    }).catch(fail);
  }
  init();
})(window);
