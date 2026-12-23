import Link from "next/link";
import { notFound } from "next/navigation";
import AddToCart from "@/components/AddToCart";
import ProductCard from "@/components/ProductCard";
import ProductVisual from "@/components/ProductVisual";
import RecentlyViewed from "@/components/RecentlyViewed";
import Reveal from "@/components/Reveal";
import { reviewsForProduct } from "@/lib/content";
import {
  BenefitsSection,
  FaqSection,
  NewsletterSection,
  StoryBand,
} from "@/components/sections";
import { formatSEK, getProductBySlug, products } from "@/lib/products";
import { SITE_URL, buildBreadcrumbJsonLd, buildProductJsonLd } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Product not found" };
  const url = `${SITE_URL}/products/${product.slug}`;
  return {
    title: product.name,
    description: `${product.description} ${formatSEK(product.price)} including VAT at Nordic Storefront.`,
    alternates: { canonical: url },
    openGraph: {
      title: `${product.name} · Nordic Storefront`,
      description: product.description,
      type: "website",
      url,
    },
    twitter: {
      card: "summary",
      title: `${product.name} · Nordic Storefront`,
      description: product.description,
    },
  };
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const related = products
    .filter((item) => item.category === product.category && item.slug !== product.slug)
    .slice(0, 3);
  const reviews = reviewsForProduct(product);

  const jsonLd = [buildProductJsonLd(product), buildBreadcrumbJsonLd(product)];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <nav aria-label="Breadcrumb">
        <p className="breadcrumb">
          <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
          <Link href="/shop">Shop</Link> <span aria-hidden="true">/</span>{" "}
          <Link href={`/shop?category=${encodeURIComponent(product.category)}`}>{product.category}</Link>{" "}
          <span aria-hidden="true">/</span> <span aria-current="page">{product.name}</span>
        </p>
      </nav>

      <article className="product-detail">
        <Reveal>
          <div className="product-detail-media">
            <ProductVisual product={product} large />
            {product.badge && <span className="badge">{product.badge}</span>}
          </div>
          <ul className="detail-thumbs" aria-hidden="true">
            <li style={{ "--hue": product.hue }}>{product.symbol}</li>
            <li style={{ "--hue": (product.hue + 40) % 360 }}>◆</li>
            <li style={{ "--hue": (product.hue + 90) % 360 }}>✦</li>
          </ul>
        </Reveal>

        <Reveal delay={100}>
          <div>
            <p className="product-category">{product.category}</p>
            <h1>{product.name}</h1>
            <p className="rating" aria-label={`Rated ${product.rating} out of 5 from ${product.reviews} reviews`}>
              <span aria-hidden="true">★ {product.rating.toFixed(1)}</span>
              <span className="reviews"> ({product.reviews} reviews)</span>
            </p>
            <p className="price large-price">{formatSEK(product.price)}</p>
            <p className="hint">Including 25% VAT. Free shipping over 999 kr · 30-day free returns.</p>
            <p className="lead">{product.description}</p>
            <AddToCart slug={product.slug} name={product.name} />

            <div className="accordion">
              <details open>
                <summary>Materials &amp; dimensions</summary>
                <dl className="spec-list">
                  <div><dt>Materials</dt><dd>{product.materials}</dd></div>
                  <div><dt>Dimensions</dt><dd>{product.dimensions}</dd></div>
                </dl>
              </details>
              <details>
                <summary>Delivery</summary>
                <p>
                  {product.delivery}. Shipping is 79 kr, free on orders over 999 kr after any promo
                  discount. Orders placed before 14:00 leave the atelier the same business day.
                </p>
              </details>
              <details>
                <summary>Returns &amp; warranty</summary>
                <p>
                  30 days to change your mind with a free return label in every parcel. Furniture
                  and lighting include a 5-year craftsmanship warranty; textiles and ceramics are
                  covered for manufacturing defects for 2 years.
                </p>
              </details>
              <details>
                <summary>Care guide</summary>
                <p>
                  Natural materials age gracefully with gentle care: air textiles instead of washing
                  often, re-oil wood once a year, and hand-wash stoneware and glass to keep the
                  finish calm for decades.
                </p>
              </details>
            </div>
          </div>
        </Reveal>
      </article>

      <section aria-labelledby="reviews-heading" className="section">
        <Reveal>
          <div className="section-head">
            <p className="eyebrow">Sample reviews</p>
            <h2 id="reviews-heading">What customers say</h2>
          </div>
        </Reveal>
        <div className="testimonials-grid">
          {reviews.map((review, index) => (
            <Reveal key={`${review.name}-${index}`} delay={index * 80}>
              <figure className="testimonial-card">
                <p className="rating" aria-label={`Rated ${review.rating} out of 5`}>
                  <span aria-hidden="true">{"★".repeat(review.rating)}{"☆".repeat(5 - review.rating)}</span>
                </p>
                <blockquote>“{review.text}”</blockquote>
                <figcaption>{review.name} · {review.place} · Verified demo review</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      {related.length > 0 && (
        <section aria-labelledby="related-heading" className="section">
          <Reveal>
            <div className="section-head row">
              <div>
                <p className="eyebrow">Complete the ritual</p>
                <h2 id="related-heading">You may also like</h2>
              </div>
              <Link className="button" href={`/shop?category=${encodeURIComponent(product.category)}`}>
                More {product.category}
              </Link>
            </div>
          </Reveal>
          <div className="product-grid">
            {related.map((item, index) => (
              <Reveal key={item.slug} delay={index * 70}>
                <ProductCard product={item} />
              </Reveal>
            ))}
          </div>
        </section>
      )}
      <RecentlyViewed currentSlug={product.slug} />
      <BenefitsSection />
      <StoryBand />
      <FaqSection limit={4} />
      <NewsletterSection />
    </>
  );
}
