"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { BrandMark } from "@/components/ui/brand-mark";

const navigation = [
  { name: "Work", href: "/project" },
  { name: "Experience", href: "/resume" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export function Header() {
  const pathname = usePathname();
  const menuButton = useRef<HTMLButtonElement>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isCurrent = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="site-header">
      <nav aria-label="Main navigation" className="site-container flex h-[72px] items-center justify-between gap-2 md:h-20 md:gap-4">
        <Link href="/" className="site-wordmark" onClick={() => setMobileMenuOpen(false)}><BrandMark />Guifré Ballester</Link>
        <div className="hidden items-center gap-8 md:flex">
          {navigation.map((item) => <Link key={item.href} href={item.href} className="nav-link" aria-current={isCurrent(item.href) ? "page" : undefined}>{item.name}</Link>)}
        </div>
        <div className="flex shrink-0 items-center gap-1 md:hidden">
          <button ref={menuButton} type="button" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} onKeyDown={(event) => { if (event.key === "Escape") { setMobileMenuOpen(false); menuButton.current?.focus(); } }} className="grid h-11 w-11 shrink-0 place-items-center text-(--color-foreground)" aria-label={mobileMenuOpen ? "Close menu" : "Open menu"} aria-expanded={mobileMenuOpen} aria-controls="mobile-navigation">
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d={mobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M3.75 8h16.5M3.75 16h16.5"} /></svg>
          </button>
        </div>
      </nav>
      <div id="mobile-navigation" hidden={!mobileMenuOpen} className="border-t border-(--color-border) md:hidden" onKeyDown={(event) => { if (event.key === "Escape") { setMobileMenuOpen(false); menuButton.current?.focus(); } }}>
        <nav aria-label="Mobile navigation" className="site-container py-3">
          {navigation.map((item) => <Link key={item.href} href={item.href} onClick={() => setMobileMenuOpen(false)} className="mobile-nav-link block py-3 text-base text-(--color-muted) hover:text-(--color-foreground)" aria-current={isCurrent(item.href) ? "page" : undefined}>{item.name}</Link>)}
        </nav>
      </div>
    </header>
  );
}
