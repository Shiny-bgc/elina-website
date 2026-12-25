import Link from "next/link";
import Image from "next/image";
import { company } from "../lib/company";

function ContactIcon({ type }: { type: "phone" | "email" | "facebook" | "instagram" | "linkedin" }) {
  const common = { width: 20, height: 20, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true as const };
  if (type === "phone") return <svg {...common}><path d="M21 16.5v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 1.1 3.8 2 2 0 0 1 3.1 1.6h3a2 2 0 0 1 2 1.7c.13.95.36 1.88.7 2.76a2 2 0 0 1-.45 2.11L7.1 9.4a16 16 0 0 0 6 6l1.25-1.25a2 2 0 0 1 2.1-.45c.89.34 1.82.57 2.77.7A2 2 0 0 1 21 16.5Z" /></svg>;
  if (type === "email") return <svg {...common}><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-9 6a2 2 0 0 1-2 0L2 7" /></svg>;
  if (type === "facebook") return <svg {...common} fill="currentColor" stroke="none"><path d="M13.5 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.1H7.3V13h2.8v8h3.4Z" /></svg>;
  if (type === "instagram") return <svg {...common}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.7" r=".8" fill="currentColor" stroke="none" /></svg>;
  return <svg {...common} fill="currentColor" stroke="none"><path d="M5.2 3.4A2.2 2.2 0 1 0 5.2 7.8a2.2 2.2 0 0 0 0-4.4ZM3.3 9.4h3.8V21H3.3V9.4Zm6.2 0h3.6V11h.1c.5-.9 1.7-1.9 3.5-1.9 3.8 0 4.5 2.5 4.5 5.7V21h-3.8v-5.5c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9V21H9.5V9.4Z" /></svg>;
}

const mapQuery = encodeURIComponent(company.address.join(", "));

export default function SiteFooter() {
  return <footer className="site-footer">
    <div className="wrap footer-main">
      <div><Link href="/" className="footer-logo-tile" aria-label="ELINA home"><Image src="/images/elina-logo.png" alt="ELINA Commercial Kitchen & Bar Equipment" width={100} height={91} className="brand-logo" /></Link></div>
      <div className="footer-links"><Link href="/#manufacturing">Manufacturing</Link><Link href="/#equipment">Equipment</Link><Link href="/#design">Design & MEP</Link><Link href="/#services">Services</Link><Link href="/contact">Contact</Link></div>
    </div>
    <div className="wrap footer-contact">
      <div><h3>Our location</h3><address>{company.address.map(line => <span key={line}>{line}</span>)}</address><a className="map-link" href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`} target="_blank" rel="noreferrer">Open in Google Maps <span aria-hidden="true">↗</span></a></div>
      <div><h3><ContactIcon type="phone" /> Call us</h3><a className="contact-line" href={`tel:${company.mainTel}`}>Main · {company.mainPhone}</a><a className="contact-line" href={`tel:${company.salesTel}`}>Sales · {company.salesPhone}</a></div>
      <div><h3><ContactIcon type="email" /> Email us</h3><a className="contact-line" href={`mailto:${company.generalEmail}`}>General · {company.generalEmail}</a><a className="contact-line" href={`mailto:${company.salesEmail}`}>Sales · {company.salesEmail}</a></div>
      <div><h3>Follow ELINA</h3><div className="social-links">{company.socials.map(s => <a href={s.url} key={s.name} aria-label={`ELINA on ${s.name}`} title={s.name} target="_blank" rel="noreferrer"><ContactIcon type={s.name.toLowerCase() as "facebook" | "instagram" | "linkedin"} /></a>)}</div></div>
      <div className="footer-map"><iframe title="Map to ELINA in Bengaluru" src={`https://maps.google.com/maps?q=${mapQuery}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" /></div>
    </div>
    <div className="wrap footer-bottom">© ELINA. All rights reserved.</div>
  </footer>;
}
