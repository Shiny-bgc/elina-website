import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { solutions } from "../../../lib/solutions";
import { guides } from "../../../lib/solution-guides";
import { Arrow, Visual } from "../../visual";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return solutions.map(s => ({ slug: s.slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const solution = solutions.find(item => item.slug === slug);
  return { title: guides[slug]?.title ?? solution?.title ?? "Solution", description: solution ? solution.summary + " Discuss your requirements with ELINA in Bengaluru." : undefined, alternates: { canonical: "/solutions/" + slug } };
}

export default async function SolutionPage({ params }: Props) {
  const { slug } = await params;
  const s = solutions.find(item => item.slug === slug);
  if (!s) notFound();
  const related = solutions.filter(item => item.category === s.category && item.slug !== s.slug).slice(0, 3);
  const guide = guides[s.slug];
  return <main>
    <div className="detail-hero"><div className="wrap"><Link href="/" className="back-link">← Back to home</Link><p className="eyebrow light">{s.category.toUpperCase()} / ELINA</p><h1>{s.title}</h1><p>{s.summary}</p><Link className="button" href={"/contact?interest=" + encodeURIComponent(s.title)}>Enquire about this solution <Arrow /></Link></div></div>
    <section className="section wrap detail-content"><Visual name={s.image} alt={"Illustrative image for " + s.title}/><div><p className="eyebrow">SOLUTION OVERVIEW</p><h2>{guide?.title ?? "Project considerations"}</h2><p className="guide-copy">{guide?.detail}</p><ul className="points">{s.points.map(p => <li key={p}>{p}</li>)}</ul><p className="muted">Discuss your site, specifications and requirements with the ELINA team. Images are illustrative.</p></div></section>
    {related.length > 0 && <section className="section section-tint"><div className="wrap"><p className="eyebrow">CONTINUE EXPLORING</p><h2>Related solutions</h2><div className="related">{related.map(item => <Link href={"/solutions/" + item.slug} key={item.slug}>{item.title} <Arrow /></Link>)}</div></div></section>}
  </main>;
}
