import Link from "next/link";
import Reveal from "@/components/Reveal";
import ShopExplorer from "@/components/ShopExplorer";
import {
  BenefitsSection,
  CategoryShowcase,
  FaqSection,
  NewsletterSection,
  TestimonialsSection,
} from "@/components/sections";

export const metadata = {
  title: "Shop",
  description:
    "Browse all 12 Nordic Storefront products — textiles, kitchen, furniture, lighting and decor. Search, filter by category and sort by price or rating. Prices in SEK including VAT.",
};

export default async function ShopPage({ searchParams }) {
  const params = await searchParams;
  const category = typeof params?.category === "string" ? params.category : "All";

  return (
    <>
      <p className="breadcrumb">
        <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
        <span aria-current="page">Shop</span>
      </p>
      <Reveal>
        <div className="page-hero">
          <p className="eyebrow">The full collection</p>
          <h1>Shop all products</h1>
          <p className="lead">
            Twelve considered pieces in wool, oak, stoneware and light. Every price includes 25%
            VAT, shipping is free over 999 kr, and returns are free for 30 days.
          </p>
        </div>
      </Reveal>
      <ShopExplorer initialCategory={category} heading="Browse the collection" />
      <CategoryShowcase title="Browse by category" />
      <BenefitsSection />
      <TestimonialsSection />
      <FaqSection limit={4} />
      <NewsletterSection />
    </>
  );
}
