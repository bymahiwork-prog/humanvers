"use client";

import Image from "next/image";
import Link from "next/link";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
  { name: "Work", href: "/work" },
  { name: "About", href: "/about" },
  { name: "Blog", href: "/blog" },
];

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 z-50 w-full bg-white/80 backdrop-blur-xl border-b border-zinc-200/50">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10">

        {/* Logo */}
        <Link href="/" className="flex items-center">
          <Image
            src="/humanverse-logo.png"
            alt="Humanverse"
            width={220}
            height={50}
            priority
            className="h-10 w-auto"
          />
        </Link>

        {/* Navigation */}
        <nav className="hidden items-center gap-10 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="relative text-sm font-medium text-zinc-700 transition hover:text-violet-600 group"
            >
              {link.name}

              <span className="absolute -bottom-2 left-0 h-[2px] w-0 bg-violet-600 transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </nav>

        {/* CTA */}
        <Link
          href="/contact"
          className="hidden rounded-full bg-zinc-900 px-6 py-3 text-sm font-medium text-white transition hover:bg-violet-600 md:inline-flex"
        >
          Book a Strategy Call →
        </Link>

      </div>
    </header>
  );
}
