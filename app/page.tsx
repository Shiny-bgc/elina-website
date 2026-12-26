import Link from "next/link";
import type { Metadata } from "next";
import { solutions } from "../lib/solutions";
import { Arrow, LineIcon, Visual } from "./visual";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const pillars = [
  { type: "factory" as const, title: "Manufacturing", detail: "Engineered and fabricated to fit", href: "#manufacturing" },
  { type: "equipment" as const, title: "Equipment", detail: "Integrated kitchen equipment", href: "#equipment" },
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
          <p className="eyebrow light"><span className="eyebrow-line" /> BENGALURU, INDIA / GLOBAL PROJECTS</p>
          <h1>Commercial kitchens,<br /><em>built to your layout.</em></h1>
          <p className="hero-description">ELINA is a commercial kitchen and hospitality solutions manufacturer based in Bengaluru. We bring custom stainless-steel fabrication, equipment integration and kitchen planning together for projects in India and beyond.</p>
          <div className="actions"><Link href="/contact" className="button">Request a quote <Arrow /></Link><Link href="#equipment" className="button button-outline">Explore equipment <span aria-hidden="true">→</span></Link></div>
        </div>
        <div className="hero-caption"><span className="caption-rule" /> GLOBAL COMMERCIAL KITCHEN & HOSPITALITY SOLUTIONS</div>
      </div>
    </section>
    <div className="pillar-band"><div className="wrap pillars">
      {pillars.map(p => <Link href={p.href} className="pillar" key={p.type}><LineIcon type={p.type}/><span><strong>{p.title}</strong><small>{p.detail}</small></span><Arrow /></Link>)}
    </div></div>
    <section className="section wrap about-section" id="about">
      <div><p className="eyebrow">ABOUT ELINA</p><h2>A manufacturer built around the needs of every kitchen.</h2></div>
      <div><p className="lead">From Bengaluru, ELINA combines manufacturing, equipment planning and project design to deliver coordinated commercial kitchen and hospitality solutions for clients in India and beyond.</p><Link href="/contact" className="text-link">Discuss your requirements <Arrow /></Link></div>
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
      <div className="section-top"><div><p className="eyebrow">01 / MANUFACTURING CAPABILITIES & TECHNOLOGY</p><h2>Manufacturing built for kitchen projects</h2></div><p>Explore CNC manufacturing, laser welding and stainless-steel fabrication for equipment made around real project layouts.</p></div>
      <div className="card-grid four">{manufacturing.map((s, i) => <Link className="solution-card" href={"/solutions/" + s.slug} key={s.slug}>
        <Visual name={s.image} alt={"Illustrative image for " + s.title}/>
        <div className="card-body"><span className="card-index">0{i + 1} / CAPABILITY</span><h3>{s.title}</h3><p>{s.summary}</p><span className="card-link">Explore <Arrow /></span></div>
      </Link>)}</div>
    </div></section>
    <section className="section wrap" id="equipment">
      <div className="section-top"><div><p className="eyebrow">02 / EQUIPMENT PORTFOLIO</p><h2>Commercial kitchen equipment</h2></div><p>Browse core equipment categories, then coordinate the right specifications with your kitchen layout and project requirements.</p></div>
      <div className="card-grid four">{equipment.map(s => <Link className="solution-card" href={"/solutions/" + s.slug} key={s.slug}><Visual name={s.image} alt={"Illustrative image for " + s.title}/><div className="card-body"><span className="card-index">EQUIPMENT</span><h3>{s.title}</h3><p>{s.summary}</p><span className="card-link">Explore <Arrow /></span></div></Link>)}</div>
      <div className="tableware-bar"><div><p className="eyebrow">HOSPITALITY TABLEWARE</p><h3>Crockery, Cutlery & Glassware</h3></div><Link href="/solutions/tableware" className="text-link">Explore tableware <Arrow /></Link></div>
    </section>
    <section className="design-section" id="design"><Visual name="commercial" alt="Illustrative commercial kitchen preparation area"/><div className="design-copy"><p className="eyebrow light">03 / DESIGN & ENGINEERING</p><h2>From kitchen planning to project-ready solutions.</h2><p>Coordinate workflow, equipment placement and MEP requirements from concept through project planning.</p><Link href="/solutions/kitchen-design" className="button">Explore design & MEP <Arrow /></Link></div></section>
    <section className="section wrap service-section" id="services">
      <div className="section-top"><div><p className="eyebrow">04 / SERVICE DEPARTMENT</p><h2>Installation and ongoing care.</h2></div><p>Get support for bringing your kitchen equipment into service and keeping it maintained.</p></div>
      <div className="service-cards">
        <article className="service-card"><span className="card-index">01 / INSTALLATION</span><h3>Equipment installation</h3><p>Installation support for commercial kitchen equipment, coordinated with your site layout and project requirements.</p><Link href="/contact?service=installation" className="text-link">Enquire about installation <Arrow /></Link></article>
        <article className="service-card"><span className="card-index">02 / 1 YEAR AMC</span><h3>Annual Maintenance Contract</h3><p>Ask our service department about a one-year AMC for your kitchen equipment and the maintenance coverage for your project.</p><Link href="/contact?service=annual-maintenance" className="text-link">Enquire about 1 year AMC <Arrow /></Link></article>
      </div>
    </section>
    <section className="section section-tint" id="sectors"><div className="wrap">
      <div className="section-top"><div><p className="eyebrow">APPLICATIONS</p><h2>Solutions for hospitality businesses</h2></div><p>Kitchen solutions shaped around the workflow, service model and space of each restaurant, chain or hotel.</p></div>
      <div className="sector-list">{sectors.map((s, i) => <Link href={"/solutions/" + s.slug} key={s.slug}><span className="card-index">0{i + 1}</span><h3>{s.title}</h3><p>{s.summary}</p><Arrow /></Link>)}</div>
    </div></section>
    <section className="contact-banner"><div className="wrap"><div><p className="eyebrow light">START A CONVERSATION</p><h2>Planning a hospitality or commercial kitchen project?</h2></div><Link className="button" href="/contact">Request a quote <Arrow /></Link></div></section>
  </main>;
}
