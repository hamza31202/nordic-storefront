import Link from "next/link";
import { notFound } from "next/navigation";
import AddToCart from "@/components/AddToCart";
import ProductVisual from "@/components/ProductVisual";
import { formatSEK, getProductBySlug, products } from "@/lib/products";

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Product not found" };
  return {
    title: product.name,
    description: `${product.description} ${formatSEK(product.price)} including VAT at Nordic Storefront.`,
    openGraph: {
      title: `${product.name} · Nordic Storefront`,
      description: product.description,
      type: "website",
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

  return (
    <>
      <p className="breadcrumb">
        <Link href="/">Shop</Link> <span aria-hidden="true">/</span> {product.category}{" "}
        <span aria-hidden="true">/</span> <span aria-current="page">{product.name}</span>
      </p>
      <article className="product-detail">
        <div className="product-detail-media">
          <ProductVisual product={product} large />
          {product.badge && <span className="badge">{product.badge}</span>}
        </div>
        <div>
          <p className="product-category">{product.category}</p>
          <h1>{product.name}</h1>
          <p className="rating" aria-label={`Rated ${product.rating} out of 5 from ${product.reviews} reviews`}>
            <span aria-hidden="true">★ {product.rating.toFixed(1)}</span>
            <span className="reviews"> ({product.reviews} reviews)</span>
          </p>
          <p className="price large-price">{formatSEK(product.price)}</p>
          <p className="hint">Including 25% VAT. Free shipping over 999 kr.</p>
          <p className="lead">{product.description}</p>
          <AddToCart slug={product.slug} name={product.name} />
          <dl className="spec-list">
            <div>
              <dt>Materials</dt>
              <dd>{product.materials}</dd>
            </div>
            <div>
              <dt>Dimensions</dt>
              <dd>{product.dimensions}</dd>
            </div>
            <div>
              <dt>Delivery</dt>
              <dd>{product.delivery}</dd>
            </div>
            <div>
              <dt>Returns</dt>
              <dd>30 days, free return label included</dd>
            </div>
          </dl>
        </div>
      </article>

      {related.length > 0 && (
        <section aria-labelledby="related-heading" className="related">
          <h2 id="related-heading">You may also like</h2>
          <ul className="related-list">
            {related.map((item) => (
              <li key={item.slug}>
                <Link href={`/products/${item.slug}`}>
                  {item.name} · {formatSEK(item.price)}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
