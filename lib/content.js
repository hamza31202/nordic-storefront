export const categoryMeta = [
  { name: "Textiles", blurb: "Wool, linen and slow Sunday layers", hue: 28, symbol: "≋" },
  { name: "Kitchen", blurb: "Stoneware, cast iron and morning rituals", hue: 202, symbol: "◐" },
  { name: "Furniture", blurb: "Solid oak and ash, built for decades", hue: 36, symbol: "⌒" },
  { name: "Lighting", blurb: "Warm, glare-free light for dark months", hue: 162, symbol: "✦" },
  { name: "Decor", blurb: "Ceramics, candles and quiet corners", hue: 140, symbol: "♧" },
];

export const testimonials = [
  {
    quote: "The wool throw is the first thing guests ask about. Two winters in, it still looks new.",
    name: "Elin S.",
    place: "Stockholm",
    rating: 5,
  },
  {
    quote: "Ordering was effortless, delivery was fast, and the oak table is beautifully finished.",
    name: "Marcus L.",
    place: "Gothenburg",
    rating: 5,
  },
  {
    quote: "Finally a store where the prices, VAT and shipping are clear before checkout. No surprises.",
    name: "Priya N.",
    place: "Malmö",
    rating: 5,
  },
];

export const faqs = [
  {
    question: "How much is shipping?",
    answer:
      "Shipping is 79 kr, and free on orders over 999 kr after any promo discount. All prices already include 25% Swedish VAT, so the total you see at checkout is the total you pay.",
  },
  {
    question: "How do returns work?",
    answer:
      "You have 30 days to change your mind. Every order includes a free return label, and refunds are issued to the original payment method within 5 business days of us receiving the item.",
  },
  {
    question: "Is there a warranty?",
    answer:
      "Furniture and lighting carry a 5-year craftsmanship warranty covering joints, finishes and electrical parts. Textiles and ceramics are covered for manufacturing defects for 2 years.",
  },
  {
    question: "How do I use a promo code?",
    answer:
      "Add products to your cart, then enter the code in the promo field on the cart page. Try NORDIC10 for 10% off in this demo — the discount applies before the free-shipping threshold is calculated.",
  },
  {
    question: "Is this a real store?",
    answer:
      "No — Nordic Storefront is a portfolio demo with fictional products. Checkout validates your details and generates an order number, but no payment is taken and nothing is shipped.",
  },
];

const reviewPool = [
  { name: "Anna K.", place: "Uppsala", rating: 5, text: "Beautiful quality and it arrived faster than promised. Packaging was plastic-free too." },
  { name: "Johan M.", place: "Stockholm", rating: 5, text: "Exactly as described. You can tell real care went into the materials and finish." },
  { name: "Sara L.", place: "Lund", rating: 4, text: "Very happy overall. Took one star off because I wish there were more colours." },
  { name: "Erik H.", place: "Umeå", rating: 5, text: "Bought one as a gift, then came back and ordered another for our own home." },
];

/** Deterministic sample reviews per product (demo data). */
export function reviewsForProduct(product) {
  const seed = [...product.slug].reduce((sum, char) => sum + char.charCodeAt(0), 0);
  return [0, 1, 2].map((offset) => reviewPool[(seed + offset) % reviewPool.length]);
}

export const galleryItems = [
  { label: "Slow mornings", hue: 28, symbol: "☀" },
  { label: "Stoneware shelf", hue: 202, symbol: "◐" },
  { label: "Oak & wool", hue: 36, symbol: "⌒" },
  { label: "Northern light", hue: 162, symbol: "✦" },
  { label: "Forest walk", hue: 140, symbol: "♧" },
  { label: "Quiet corner", hue: 340, symbol: "♡" },
];
