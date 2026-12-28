/* ------------------------------------------------------------------
   EDIT THIS FILE ONLY.
   Business details, stamp products, sizes, inks and fonts live here.
   Save it, upload it, and the whole site updates. No rebuild needed.
------------------------------------------------------------------- */
window.CATALOG = {

  business: {
    name: "Sample Stamp Shop",
    line: "Rubber, pre-inked and self-inking stamps",
    whatsapp: "",                      // country code + number, digits only, e.g. "911234567890"
    email: "",                         // e.g. "orders@yourshop.com"
    address: "Your street, your city",
    hours: "Mon to Sat, 10:00 to 19:00",
    reply: "Quotes go out within one working day."
  },

  // shape: "rect" uses width x height in mm, "round" uses the diameter
  products: [
    {
      id: "rubber", name: "Rubber stamp", body: "rubber",
      about: "Hand stamp on a mount. Used with a separate ink pad.",
      sizes: [
        { shape: "rect",  w: 50, h: 20 },
        { shape: "rect",  w: 75, h: 38 },
        { shape: "round", w: 40 }
      ]
    },
    {
      id: "preinked", name: "Pre-inked stamp", body: "preinked",
      about: "Ink is stored in the die itself. Sharpest print for fine detail.",
      sizes: [
        { shape: "rect",  w: 38, h: 14 },
        { shape: "rect",  w: 60, h: 25 },
        { shape: "round", w: 42 }
      ]
    },
    {
      id: "selfinking", name: "Self-inking stamp", body: "selfinking",
      about: "Built-in pad re-inks after every press. Made for daily desk use.",
      sizes: [
        { shape: "rect",  w: 47, h: 18 },
        { shape: "rect",  w: 58, h: 22 },
        { shape: "round", w: 40 },
        { shape: "round", w: 50 }
      ]
    }
  ],

  inks: [
    { name: "Violet", hex: "#4B2FA6" },
    { name: "Blue",   hex: "#1747B5" },
    { name: "Red",    hex: "#C81E3A" },
    { name: "Green",  hex: "#137A4B" },
    { name: "Black",  hex: "#1B1B22" }
  ]
};
