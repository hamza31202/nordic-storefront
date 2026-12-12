import ShopExplorer from "@/components/ShopExplorer";

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <p className="eyebrow">Designed in Sweden · Prices in SEK incl. VAT</p>
        <h1>Calm objects for everyday rituals</h1>
        <p className="hero-copy">
          Wool throws, oak furniture, stoneware and warm light — a small fictional collection built
          to demonstrate a real e-commerce flow: search, filters, cart, promo codes and checkout.
          Try <strong>NORDIC10</strong> for 10% off, and free shipping over 999 kr.
        </p>
        <ul className="hero-points">
          <li>Free shipping over 999 kr</li>
          <li>30-day returns</li>
          <li>Secure demo checkout</li>
        </ul>
      </section>
      <ShopExplorer />
    </>
  );
}
