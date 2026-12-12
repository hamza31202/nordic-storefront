export const products = [
  { slug: "fjall-wool-throw", name: "Fjäll Wool Throw", category: "Textiles", price: 899, rating: 4.9, reviews: 214, badge: "Bestseller", hue: 28, symbol: "◍", description: "A warm, breathable throw woven for slow evenings and cold Scandinavian mornings.", materials: "80% lambswool, 20% recycled fibres", dimensions: "130 × 180 cm", delivery: "Ships in 1–2 business days" },
  { slug: "skargard-stoneware-mug", name: "Skärgård Stoneware Mug", category: "Kitchen", price: 249, rating: 4.8, reviews: 167, badge: "Bestseller", hue: 202, symbol: "◐", description: "Hand-glazed stoneware with a generous handle and a calm archipelago-blue finish.", materials: "Glazed stoneware", dimensions: "Ø 9 cm, 350 ml", delivery: "Ships in 1–2 business days" },
  { slug: "bjork-oak-side-table", name: "Björk Oak Side Table", category: "Furniture", price: 2499, rating: 4.9, reviews: 88, badge: "New", hue: 36, symbol: "⌒", description: "Solid oak, softened edges and a lower shelf for books, remotes and everything else.", materials: "FSC-certified solid oak, natural oil finish", dimensions: "45 × 45 × 55 cm", delivery: "Home delivery in 3–5 business days" },
  { slug: "norrsken-table-lamp", name: "Norrsken Table Lamp", category: "Lighting", price: 1299, rating: 4.7, reviews: 132, badge: "New", hue: 162, symbol: "✦", description: "A soft, dimmable glow inspired by northern lights, in a compact bedside format.", materials: "Powder-coated steel, opal glass", dimensions: "Ø 18 × 32 cm", delivery: "Ships in 1–2 business days" },
  { slug: "linnea-linen-duvet-set", name: "Linnea Linen Duvet Set", category: "Textiles", price: 1599, rating: 4.8, reviews: 301, badge: null, hue: 96, symbol: "≋", description: "Stonewashed European flax that gets softer with every wash and sleeps cool all year.", materials: "100% European flax linen", dimensions: "150 × 210 cm + pillowcase 50 × 60 cm", delivery: "Ships in 1–2 business days" },
  { slug: "hav-cast-iron-pan", name: "Hav Cast-Iron Pan", category: "Kitchen", price: 1099, rating: 4.9, reviews: 256, badge: "Bestseller", hue: 220, symbol: "◎", description: "Pre-seasoned cast iron for everything from crisp potatoes to slow Sunday stews.", materials: "Pre-seasoned cast iron", dimensions: "Ø 28 cm, 3.2 kg", delivery: "Ships in 2–3 business days" },
  { slug: "sten-ceramic-vase", name: "Sten Ceramic Vase", category: "Decor", price: 549, rating: 4.6, reviews: 74, badge: null, hue: 18, symbol: "♡", description: "A sculptural matte vase that looks good with branches, tulips or nothing at all.", materials: "Matte-glazed ceramic", dimensions: "Ø 16 × 24 cm", delivery: "Ships in 1–2 business days" },
  { slug: "skog-pine-candle", name: "Skog Pine Candle", category: "Decor", price: 299, rating: 4.7, reviews: 189, badge: "New", hue: 140, symbol: "♧", description: "Pine, moss and a little woodsmoke — a Swedish forest walk in a reusable glass jar.", materials: "Rapeseed wax, cotton wick, glass jar", dimensions: "220 g, approx. 45 h burn time", delivery: "Ships in 1–2 business days" },
  { slug: "fjord-dining-chair", name: "Fjord Dining Chair", category: "Furniture", price: 3299, rating: 4.8, reviews: 61, badge: null, hue: 210, symbol: "⌐", description: "A gently curved back, solid legs and a seat shaped for long dinners.", materials: "Solid ash, wool-blend upholstery", dimensions: "48 × 52 × 80 cm", delivery: "Home delivery in 5–7 business days" },
  { slug: "morgon-glass-carafe-set", name: "Morgon Glass Carafe Set", category: "Kitchen", price: 649, rating: 4.5, reviews: 93, badge: null, hue: 190, symbol: "◍", description: "A mouth-blown carafe with two tumblers for bedside water or weekend brunch.", materials: "Mouth-blown recycled glass", dimensions: "Carafe 1 L, tumblers 250 ml", delivery: "Ships in 1–2 business days" },
  { slug: "sol-pendant-light", name: "Sol Pendant Light", category: "Lighting", price: 1899, rating: 4.8, reviews: 117, badge: "Bestseller", hue: 45, symbol: "☀", description: "Warm, glare-free light over the dining table with a simple spun-metal shade.", materials: "Spun aluminium, textile cable", dimensions: "Ø 35 cm, cable 3 m", delivery: "Ships in 2–3 business days" },
  { slug: "vinter-wool-cushion", name: "Vinter Wool Cushion", category: "Textiles", price: 449, rating: 4.6, reviews: 142, badge: null, hue: 340, symbol: "▦", description: "A dense wool cushion cover in deep winter tones, with a feather-blend inner included.", materials: "Wool-blend cover, feather-blend inner", dimensions: "50 × 50 cm", delivery: "Ships in 1–2 business days" },
];

export const categories = ["All", ...new Set(products.map((p) => p.category))];

export function getProductBySlug(slug) {
  return products.find((p) => p.slug === slug) ?? null;
}

export function formatSEK(amount) {
  return new Intl.NumberFormat("sv-SE", {
    style: "currency",
    currency: "SEK",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function filterProducts(list, { category = "All", search = "", sort = "featured" } = {}) {
  const query = search.trim().toLowerCase();
  const result = list.filter((product) => {
    const matchesCategory = category === "All" || product.category === category;
    const haystack = `${product.name} ${product.category} ${product.description}`.toLowerCase();
    return matchesCategory && (!query || haystack.includes(query));
  });

  const sorted = [...result];
  switch (sort) {
    case "price-asc":
      sorted.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      sorted.sort((a, b) => b.price - a.price);
      break;
    case "rating":
      sorted.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
      break;
    case "name":
      sorted.sort((a, b) => a.name.localeCompare(b.name, "sv"));
      break;
    default:
      break; // featured: catalogue order
  }
  return sorted;
}
