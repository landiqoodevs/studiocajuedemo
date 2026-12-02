/* Central product catalogue. model3D: null = no 3D view (button hidden); or a path like "assets/3d/cherry-kiss.glb" (see assets/3d/README.md). To add a bag: copy one object, change slug/id/text/images. All text is from the live site. */
(function (g) {
  var K = ["kiss-1.jpg?v=2", "kiss-2.jpg?v=2", "kiss-3.jpg?v=2", "kiss-4.jpg", "kiss-5.jpg"];
  var M = ["midnight-1.PNG", "midnight-2.jpg", "midnight-3.PNG", "midnight-4.PNG", "midnight-5.jpg"];
  var W = ["wild-1.PNG", "wild-2.PNG", "wild-3.PNG", "wild-4.PNG", "wild-5.PNG", "wild-6.jpg", "wild-7.jpg"];
  var B = ["brunette-1.jpg", "brunette-2.jpg", "brunette-3.jpg", "brunette-4.jpg"];
  var C = ["mocha-1.jpg", "mocha-2.jpg", "mocha-3.jpg", "mocha-4.jpg", "mocha-5.jpg"];
  var full = function (m, c) { return [["Material", m], ["Color", c], ["Style", "Curved shoulder bag"], ["Hardware", "Gold-tone"], ["Strap", "Adjustable, with buckle"], ["Size", "16 × 10.5 × 3 inches (with strap)"], ["Fits", "Phone, wallet, keys, small essentials"], ["Ready in", "5-7 days"], ["Care", "Wipe with a soft, dry cloth"]]; };
  var short = function (c) { return [["Material", "Croc-Patent Vegan Leather"], ["Color", c], ["Style", "Curved shoulder bag"], ["Hardware", "Gold-tone"], ["Strap", "Adjustable"], ["Ready in", "5-7 days"]]; };
  g.CAJUE_PRODUCTS = [
    { id: 1, slug: "cherry-kiss", model3D: null, name: "The Cherry Kiss Bag", colour: "Cherry", finish: "Croc patent", price: 2999, was: 4499, tint: "#6b1428", dot: "#7a1230", images: K, link: "https://studiocajue.com/bags/kiss-bag-1.jpg",
      lead: "A statement in every curve.",
      body: ["Meet the Kiss Bag by STUDIO CAJUE — a sculptural shoulder bag that brings together bold texture and effortless sophistication. Crafted in glossy, deep burgundy croc patent leather, its distinctive crescent silhouette and softly curved top create a striking yet timeless shape.", "Finished with polished gold-tone hardware, an adjustable shoulder strap, and the signature STUDIO CAJUE logo, the Kiss Bag is designed to make an impression without trying too hard. From everyday outings to after-dark plans, it adds a refined edge to any look."],
      specs: full("Croc-Patent Vegan Leather", "Cherry") },
    { id: 2, slug: "midnight-kiss", model3D: null, name: "The Midnight Kiss Bag", colour: "Midnight", finish: "Croc patent", price: 2999, was: 4499, tint: "#4a1a2e", dot: "#111", images: M, link: "https://studiocajue.com/bags/midnight-kiss-bag-1.jpg",
      lead: "An everyday icon with a darker side.",
      body: ["Not made to blend in. Made to be yours.", "THE MIDNIGHT KISS is all high gloss, sculpted curves, and unapologetic attitude. Dressed in inky black croc patent, its mirror-like finish catches the light with every movement. The crescent-shaped silhouette feels sleek yet distinctive, while polished gold-tone hardware adds a flash of warmth against the darkness.", "From off-duty denim to after-dark dressing, the midnight kiss transforms the simplest look into a statement. It’s the finishing touch you don’t just wear — you reach for, again and again."],
      end: "Quietly dramatic. Impossible to overlook.", specs: full("Croc-Patent Vegan Leather", "Black") },
    { id: 3, slug: "wild-kiss", model3D: null, name: "The Wild Kiss Bag", colour: "Wild", finish: "Leopard print", price: 2999, was: 4499, tint: "#5a3a1c", dot: "radial-gradient(circle at 30% 30%,#d9a45a,#7a4a1c 60%,#2a1608)", images: W, link: "https://studiocajue.com/bags/wild-kiss-bag-1.jpg",
      lead: "A little untamed. Entirely unforgettable.",
      body: ["Meet your new statement piece. The Wild kiss bag brings together a bold leopard print, a sculpted crescent silhouette, and sleek dark detailing for a look that refuses to blend in. Its rich, earthy tones strike the perfect balance between wild and sophisticated, while the gold-tone buckle adds a polished finishing touch.", "Designed to elevate everyday dressing, this bag pairs effortlessly with denim, tailored separates, evening looks, and everything in between. Distinctive without trying too hard, it is made for the woman who likes her classics with a little attitude."],
      end: "Make it yours. Add a wild card to your wardrobe and let your bag do the talking.", specs: full("Leopard-Print Vegan Leather", "Leopard") },
    { id: 4, slug: "brunette-kiss", model3D: null, name: "The Brunette Kiss Bag", colour: "Brunette", finish: "Croc patent", price: 2999, was: 4499, tint: "#3b1f17", dot: "#4a2218", images: B, link: "https://studiocajue.com/bags/brunette-kiss-bag-1.jpg",
      lead: "Rich texture. Deep tones. Effortless sophistication.",
      body: ["The Brunette Kiss Bag reimagines the classic shoulder bag in a rich chocolate-brown croc patent finish. Its sculpted curved silhouette is complemented by an adjustable shoulder strap, polished gold-tone hardware and the signature CAJUE monogram.", "Designed to transition seamlessly from day to evening, it brings a refined statement to both everyday essentials and elevated looks."],
      list: ["Chocolate-brown crocodile-embossed finish", "Curved shoulder silhouette", "Adjustable shoulder strap", "Gold-tone hardware", "Signature CAJUE metal monogram"],
      end: "Distinctive by design. Timeless by nature.", specs: short("Chocolate Brown") },
    { id: 5, slug: "mocha-kiss", model3D: null, name: "The Mocha Kiss Bag", colour: "Mocha", finish: "Croc patent", price: 2999, was: 4499, tint: "#7a3b12", dot: "#b8570f", images: C, link: "https://studiocajue.com/bags/mocha-kiss-bag-1.jpg",
      lead: "Glossy finish. Sculpted curves. Understated attitude.",
      body: ["The Mocha Kiss Bag brings a fresh take to the classic shoulder silhouette. Crafted in a rich mocha-brown croc patent finish, its smooth, high-shine body creates a striking contrast against the deep brown adjustable strap and refined gold-tone hardware.", "Defined by its softly structured curves, contrasting detailing and signature CAJUE metal monogram, it is designed to make an impression without overstatement.", "An effortless companion for everyday styling, from casual daywear to evening ensembles."],
      list: ["Rich mocha-brown croc patent finish", "High-shine glossy surface", "Curved shoulder silhouette", "Adjustable dark brown shoulder strap", "Gold-tone hardware", "Signature CAJUE metal monogram"],
      end: "Classic shape. Contemporary character.", specs: short("Mocha Brown") }
  ];
})(typeof window !== "undefined" ? window : globalThis);
