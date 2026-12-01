"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { SERVICES, serviceHref } from "@/app/lib/site";
import { INDUSTRY_PAGES, industryHref } from "@/app/lib/industries";

const MENUS = {
  services: { label: "Services", items: SERVICES.map((s) => ({ href: serviceHref(s.slug), label: s.title })) },
  industries: { label: "Industries", items: INDUSTRY_PAGES.map((p) => ({ href: industryHref(p.slug), label: p.short })) },
} as const;
type MenuId = keyof typeof MENUS;

const NAV = [
  { label: "About", href: "/aboutus" },
  { label: "Journal", href: "/journal" },
];

export default function Header() {
  const [openMenu, setOpenMenu] = useState<MenuId | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const dropdown = (id: MenuId) => {
    const m = MENUS[id];
    const open = openMenu === id;
    return (
      <div className="relative">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={`${id}-menu`}
          onClick={() => setOpenMenu(open ? null : id)}
          className="flex items-center gap-1.5 hover:text-wine"
        >
          {m.label}
          <svg
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            aria-hidden="true"
            className={`transition-transform ${open ? "rotate-180" : ""}`}
          >
            <path d="M6 9l6 6 6-6" />
          </svg>
        </button>
        {open && (
          <div
            id={`${id}-menu`}
            className="absolute -left-6 top-10 w-[300px] rounded-[18px] border border-[#e0d3c2] bg-cream p-2.5 shadow-[0_24px_50px_rgba(25,23,21,.18)]"
          >
            {m.items.map((it) => (
              <Link
                key={it.href}
                href={it.href}
                onClick={() => setOpenMenu(null)}
                className="block rounded-xl px-4 py-3 font-display text-[16px] font-semibold text-ink hover:bg-cream-deep hover:text-wine"
              >
                {it.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#e0d3c2] bg-cream/95 px-[5%] backdrop-blur">
      <div className="mx-auto flex max-w-[1320px] items-center justify-between gap-6 py-4">
        <Link href="/" className="flex items-center gap-3" aria-label="Humanverse home">
          <Image
            src="/humanverse-mark-maroon.png"
            alt=""
            width={40}
            height={42}
            priority
          />
          <span className="flex flex-col leading-tight">
            <span className="font-display text-lg font-medium tracking-[0.25em]">
              HUMAN<span className="text-wine">V</span>ERSE
            </span>
            <span className="text-[9px] tracking-[0.3em] text-subtle">DIGITAL MARKETING</span>
          </span>
        </Link>

        <nav ref={navRef} aria-label="Main" className="hidden items-center gap-8 text-[15px] text-[#3a302c] lg:flex">
          {dropdown("services")}
          <Link href="/work" className="hover:text-wine">
            Work
          </Link>
          {dropdown("industries")}
          {NAV.map((n) => (
            <Link key={n.label} href={n.href} className="hover:text-wine">
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="hidden items-center gap-2.5 rounded-full bg-ink px-5 py-3 text-[15px] font-semibold text-cream hover:bg-wine sm:flex"
          >
            Book a Call <span className="h-2 w-2 rounded-full bg-sand" aria-hidden="true" />
          </Link>
          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-ink lg:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileOpen((o) => !o)}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              {mobileOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav id="mobile-menu" aria-label="Mobile" className="border-t border-[#e0d3c2] px-[5%] pb-8 pt-4 lg:hidden">
          {(Object.keys(MENUS) as MenuId[]).map((id) => (
            <div key={id}>
              <p className="mb-2 text-xs font-bold tracking-[0.2em] text-wine">{MENUS[id].label.toUpperCase()}</p>
              <ul className="mb-6 flex flex-col">
                {MENUS[id].items.map((it) => (
                  <li key={it.href}>
                    <Link
                      href={it.href}
                      onClick={() => setMobileOpen(false)}
                      className="block border-b border-line py-3 font-display text-lg font-semibold"
                    >
                      {it.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <ul className="flex flex-col gap-3 text-lg">
            <li>
              <Link href="/work" onClick={() => setMobileOpen(false)}>
                Work
              </Link>
            </li>
            {NAV.map((n) => (
              <li key={n.label}>
                <Link href={n.href} onClick={() => setMobileOpen(false)}>
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/contact"
            className="mt-6 inline-flex rounded-full bg-wine px-6 py-3.5 font-semibold text-cream"
          >
            Book a Free Audit
          </Link>
        </nav>
      )}
    </header>
  );
}
