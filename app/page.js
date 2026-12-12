import Link from "next/link";
import NewsletterForm from "@/components/NewsletterForm";
import ProductCard from "@/components/ProductCard";
import Reveal from "@/components/Reveal";
import { categoryMeta, galleryItems, testimonials } from "@/lib/content";
import { products } from "@/lib/products";

export const metadata = {
  title: { absolute: "Nordic Storefront — Swedish design for everyday rituals" },
  description:
    "Wool throws, oak furniture, stoneware and warm light from a fictional Swedish design brand. Prices in SEK including VAT, free shipping over 999 kr.",
};

const bestsellers = products.filter((product) => product.badge === "Bestseller");
const featured = [...bestsellers, ...products.filter((product) => !bestsellers.includes(product))].slice(0, 4);

export default function HomePage() {
  return (
    <>
      <section className="hero hero-home">
        <div className="hero-copy-wrap">
          <p className="eyebrow">Designed in Sweden · Prices in SEK incl. VAT</p>
          <h1>Calm objects for <span className="gradient-text">everyday rituals</span></h1>
          <p className="hero-copy">
            Wool throws, oak furniture, stoneware and warm light — a small fictional collection
            built to demonstrate a real e-commerce flow: search, filters, wishlist, cart, promo
            codes and checkout. Try <strong>NORDIC10</strong> for 10% off.
          </p>
          <div className="hero-ctas">
            <Link className="button primary large" href="/shop">Shop the collection</Link>
            <Link className="button large" href="/about">Our story</Link>
          </div>
          <ul className="hero-points">
            <li>Free shipping over 999 kr</li>
            <li>30-day returns</li>
            <li>5-year craftsmanship warranty</li>
          </ul>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="hero-orb orb-a" />
          <div className="hero-orb orb-b" />
          <div className="hero-card-art">
            <span className="hero-symbol">◆</span>
            <p>Est. for slow homes</p>
            <p className="hero-art-note">Wool · Oak · Stoneware · Light</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="categories-heading" className="section">
        <Reveal>
          <div className="section-head">
            <p className="eyebrow">Browse by room &amp; ritual</p>
            <h2 id="categories-heading">Shop by category</h2>
          </div>
        </Reveal>
        <div className="category-grid">
          {categoryMeta.map((category, index) => (
            <Reveal key={category.name} delay={index * 70}>
              <Link
                href={`/shop?category=${encodeURIComponent(category.name)}`}
                className="category-card"
                style={{ "--hue": category.hue }}
              >
                <span className="category-symbol" aria-hidden="true">{category.symbol}</span>
                <span className="category-name">{category.name}</span>
                <span className="category-blurb">{category.blurb}</span>
                <span className="category-link">Shop {category.name} →</span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section aria-labelledby="featured-heading" className="section">
        <Reveal>
          <div className="section-head row">
            <div>
              <p className="eyebrow">Loved most</p>
              <h2 id="featured-heading">Bestsellers &amp; favourites</h2>
            </div>
            <Link className="button" href="/shop">View all 12 products</Link>
          </div>
        </Reveal>
        <div className="product-grid">
          {featured.map((product, index) => (
            <Reveal key={product.slug} delay={(index % 4) * 70}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>
      </section>

      <section aria-labelledby="story-heading" className="section story-band">
        <Reveal>
          <div className="story-copy">
            <p className="eyebrow">Our story</p>
            <h2 id="story-heading">Fewer, better things</h2>
            <p>
              Nordic Storefront began with a simple frustration: beautiful objects that broke,
              faded or felt disposable within a year. So we work with small workshops, natural
              materials and timeless shapes — pieces designed to be repaired, re-loved and handed
              down, not replaced.
            </p>
            <Link className="button primary" href="/about">Read the full story</Link>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <ul className="stats-grid">
            <li><strong>12</strong><span>considered pieces</span></li>
            <li><strong>5</strong><span>categories, one calm palette</span></li>
            <li><strong>30 days</strong><span>free returns, always</span></li>
            <li><strong>25% VAT</strong><span>included in every price</span></li>
          </ul>
        </Reveal>
      </section>

      <section aria-labelledby="benefits-heading" className="section">
        <Reveal>
          <div className="section-head">
            <p className="eyebrow">Why shop with us</p>
            <h2 id="benefits-heading">Clear prices, calm delivery</h2>
          </div>
        </Reveal>
        <div className="benefits-grid">
          {[
            ["🚚", "Free shipping over 999 kr", "Otherwise a flat 79 kr. No surprise fees at checkout — VAT is already included."],
            ["↩", "30-day free returns", "Changed your mind? Every order includes a free return label."],
            ["🛡", "5-year warranty", "Furniture and lighting are covered for craftsmanship, joints and finishes."],
            ["🌿", "Natural materials", "Lambswool, solid oak, stoneware and rapeseed wax — plastic-free packaging."],
          ].map(([icon, title, text], index) => (
            <Reveal key={title} delay={index * 70}>
              <article className="benefit-card">
                <p className="benefit-icon" aria-hidden="true">{icon}</p>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section aria-labelledby="testimonials-heading" className="section">
        <Reveal>
          <div className="section-head">
            <p className="eyebrow">From our customers</p>
            <h2 id="testimonials-heading">Homes that feel calmer</h2>
          </div>
        </Reveal>
        <div className="testimonials-grid">
          {testimonials.map((item, index) => (
            <Reveal key={item.name} delay={index * 80}>
              <figure className="testimonial-card">
                <p className="rating" aria-label={`Rated ${item.rating} out of 5`}>
                  <span aria-hidden="true">{"★".repeat(item.rating)}</span>
                </p>
                <blockquote>“{item.quote}”</blockquote>
                <figcaption>{item.name} · {item.place}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      <section aria-labelledby="gallery-heading" className="section">
        <Reveal>
          <div className="section-head">
            <p className="eyebrow">@nordic.storefront</p>
            <h2 id="gallery-heading">In your homes</h2>
          </div>
        </Reveal>
        <ul className="gallery-strip">
          {galleryItems.map((item, index) => (
            <Reveal key={item.label} as="li" delay={(index % 3) * 70}>
              <figure className="gallery-tile" style={{ "--hue": item.hue }}>
                <span aria-hidden="true">{item.symbol}</span>
                <figcaption>{item.label}</figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </section>

      <section aria-labelledby="newsletter-heading" className="section newsletter-band">
        <Reveal>
          <div>
            <p className="eyebrow">Slow letters, monthly</p>
            <h2 id="newsletter-heading">Get 10% off your first order</h2>
            <p>
              Join the list for new pieces, care guides and early access to small batches.
              (In this demo, the code is simply <strong>NORDIC10</strong>.)
            </p>
          </div>
        </Reveal>
        <Reveal delay={100}>
          <NewsletterForm />
        </Reveal>
      </section>
    </>
  );
}
