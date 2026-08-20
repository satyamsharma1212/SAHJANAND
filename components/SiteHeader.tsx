"use client";
import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { useState } from "react";

export default function SiteHeader(){
  const [open,setOpen]=useState(false);
  const close=()=>setOpen(false);
  return <header className="header"><div className="container header-inner">
    <Link href="/" className="brand" onClick={close}><span className="mark">S</span><span><strong>SAHJANAND</strong><small>Home Furnishings</small></span></Link>
  <nav className="hidden items-center gap-1 lg:flex">
  {[
    { href: "/sofas", label: "Sofas" },
    { href: "/sofa-sets", label: "Sofa Sets" },
    { href: "/sectional-sofas", label: "Sectionals" },
    { href: "/chairs", label: "Chairs" },
    { href: "/custom", label: "Custom" },
    { href: "/about", label: "About" },
  ].map((item) => (
    <Link
      key={item.href}
      href={item.href}
      onClick={close}
      className="
        group relative rounded-full px-4 py-2.5
        text-[13px] font-medium tracking-wide
        text-neutral-600
        transition-all duration-300
        hover:bg-neutral-100
        hover:text-black
      "
    >
      {item.label}

      {/* Animated underline */}
      <span
        className="
          absolute bottom-1.5 left-1/2 h-px w-0
          -translate-x-1/2
          bg-black
          transition-all duration-300
          group-hover:w-1/2
        "
      />
    </Link>
  ))}
</nav>
    <Link href="/contact" className="btn btn-dark">Get a Quote <ArrowUpRight size={15}/></Link>
    <button className="mobile-menu" aria-label="Menu" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
  </div></header>
}
