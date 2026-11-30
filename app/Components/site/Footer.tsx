import Image from "next/image";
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
      <div className="mx-auto mt-12 flex max-w-[1320px] flex-wrap items-center justify-between gap-4 border-t border-[#3a3430] py-6">
        <Link href="/" className="flex items-center gap-3" aria-label="Humanverse home">
          <Image
            src="/humanverse-mark-sand.png"
            alt=""
            width={28}
            height={29}
            className="animate-spin-slow"
          />
          <span className="font-display text-sm font-medium tracking-[0.25em] text-cream">
            HUMAN<span className="text-sand">V</span>ERSE
          </span>
        </Link>
        <p className="text-[13px] text-[#a8988c]">
          © {new Date().getFullYear()} Humanverse. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
