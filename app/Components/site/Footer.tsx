import Image from "next/image";
import Link from "next/link";
import { SERVICES, SITE, serviceHref } from "@/app/lib/site";
import { BUSINESS, LEGAL_LINKS } from "@/app/lib/legal";
import MotionToggle from "@/app/Components/site/MotionToggle";

export default function Footer() {
  return (
    <footer className="overflow-hidden bg-ink px-[5%] pt-12 text-[#dcc9b6]">
      <div className="mx-auto grid max-w-[1320px] gap-10 border-t border-[#3a3430] pt-10 text-sm leading-7 sm:grid-cols-3">
        <div className="flex flex-col">
          <span className="font-semibold text-cream">Contact</span>
          <a href={SITE.whatsappHref}>WhatsApp +91 82876 44511</a>
          <a href={SITE.phoneHref}>Call {SITE.phone}</a>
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
          <Link href="/about" className="hover:text-cream">About</Link>
          <Link href="/work" className="hover:text-cream">Work</Link>
          <Link href="/journal" className="hover:text-cream">Journal</Link>
          <Link href="/contact" className="hover:text-cream">Contact</Link>
        </div>
      </div>
      <div className="mx-auto mt-12 flex max-w-[1320px] flex-wrap items-center justify-between gap-4 border-t border-[#3a3430] py-6">
        <Link href="/" className="flex items-center gap-3">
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
        <MotionToggle />
      </div>
      <div className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-4 border-t border-[#3a3430] py-6 text-[13px] text-[#a8988c]">
        <nav aria-label="Legal">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {LEGAL_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-cream">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <p>
          © {new Date().getFullYear()} {BUSINESS.tradingName} · Digital marketing agency, {BUSINESS.country} · {BUSINESS.email}
        </p>
      </div>
    </footer>
  );
}
