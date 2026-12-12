import Link from "next/link";
import CheckoutForm from "@/components/CheckoutForm";
import Reveal from "@/components/Reveal";
import {
  DeliverySection,
  FaqSection,
  HelpCardsSection,
  NewsletterSection,
  TrustSection,
} from "@/components/sections";

export const metadata = {
  title: "Checkout",
  description: "Demo checkout with real validation, including Swedish postal codes. No payment is processed.",
};

export default function CheckoutPage() {
  return (
    <>
      <p className="breadcrumb">
        <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
        <Link href="/cart">Cart</Link> <span aria-hidden="true">/</span>{" "}
        <span aria-current="page">Checkout</span>
      </p>
      <Reveal>
        <div className="page-hero">
          <p className="eyebrow">Secure demo checkout</p>
          <h1>Checkout</h1>
          <p className="lead">
            Demo checkout with real form validation — including Swedish postal codes. No payment is
            processed and nothing will be shipped.
          </p>
          <ol className="checkout-steps" aria-label="Checkout steps">
            <li>Cart</li>
            <li aria-current="step">Delivery details</li>
            <li>Confirmation</li>
          </ol>
        </div>
      </Reveal>
      <CheckoutForm />
      <DeliverySection />
      <TrustSection title="Payment & security notes" />
      <HelpCardsSection />
      <FaqSection limit={4} />
      <NewsletterSection />
    </>
  );
}
