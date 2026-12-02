/* Studio Cajue: the ONLY file you edit to change business settings. */
(function (g) {
  g.CAJUE_CONFIG = {
    BRAND: "studiocajue",

    /* DEMO_MODE = true  -> checkout only PREVIEWS the WhatsApp message. Nothing contacts the real number.
       DEMO_MODE = false -> LIVE: checkout opens WhatsApp to WHATSAPP_LIVE.
       In both modes the customer must click, and must press Send inside WhatsApp themselves. */
    DEMO_MODE: true,

    WHATSAPP_LIVE: "917388658777", // real business number (from the live site). Digits only, with country code.
    WHATSAPP_TEST: "",             // optional: your own number, e.g. "919876543210". Enables "Open test chat" in demo mode.

    /* Product photos. TEMPORARY: hot-linked from the live site.
       After running `node scripts/fetch-images.mjs`, change to "assets/images/products/". */
    IMAGE_BASE: "https://studiocajue.com/images/",

    /* LIVE DATA (optional). Paste your Supabase Project URL + the PUBLIC anon key. Leave empty to use the built-in catalogue only. */
    SUPABASE_URL: "https://trkxmfobpyogevbvgkdq.supabase.co",
    SUPABASE_ANON_KEY: "sb_publishable_3nvEDxCIosVfFT3q1IxOtw_17pVwIeM",
    BUCKET: "product-images",
    EMPTY_MEANS_EMPTY: false, // false: if the dashboard has no published products yet, keep showing the built-in catalogue. true: show an empty shop.
    CURRENCY: "₹",
    LEAD_TIME: "5-7 days",
    MAX_QTY: 10,
    INCLUDE_PHOTO_LINK: true, // adds the bag's photo link to the WhatsApp message, as the live site does
    INSTAGRAM: "https://www.instagram.com/studio_cajue",
    EMAIL: "studiocajuebags@gmail.com"
  };
})(typeof window !== "undefined" ? window : globalThis);
