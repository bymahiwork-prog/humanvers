import Link from "next/link";
import { SERVICES, SITE, serviceHref } from "@/app/lib/site";

export default function Footer() {
  return (
    <footer className="overflow-hidden bg-ink px-[5%] pt-12 text-[#dcc9b6]">
      <div className="mx-auto grid max-w-[1320px] gap-10 border-t border-[#3a3430] pt-10 text-sm leading-7 sm:grid-cols-3">
        <div className="flex flex-col">
          <span className="font-semibold text-cream">Contact</span>
          <a href={SITE.phoneHref}>{SITE.phone}</a>
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          <a href={SITE.instagramHref}>Instagram {SITE.instagram}</a>
        </div>
        <div className="flex flex-col">
          <span className="font-semibold text-cream">Services</span>
          {SERVICES.map((s) => (
            <Link key={s.slug} href={serviceHref(s.slug)} className="hover:text-cream">
              {s.title}
            </Link>
          ))}
        </div>
        <div className="flex flex-col">
          <span className="font-semibold text-cream">Company</span>
          <Link href="/aboutus" className="hover:text-cream">About</Link>
          <Link href="/work" className="hover:text-cream">Work</Link>
          <Link href="/journal" className="hover:text-cream">Journal</Link>
          <Link href="/contact" className="hover:text-cream">Contact</Link>
        </div>
      </div>
      <div aria-hidden="true" className="mt-12 overflow-hidden border-y border-[#3a3430] py-4">
        <div className="animate-marquee flex w-max gap-10 whitespace-nowrap font-display text-[clamp(28px,3.5vw,48px)] font-extrabold tracking-[-0.02em] text-wine">
          {Array.from({ length: 8 }).map((_, i) => (
            <span key={i} className="flex items-center gap-10">
              HUMANVERSE <span className="accent font-medium text-sand">✦</span>
            </span>
          ))}
        </div>
      </div>
      <p className="py-6 text-center text-[13px] text-[#a8988c]">
        © {new Date().getFullYear()} Humanverse. All rights reserved.
      </p>
    </footer>
  );
}
