import Link from "next/link";
import Reveal from "@/components/Reveal";
import { FaqSection, TestimonialsSection } from "@/components/sections";

export const metadata = {
  title: "About",
  description:
    "The story behind Nordic Storefront — a fictional Swedish design brand built around natural materials, small workshops and fewer, better things.",
};

const values = [
  ["Natural first", "Lambswool, flax, solid oak, stoneware and rapeseed wax. If a material cannot age gracefully, we do not use it."],
  ["Made to repair", "Replaceable parts, re-oilable finishes and a 5-year craftsmanship warranty. Broken should never mean binned."],
  ["Honest pricing", "VAT included, shipping stated up front, free over 999 kr. The price you see is the price you pay."],
  ["Small batches", "We produce in small runs with partner workshops, so quality stays high and waste stays low."],
];

const team = [
  ["The Design Studio", "Stockholm", "Shapes, colours and the calm palette every collection starts from."],
  ["The Wood Workshop", "Småland", "Oak and ash furniture, finished with natural oils and softened edges."],
  ["The Textile Atelier", "Borås", "Wool throws and linen woven on looms older than most of us."],
  ["Customer Care", "Gothenburg", "Real humans, one business day reply time, zero scripts."],
];

export default function AboutPage() {
  return (
    <>
      <p className="breadcrumb">
        <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
        <span aria-current="page">About</span>
      </p>

      <Reveal>
        <div className="page-hero">
          <p className="eyebrow">Our story</p>
          <h1>Fewer, better things</h1>
          <p className="lead">
            Nordic Storefront is a fictional Swedish design brand — and a working demonstration of
            a modern e-commerce experience. The story below is invented; the cart, checkout,
            wishlist and code behind it are very real.
          </p>
        </div>
      </Reveal>

      <section aria-labelledby="beginning-heading" className="section story-band">
        <Reveal>
          <div className="story-copy">
            <h2 id="beginning-heading">How it began</h2>
            <p>
              It started in a small Gothenburg apartment with a wobbly side table and a throw that
              pilled within a month. Beautiful objects kept disappointing us — so we imagined a
              store that only sold things we would keep for a decade: solid materials, repairable
              construction and shapes that do not chase trends.
            </p>
            <p>
              Every piece in the collection is designed around a daily ritual: the first coffee,
              the evening lamp, the Sunday stew. Calm objects, honestly priced, delivered without
              plastic.
            </p>
            <Link className="button primary" href="/shop">See the collection</Link>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <ul className="stats-grid">
            <li><strong>12</strong><span>pieces in the collection</span></li>
            <li><strong>4</strong><span>partner workshops</span></li>
            <li><strong>5 years</strong><span>craftsmanship warranty</span></li>
            <li><strong>0</strong><span>plastic in our packaging</span></li>
          </ul>
        </Reveal>
      </section>

      <section aria-labelledby="values-heading" className="section">
        <Reveal>
          <div className="section-head">
            <p className="eyebrow">What we stand for</p>
            <h2 id="values-heading">Our values</h2>
          </div>
        </Reveal>
        <div className="benefits-grid">
          {values.map(([title, text], index) => (
            <Reveal key={title} delay={index * 70}>
              <article className="benefit-card">
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section aria-labelledby="craft-heading" className="section" id="craft">
        <Reveal>
          <div className="section-head">
            <p className="eyebrow">Craftsmanship</p>
            <h2 id="craft-heading">How each piece is made</h2>
          </div>
        </Reveal>
        <div className="craft-grid">
          {[
            ["01 · Materials", "We start with the material, not the sketch — lambswool with recycled fibres, FSC-certified oak, hand-glazed stoneware."],
            ["02 · Making", "Small workshops cut, weave, throw and finish each batch by hand, checking every piece before it is packed."],
            ["03 · Finishing", "Natural oils instead of lacquer, stonewashing instead of chemicals. Surfaces that improve with touch and time."],
            ["04 · Care for life", "Care guides with every order, spare parts on request, and repairs under warranty for five years."],
          ].map(([title, text], index) => (
            <Reveal key={title} delay={index * 70}>
              <article className="craft-step">
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section aria-labelledby="atelier-heading" className="section" id="atelier">
        <Reveal>
          <div className="section-head">
            <p className="eyebrow">The atelier</p>
            <h2 id="atelier-heading">The people behind the pieces</h2>
          </div>
        </Reveal>
        <div className="benefits-grid">
          {team.map(([name, place, text], index) => (
            <Reveal key={name} delay={index * 70}>
              <article className="benefit-card team-card">
                <p className="team-avatar" aria-hidden="true">{name.charAt(4)}</p>
                <h3>{name}</h3>
                <p className="product-category">{place}</p>
                <p>{text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <TestimonialsSection />
      <FaqSection limit={4} />
      <section className="section newsletter-band" aria-labelledby="about-cta-heading">
        <Reveal>
          <div>
            <p className="eyebrow">Ready when you are</p>
            <h2 id="about-cta-heading">Bring a little calm home</h2>
            <p>Free shipping over 999 kr, 30-day returns, and 10% off with NORDIC10 in this demo.</p>
          </div>
        </Reveal>
        <Reveal delay={100}>
          <p className="hero-ctas">
            <Link className="button primary large" href="/shop">Shop the collection</Link>
            <Link className="button large" href="/contact">Talk to us</Link>
          </p>
        </Reveal>
      </section>
    </>
  );
}
