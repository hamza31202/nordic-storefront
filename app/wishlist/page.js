import Link from "next/link";
import Reveal from "@/components/Reveal";
import WishlistView from "@/components/WishlistView";
import {
  BenefitsSection,
  CategoryShowcase,
  FaqSection,
  NewsletterSection,
  RecommendedProducts,
} from "@/components/sections";

export const metadata = {
  title: "Wishlist",
  description: "Products you have saved at Nordic Storefront. Move them to your cart whenever you are ready.",
};

export default function WishlistPage() {
  return (
    <>
      <p className="breadcrumb">
        <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
        <span aria-current="page">Wishlist</span>
      </p>
      <Reveal>
        <div className="page-hero">
          <p className="eyebrow">Saved for later</p>
          <h1>Your wishlist</h1>
          <p className="lead">
            Pieces you have hearted, kept in this browser. Move them to your cart whenever the
            moment feels right.
          </p>
        </div>
      </Reveal>
      <WishlistView />
      <RecommendedProducts title="Trending right now" eyebrow="You may also like" />
      <CategoryShowcase />
      <BenefitsSection />
      <FaqSection limit={4} />
      <NewsletterSection />
    </>
  );
}
