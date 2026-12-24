import Link from "next/link";
import Image from "next/image";
import { company } from "../lib/company";

export default function SiteFooter() {
  return <footer className="site-footer">
    <div className="wrap footer-main">
      <div><Link href="/" className="footer-logo-tile" aria-label="ELINA home"><Image src="/images/elina-logo.png" alt="ELINA Commercial Kitchen & Bar Equipment" width={100} height={91} className="brand-logo" /></Link></div>
      <div className="footer-links"><Link href="/#manufacturing">Manufacturing</Link><Link href="/#equipment">Equipment</Link><Link href="/#design">Design & MEP</Link><Link href="/contact">Contact</Link></div>
    </div>
    <div className="wrap footer-contact">
      <div><h3>Our location</h3><address>{company.address.map(line => <span key={line}>{line}</span>)}</address></div>
      <div><h3>Call us</h3><a href={"tel:" + company.mainTel}>Main · {company.mainPhone}</a><a href={"tel:" + company.salesTel}>Sales · {company.salesPhone}</a></div>
      <div><h3>Email us</h3><a href={"mailto:" + company.generalEmail}>General · {company.generalEmail}</a><a href={"mailto:" + company.salesEmail}>Sales · {company.salesEmail}</a></div>
      <div><h3>Follow ELINA</h3>{company.socials.map(s => <a href={s.url} key={s.name}>{s.name} ↗</a>)}</div>
    </div>
    <div className="wrap footer-bottom">© ELINA. All rights reserved.</div>
  </footer>;
}
