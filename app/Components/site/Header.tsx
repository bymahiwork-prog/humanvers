"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { SERVICES, serviceHref } from "@/app/lib/site";

const NAV = [
  { label: "Work", href: "/work" },
  { label: "Industries", href: "/#industries" },
  { label: "About", href: "/aboutus" },
  { label: "Journal", href: "/journal" },
];

export default function Header() {
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (dropRef.current && !dropRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setServicesOpen(false);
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

  return (
    <header className="sticky top-0 z-50 border-b border-[#e0d3c2] bg-cream/95 backdrop-blur">
      <div className="mx-auto flex max-w-[1320px] items-center justify-between gap-6 px-[5%] py-4 xl:px-0">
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

        <nav aria-label="Main" className="hidden items-center gap-8 text-[15px] text-[#3a302c] lg:flex">
          <div ref={dropRef} className="relative">
            <button
              type="button"
              aria-expanded={servicesOpen}
              aria-controls="services-menu"
              onClick={() => setServicesOpen((o) => !o)}
              className="flex items-center gap-1.5 hover:text-wine"
            >
              Services
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                aria-hidden="true"
                className={`transition-transform ${servicesOpen ? "rotate-180" : ""}`}
              >
                <path d="M6 9l6 6 6-6" />
              </svg>
            </button>
            {servicesOpen && (
              <div
                id="services-menu"
                className="absolute -left-6 top-10 w-[380px] rounded-[20px] border border-[#e0d3c2] bg-cream p-2.5 shadow-[0_24px_50px_rgba(25,23,21,.18)]"
              >
                {SERVICES.map((s) => (
                  <Link
                    key={s.slug}
                    href={serviceHref(s.slug)}
                    onClick={() => setServicesOpen(false)}
                    className="flex items-baseline gap-4 rounded-[14px] px-4 py-3.5 hover:bg-cream-deep"
                  >
                    <span className="w-7 font-serif text-xl italic text-wine">{s.n}</span>
                    <span className="flex flex-col gap-0.5">
                      <span className="font-display text-[17px] font-bold text-ink">{s.title}</span>
                      <span className="text-[13px] text-subtle">{s.menu}</span>
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>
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
          <p className="mb-2 text-xs font-bold tracking-[0.2em] text-wine">SERVICES</p>
          <ul className="mb-6 flex flex-col">
            {SERVICES.map((s) => (
              <li key={s.slug}>
                <Link
                  href={serviceHref(s.slug)}
                  onClick={() => setMobileOpen(false)}
                  className="block border-b border-line py-3 font-display text-lg font-semibold"
                >
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="flex flex-col gap-3 text-lg">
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
