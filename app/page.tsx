import Link from "next/link";
import type { Metadata } from "next";
import { solutions } from "../lib/solutions";
import { Arrow, LineIcon, Visual } from "./visual";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const pillars = [
  { type: "factory" as const, title: "Manufacturing", detail: "Precision in every detail", href: "#manufacturing" },
  { type: "equipment" as const, title: "Equipment", detail: "Complete equipment portfolios", href: "#equipment" },
  { type: "design" as const, title: "Design & MEP", detail: "From layout to coordination", href: "#design" },
];

export default function Home() {
  const manufacturing = solutions.filter(s => s.category === "Manufacturing");
  const equipment = solutions.filter(s => s.category === "Equipment");
  const sectors = solutions.filter(s => s.category === "Sectors");
  return <main>
    <section className="hero">
      <Visual name="canopy" alt="Illustrative stainless steel commercial kitchen installation" className="hero-image" />
      <div className="hero-shade" />
      <div className="wrap hero-inner">
        <div className="hero-copy">
          <p className="eyebrow light"><span className="eyebrow-line" /> BENGALURU / EST. 2018</p>
          <h1>Commercial kitchens,<br /><em>built to your layout.</em></h1>
          <p className="hero-description">ELINA manufactures premium kitchen equipment for commercial and residential spaces, with custom fabrication and kitchen design since 2018.</p>
          <div className="actions"><Link href="/contact" className="button">Request a quote <Arrow /></Link><Link href="#equipment" className="button button-outline">Explore equipment <span aria-hidden="true">→</span></Link></div>
        </div>
        <div className="hero-caption"><span className="caption-rule" /> COMMERCIAL & RESIDENTIAL KITCHENS</div>
      </div>
    </section>
    <div className="pillar-band"><div className="wrap pillars">
      {pillars.map(p => <Link href={p.href} className="pillar" key={p.type}><LineIcon type={p.type}/><span><strong>{p.title}</strong><small>{p.detail}</small></span><Arrow /></Link>)}
    </div></div>
    <section className="section wrap about-section" id="about">
      <div><p className="eyebrow">ABOUT ELINA</p><h2>Kitchen equipment manufacturing since 2018.</h2></div>
      <div><p className="lead">Based in Bengaluru, ELINA brings together custom stainless steel fabrication, equipment selection and kitchen planning for commercial and residential projects.</p><Link href="/contact" className="text-link">Discuss your requirements <Arrow /></Link></div>
    </section>
    <section className="story-section" id="our-story">
      <Visual name="fabrication" alt="Illustrative metal fabrication workshop" />
      <div className="story-copy">
        <p className="eyebrow">THE ELINA STORY / SINCE 2018</p>
        <h2>Our story</h2>
        <p>Founded in 2018, Syena Kitchenconceptz Manufacturing Private Limited began with a vision to revolutionize the kitchen equipment industry in India. What started as a small workshop has now grown into a state-of-the-art manufacturing facility.</p>
        <p>Our journey has been marked by continuous innovation, unwavering commitment to quality, and a deep understanding of the evolving needs of commercial and residential kitchens.</p>
        <p>Today, we are proud to be recognized as one of the leading manufacturers of premium kitchen equipment, serving clients across India and beyond.</p>
        <Link href="/contact" className="button">Talk to our team <Arrow /></Link>
      </div>
    </section>
    <section className="section section-tint" id="manufacturing"><div className="wrap">
      <div className="section-top"><div><p className="eyebrow">01 / OUR CAPABILITIES</p><h2>Kitchen equipment manufacturing</h2></div><p>Explore CNC manufacturing, welding and stainless steel fabrication for custom kitchen equipment.</p></div>
      <div className="card-grid four">{manufacturing.map((s, i) => <Link className="solution-card" href={"/solutions/" + s.slug} key={s.slug}>
        <Visual name={s.image} alt={"Illustrative image for " + s.title}/>
        <div className="card-body"><span className="card-index">0{i + 1} / CAPABILITY</span><h3>{s.title}</h3><p>{s.summary}</p><span className="card-link">Explore <Arrow /></span></div>
      </Link>)}</div>
    </div></section>
    <section className="section wrap" id="equipment">
      <div className="section-top"><div><p className="eyebrow">02 / EQUIPMENT PORTFOLIO</p><h2>Commercial kitchen equipment</h2></div><p>Explore custom-built, imported and selected kitchen and bar equipment.</p></div>
      <div className="card-grid four">{equipment.map(s => <Link className="solution-card" href={"/solutions/" + s.slug} key={s.slug}><Visual name={s.image} alt={"Illustrative image for " + s.title}/><div className="card-body"><span className="card-index">EQUIPMENT</span><h3>{s.title}</h3><p>{s.summary}</p><span className="card-link">Explore <Arrow /></span></div></Link>)}</div>
      <div className="tableware-bar"><div><p className="eyebrow">HOSPITALITY TABLEWARE</p><h3>Crockery, Cutlery & Glassware</h3></div><Link href="/solutions/tableware" className="text-link">Explore tableware <Arrow /></Link></div>
    </section>
    <section className="design-section" id="design"><Visual name="commercial" alt="Illustrative commercial kitchen preparation area"/><div className="design-copy"><p className="eyebrow light">03 / DESIGN & ENGINEERING</p><h2>Plan the complete kitchen.</h2><p>Coordinate workflow, equipment placement and MEP requirements from concept through project planning.</p><Link href="/solutions/kitchen-design" className="button">Explore design & MEP <Arrow /></Link></div></section>
    <section className="section section-tint" id="sectors"><div className="wrap">
      <div className="section-top"><div><p className="eyebrow">APPLICATIONS</p><h2>Commercial & residential kitchens</h2></div><p>Explore kitchen planning for hotels, workplaces, institutions and homes.</p></div>
      <div className="sector-list">{sectors.map((s, i) => <Link href={"/solutions/" + s.slug} key={s.slug}><span className="card-index">0{i + 1}</span><h3>{s.title}</h3><p>{s.summary}</p><Arrow /></Link>)}</div>
    </div></section>
    <section className="contact-banner"><div className="wrap"><div><p className="eyebrow light">START A CONVERSATION</p><h2>Planning a kitchen project?</h2></div><Link className="button" href="/contact">Request a quote <Arrow /></Link></div></section>
  </main>;
}
