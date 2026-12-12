import "./globals.css";
import CartProviderWrapper from "@/components/CartProviderWrapper";
import Footer from "@/components/Footer";
import Header from "@/components/Header";

export const metadata = {
  metadataBase: new URL("https://nordic-storefront.netlify.app"),
  title: { default: "Nordic Storefront — Swedish design for everyday rituals", template: "%s · Nordic Storefront" },
  description:
    "A Next.js e-commerce demo for a fictional Swedish home-goods brand: wool, oak, stoneware and light, priced in SEK including VAT.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <CartProviderWrapper>
          <Header />
          <main id="main" className="container">
            {children}
          </main>
          <Footer />
        </CartProviderWrapper>
      </body>
    </html>
  );
}
