import CheckoutForm from "@/components/CheckoutForm";

export const metadata = { title: "Checkout" };

export default function CheckoutPage() {
  return (
    <>
      <h1>Checkout</h1>
      <p className="lead">
        Demo checkout with real form validation — including Swedish postal codes. No payment is
        processed.
      </p>
      <CheckoutForm />
    </>
  );
}
