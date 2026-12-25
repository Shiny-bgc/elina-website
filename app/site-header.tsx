"use client";
import Link from "next/link";
import Image from "next/image";
import { useRef } from "react";
import ThemeSwitcher from "./theme-switcher";

const links = [
  ["About", "/#about"], ["Manufacturing", "/#manufacturing"],
  ["Equipment", "/#equipment"], ["Design & MEP", "/#design"], ["Services", "/#services"], ["Sectors", "/#sectors"],
];

export function Brand() {
  return <Link href="/" className="brand" aria-label="ELINA home">
    <Image src="/images/elina-logo.png" alt="" width={80} height={73} className="brand-logo" priority />
  </Link>;
}

export default function SiteHeader() {
  const menu = useRef<HTMLDetailsElement>(null);
  const closeMenu = () => { if (menu.current) menu.current.open = false; };
  return <header className="site-header">
    <div className="header-inner">
      <Brand />
      <nav className="desktop-nav" aria-label="Main navigation">
        {links.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
      </nav>
      <div className="header-actions"><ThemeSwitcher /><Link className="button header-cta" href="/contact">Request a quote <span aria-hidden="true">↗</span></Link></div>
      <details className="mobile-nav" ref={menu}>
        <summary>Menu <span aria-hidden="true">☰</span></summary>
        <nav aria-label="Mobile navigation">{links.map(([label, href]) => <Link onClick={closeMenu} key={href} href={href}>{label}</Link>)}<Link onClick={closeMenu} href="/contact">Enquire now</Link></nav>
      </details>
    </div>
  </header>;
}
