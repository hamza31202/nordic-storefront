import Link from "next/link";
import CartView from "@/components/CartView";
import Reveal from "@/components/Reveal";
import {
  DeliverySection,
  FaqSection,
  NewsletterSection,
  RecommendedProducts,
  TrustSection,
} from "@/components/sections";

export const metadata = {
  title: "Cart",
  description: "Your Nordic Storefront cart — quantities, promo codes, VAT-inclusive totals and free shipping over 999 kr.",
};

export default function CartPage() {
  return (
    <>
      <p className="breadcrumb">
        <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
        <span aria-current="page">Cart</span>
      </p>
      <Reveal>
        <div className="page-hero">
          <p className="eyebrow">Almost home</p>
          <h1>Your cart</h1>
          <p className="lead">
            Prices include 25% VAT. Shipping is free over 999 kr — and NORDIC10 takes 10% off in
            this demo.
          </p>
        </div>
      </Reveal>
      <CartView />
      <DeliverySection />
      <TrustSection />
      <RecommendedProducts title="Complete your order" eyebrow="Pairs well with" />
      <FaqSection limit={4} />
      <NewsletterSection />
    </>
  );
}
