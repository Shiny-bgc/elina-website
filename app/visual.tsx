import Image from "next/image";

export function Visual({ name, alt, className = "" }: { name: string; alt: string; className?: string }) {
  return <div className={"visual " + className}><Image src={"/images/" + name + ".jpg"} alt={alt} fill sizes={className === "hero-image" ? "100vw" : "(max-width: 760px) 100vw, 55vw"} priority={className === "hero-image"} /></div>;
}

export function Arrow() { return <span aria-hidden="true" className="arrow">↗</span>; }

export function LineIcon({ type }: { type: "factory" | "equipment" | "design" }) {
  const paths = {
    factory: <><path d="M3 27V12l9 5v-7l10 6V5h5l2 22z"/><path d="M8 22h3m5 0h3m5 0h3"/></>,
    equipment: <><rect x="4" y="7" width="24" height="19" rx="2"/><path d="M4 13h24M9 10h1m4 0h1M8 26v3m16-3v3M10 18h12m-12 4h12"/></>,
    design: <><path d="M5 5h22v22H5zM5 13h10V5m0 8v8h12M10 27v-6m10-8v-3"/></>,
  };
  return <svg className="line-icon" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[type]}</svg>;
}
