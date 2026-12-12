import Link from "next/link";
import { categoryMeta, faqs, galleryItems, testimonials } from "@/lib/content";
import { products } from "@/lib/products";
import NewsletterForm from "./NewsletterForm";
import ProductCard from "./ProductCard";
import Reveal from "./Reveal";

export function SectionHead({ eyebrow, title, id }) {
  return (
    <Reveal>
      <div className="section-head">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2 id={id}>{title}</h2>
      </div>
    </Reveal>
  );
}

export function BenefitsSection({ title = "Clear prices, calm delivery" }) {
  const items = [
    ["🚚", "Free shipping over 999 kr", "Otherwise a flat 79 kr. No surprise fees — VAT is already included in every price."],
    ["↩", "30-day free returns", "Changed your mind? Every order includes a free return label."],
    ["🛡", "5-year warranty", "Furniture and lighting are covered for craftsmanship, joints and finishes."],
    ["🌿", "Natural materials", "Lambswool, solid oak, stoneware and rapeseed wax — plastic-free packaging."],
  ];
  return (
    <section aria-labelledby="benefits-heading" className="section">
      <SectionHead eyebrow="Why shop with us" title={title} id="benefits-heading" />
      <div className="benefits-grid">
        {items.map(([icon, heading, text], index) => (
          <Reveal key={heading} delay={index * 70}>
            <article className="benefit-card">
              <p className="benefit-icon" aria-hidden="true">{icon}</p>
              <h3>{heading}</h3>
              <p>{text}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function CategoryShowcase({ title = "Shop by category" }) {
  return (
    <section aria-labelledby="categories-heading" className="section">
      <SectionHead eyebrow="Browse by room & ritual" title={title} id="categories-heading" />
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
  );
}

export function RecommendedProducts({ title = "You may also like", eyebrow = "Complete the ritual", exclude = [], limit = 4 }) {
  const picks = [...products]
    .filter((product) => !exclude.includes(product.slug))
    .sort((a, b) => b.rating - a.rating || b.reviews - a.reviews)
    .slice(0, limit);
  return (
    <section aria-labelledby="recommended-heading" className="section">
      <Reveal>
        <div className="section-head row">
          <div>
            <p className="eyebrow">{eyebrow}</p>
            <h2 id="recommended-heading">{title}</h2>
          </div>
          <Link className="button" href="/shop">View all products</Link>
        </div>
      </Reveal>
      <div className="product-grid">
        {picks.map((product, index) => (
          <Reveal key={product.slug} delay={(index % 4) * 70}>
            <ProductCard product={product} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function TestimonialsSection() {
  return (
    <section aria-labelledby="testimonials-heading" className="section">
      <SectionHead eyebrow="From our customers" title="Homes that feel calmer" id="testimonials-heading" />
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
  );
}

export function FaqSection({ limit = faqs.length }) {
  return (
    <section aria-labelledby="faq-heading" className="section">
      <SectionHead eyebrow="Good to know" title="Frequently asked questions" id="faq-heading" />
      <div className="faq-list">
        {faqs.slice(0, limit).map((faq, index) => (
          <Reveal key={faq.question} delay={index * 60}>
            <details className="faq-item">
              <summary>{faq.question}</summary>
              <p>{faq.answer}</p>
            </details>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function NewsletterSection() {
  return (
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
  );
}

export function GallerySection() {
  return (
    <section aria-labelledby="gallery-heading" className="section">
      <SectionHead eyebrow="@nordic.storefront" title="In your homes" id="gallery-heading" />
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
  );
}

export function StoryBand() {
  return (
    <section aria-labelledby="story-heading" className="section story-band">
      <Reveal>
        <div className="story-copy">
          <p className="eyebrow">Our story</p>
          <h2 id="story-heading">Fewer, better things</h2>
          <p>
            Nordic Storefront began with a simple frustration: beautiful objects that broke, faded
            or felt disposable within a year. So we work with small workshops, natural materials
            and timeless shapes — pieces designed to be repaired, re-loved and handed down.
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
  );
}

export function TrustSection({ title = "Safe, clear and honest" }) {
  const items = [
    ["🔒", "Secure demo checkout", "Form validation runs in your browser. No payment is taken and no card details are ever asked for."],
    ["🧾", "VAT included", "Every price includes 25% Swedish VAT, shown again in your order summary before you confirm."],
    ["📦", "Tracked delivery", "Orders before 14:00 leave the atelier the same business day, with tracking by email."],
    ["💬", "Real human support", "Questions? Our Gothenburg care team replies within one business day."],
  ];
  return (
    <section aria-labelledby="trust-heading" className="section">
      <SectionHead eyebrow="Trust & security" title={title} id="trust-heading" />
      <div className="benefits-grid">
        {items.map(([icon, heading, text], index) => (
          <Reveal key={heading} delay={index * 70}>
            <article className="benefit-card">
              <p className="benefit-icon" aria-hidden="true">{icon}</p>
              <h3>{heading}</h3>
              <p>{text}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function DeliverySection() {
  const items = [
    ["Shipping", "79 kr flat rate, free over 999 kr after discounts. Most pieces ship in 1–2 business days; furniture arrives in 3–7 days."],
    ["Returns", "30 days to change your mind, free return label in every parcel, refund within 5 business days of receipt."],
    ["Warranty", "5-year craftsmanship warranty on furniture and lighting; 2 years on textiles and ceramics for defects."],
    ["Promo codes", "Enter codes on the cart page. NORDIC10 gives 10% off in this demo and applies before the free-shipping threshold."],
  ];
  return (
    <section aria-labelledby="delivery-heading" className="section">
      <SectionHead eyebrow="Delivery & returns" title="How ordering works" id="delivery-heading" />
      <div className="craft-grid">
        {items.map(([heading, text], index) => (
          <Reveal key={heading} delay={index * 70}>
            <article className="craft-step">
              <h3>{heading}</h3>
              <p>{text}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function HelpCardsSection() {
  const items = [
    ["✉", "Email us", "hej@nordic-storefront.example — replies within one business day.", "/contact"],
    ["📍", "Visit the atelier", "Magasinsgatan 12, Gothenburg. Mon–Sat, 10:00–18:00.", "/contact"],
    ["↩", "Returns & warranty", "Free 30-day returns and a 5-year craftsmanship warranty.", "/contact#faq"],
    ["🛒", "Order help", "Check your cart, promo code and delivery options before checkout.", "/cart"],
  ];
  return (
    <section aria-labelledby="help-heading" className="section">
      <SectionHead eyebrow="Need a hand?" title="Ways to get help" id="help-heading" />
      <div className="benefits-grid">
        {items.map(([icon, heading, text, href], index) => (
          <Reveal key={heading} delay={index * 70}>
            <article className="benefit-card">
              <p className="benefit-icon" aria-hidden="true">{icon}</p>
              <h3>{heading}</h3>
              <p>{text}</p>
              <Link href={href}>Learn more →</Link>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function CtaBanner({ title = "Bring a little calm home", text = "Free shipping over 999 kr, 30-day returns, and 10% off with NORDIC10 in this demo." }) {
  return (
    <section aria-labelledby="cta-heading" className="section newsletter-band">
      <Reveal>
        <div>
          <p className="eyebrow">Ready when you are</p>
          <h2 id="cta-heading">{title}</h2>
          <p>{text}</p>
        </div>
      </Reveal>
      <Reveal delay={100}>
        <p className="hero-ctas">
          <Link className="button primary large" href="/shop">Shop the collection</Link>
          <Link className="button large" href="/about">Our story</Link>
        </p>
      </Reveal>
    </section>
  );
}
