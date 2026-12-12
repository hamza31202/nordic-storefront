import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/Reveal";
import { faqs } from "@/lib/content";
import {
  BenefitsSection,
  HelpCardsSection,
  NewsletterSection,
  TestimonialsSection,
} from "@/components/sections";

export const metadata = {
  title: "Contact",
  description:
    "Contact Nordic Storefront — delivery, returns, warranty and promo-code answers, plus a demo contact form with real validation.",
};

export default function ContactPage() {
  return (
    <>
      <p className="breadcrumb">
        <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
        <span aria-current="page">Contact</span>
      </p>

      <Reveal>
        <div className="page-hero">
          <p className="eyebrow">We reply within one business day</p>
          <h1>Contact us</h1>
          <p className="lead">
            Questions about an order, a material, or which lamp suits a dark corner? Write to us —
            or check the answers below first.
          </p>
        </div>
      </Reveal>

      <div className="contact-layout">
        <Reveal>
          <section aria-labelledby="contact-form-heading">
            <h2 id="contact-form-heading">Send a message</h2>
            <ContactForm />
          </section>
        </Reveal>

        <Reveal delay={100}>
          <aside className="contact-info" aria-labelledby="visit-heading">
            <h2 id="visit-heading">Visit the atelier</h2>
            <address>
              Nordic Storefront Atelier<br />
              Magasinsgatan 12<br />
              411 18 Gothenburg, Sweden
            </address>
            <ul className="info-list">
              <li><strong>Opening hours:</strong> Mon–Sat, 10:00–18:00</li>
              <li><strong>Email:</strong> <a href="mailto:hej@nordic-storefront.example">hej@nordic-storefront.example</a></li>
              <li><strong>Phone:</strong> +46 31 000 000 (demo number)</li>
              <li><strong>Returns:</strong> free label in every parcel, 30 days</li>
            </ul>
            <div className="atelier-art" aria-hidden="true">
              <span>◆</span>
              <p>Gothenburg · Stockholm · Malmö</p>
            </div>
          </aside>
        </Reveal>
      </div>

      <HelpCardsSection />
      <BenefitsSection title="Before you write" />
      <section aria-labelledby="faq-heading" className="section" id="faq">
        <Reveal>
          <div className="section-head">
            <p className="eyebrow">Good to know</p>
            <h2 id="faq-heading">Frequently asked questions</h2>
          </div>
        </Reveal>
        <div className="faq-list">
          {faqs.map((faq, index) => (
            <Reveal key={faq.question} delay={index * 60}>
              <details className="faq-item">
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </section>
      <TestimonialsSection />
      <NewsletterSection />
    </>
  );
}