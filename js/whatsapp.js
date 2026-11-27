/* WhatsApp message building + demo/live routing. Never sends anything by itself. */
(function (g) {
  var C = g.CAJUE_CONFIG;
  var money = function (n) { return C.CURRENCY + n.toLocaleString("en-IN"); };
  var WA = {
    money: money,
    /* lines: [{p, q, total}] from CajueCart.lines() */
    order: function (lines) {
      var sub = 0, body = lines.map(function (l, i) {
        sub += l.total;
        return (i + 1) + ". " + l.p.name + "\n   Quantity: " + l.q + "\n   Price: " + money(l.p.price) + "\n   Total: " + money(l.total) + (C.INCLUDE_PHOTO_LINK ? "\n   Photo: " + l.p.link : "");
      }).join("\n\n");
      return "Hello Studio Cajue! I'd like to order:\n\n" + body + "\n\nOrder Subtotal: " + money(sub) + "\n\nCould you please help me with the next steps for my order?";
    },
    enquiry: function (p) { return "Hello Studio Cajue! I have a question about " + p.name + "." + (C.INCLUDE_PHOTO_LINK ? "\nPhoto: " + p.link : ""); },
    support: function () { return "Hello Studio Cajue! I have a question."; },
    url: function (number, msg) { return "https://wa.me/" + number + "?text=" + encodeURIComponent(msg); },
    /* demo: real number is never used; optional test number. live: real number. */
    target: function () { return C.DEMO_MODE ? { mode: "demo", number: C.WHATSAPP_TEST || "" } : { mode: "live", number: C.WHATSAPP_LIVE }; }
  };
  g.CajueWA = WA;
  if (typeof module !== "undefined") module.exports = WA;
})(typeof window !== "undefined" ? window : globalThis);
