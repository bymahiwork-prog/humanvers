import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/app/Components/site/Header";
import TickerAndClients from "@/app/Components/homepage/TickerAndClients";
import { FAQS, SERVICES, SITE, serviceHref } from "@/app/lib/site";

// Preview of the reference-inspired homepage layout. Not indexed until it replaces "/".
export const metadata: Metadata = {
  title: { absolute: "Humanverse | AI-Powered Digital Marketing Agency" },
  robots: { index: false, follow: false },
};

const H2 = "font-wide text-[clamp(24px,2.8vw,38px)] font-medium uppercase leading-[1.1] tracking-[0.01em]";
const LABEL = "text-[11px] font-semibold tracking-[0.3em]";
const FRAME = "rounded-[28px] border border-line";

const HERO_IMAGES = [
  "/work/photoshoots/fnb-coupe-cocktail.jpg",
  "/work/photoshoots/fnb-salmon-toast.jpg",
  "/work/photoshoots/fnb-old-fashioned.jpg",
];

const PILLARS = [
  { n: "01", title: "AI speed", body: "Research, AI video and testing, so we try more ideas than a traditional agency." },
  { n: "02", title: "Human taste", body: "Real shoots and storytelling. The part people actually feel and remember." },
  { n: "03", title: "One team", body: "Content, ads, search and websites under one roof. Nothing lost in handoffs." },
];

// Bento gallery: position classes per tile on desktop.
const GALLERY = [
  { src: "/work/photoshoots/fnb-cocktail-lineup.jpg", cls: "lg:row-span-2" },
  { src: "/work/grids/seezen.jpg", cls: "" },
  { src: "/work/photoshoots/fnb-tartlets.jpg", cls: "" },
  { src: "/work/grids/mayfair.jpg", cls: "lg:row-span-2" },
  { src: "/work/photoshoots/fnb-martini-table.jpg", cls: "col-span-2" },
  { src: "/work/photoshoots/fnb-croissant-tea.jpg", cls: "" },
  { src: "/work/grids/omora.jpg", cls: "" },
  { src: "/work/photoshoots/fnb-garnish-pinch.jpg", cls: "" },
  { src: "/work/grids/monet.jpg", cls: "" },
];

const STORIES = [
  { client: "Effortless Events", what: "Google Ads", body: "200 conversations in the first 30 days, from search ads built around how couples plan events." },
  { client: "Seezen", what: "Social, Meta ads & website", body: "A café feed with a clear look, ads that bring people in, and a website to match." },
  { client: "IBCA", what: "Social media", body: "Grids, statics and reels for a bakery & culinary academy, posted every week." },
  { client: "REZORA", what: "Shopify store", body: "A UK cookware store built for search and AI answers from day one." },
];

const STATS = [
  { k: "Proven", v: "200", body: "conversations in 30 days for Effortless Events", tilt: "-rotate-3 lg:mt-0" },
  { k: "Trusted by", v: "8", body: "brands across F&B, events and product", tilt: "rotate-2 lg:mt-16" },
  { k: "Working", v: "Worldwide", body: "remote first, and we travel for shoots", tilt: "-rotate-2 lg:mt-4" },
];

export default function HomeV2() {
  return (
    <>
      <Header />
      <main className="overflow-x-hidden bg-cream px-[3%] py-6">
        <div className={`${FRAME} mx-auto flex max-w-[1400px] flex-col gap-20 px-[4%] py-8 md:gap-24 md:py-10`}>
          {/* Hero */}
          <section className="relative isolate min-h-[560px] overflow-hidden rounded-[24px] bg-ink text-cream md:min-h-[620px]">
            <div aria-hidden className="absolute inset-0 -z-10 grid grid-cols-3">
              {HERO_IMAGES.map((src, i) => (
                <div key={src} className="relative">
                  <Image src={src} alt="" fill priority sizes="34vw" className="object-cover" />
                  {i > 0 && <span className="absolute inset-y-0 left-0 w-px bg-ink/60" />}
                </div>
              ))}
            </div>
            <div
              aria-hidden
              className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(25,23,21,.85)_0%,rgba(25,23,21,.35)_45%,rgba(25,23,21,.9)_100%)]"
            />
            <div className="flex min-h-[560px] flex-col justify-between gap-10 p-7 md:min-h-[620px] md:p-12">
              <div className="flex max-w-[760px] flex-col gap-4">
                <h1 className="font-wide text-[clamp(30px,4.2vw,58px)] font-medium uppercase leading-[1.05]">
                  AI-powered marketing,
                  <span className="block text-[0.55em] leading-[1.25] text-sand">that feels human.</span>
                </h1>
                <p className="max-w-[440px] text-[15px] leading-relaxed text-cream/85 md:text-base">
                  Social media, photoshoots, ads, search and websites for F&amp;B, hospitality and product brands
                  worldwide.
                </p>
              </div>
              <div className="flex flex-col gap-4">
                <p className="text-sm text-cream/80">Free 20-minute audit on your first call</p>
                <Link
                  href="/contact"
                  className="w-fit rounded-full bg-wine px-8 py-4 text-[13px] font-semibold tracking-[0.2em] text-cream transition-colors hover:bg-wine-deep"
                >
                  BOOK A FREE AUDIT
                </Link>
              </div>
            </div>
          </section>
        </div>
      </main>

      <TickerAndClients />

      <main className="overflow-x-hidden bg-cream px-[3%] py-6">
        <div className={`${FRAME} mx-auto flex max-w-[1400px] flex-col gap-20 px-[4%] py-12 md:gap-28 md:py-16`}>
          {/* Who we are */}
          <section className="grid gap-8 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-12">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[20px] md:aspect-auto md:min-h-[460px]">
              <Image src="/about/bts-studio-shoot.jpg" alt="A Humanverse studio shoot" fill sizes="(min-width:768px) 40vw, 100vw" className="object-cover" />
            </div>
            <div className="flex flex-col gap-6">
              <h2 className={H2}>Who we are</h2>
              <p className="font-serif text-[clamp(22px,2vw,28px)] italic leading-snug text-wine">
                “Marketing is not just posting. It’s how your brand makes people feel.”
              </p>
              <p className="max-w-[560px] text-[15px] leading-relaxed text-muted">
                Humanverse is an AI-powered digital marketing agency founded by Mahi &amp; Mayank. We plan, shoot,
                post, advertise and build websites for brands that want to look as good as they actually are.
              </p>
              <Link href="/about" className="w-fit border-b border-ink pb-1 text-[12px] font-semibold tracking-[0.2em] hover:border-wine hover:text-wine">
                MORE ABOUT US →
              </Link>
              <div className="mt-2 grid gap-3 sm:grid-cols-3">
                {PILLARS.map((p) => (
                  <div key={p.n} className="flex flex-col gap-3 rounded-[18px] border border-line p-5">
                    <div className="flex items-baseline justify-between">
                      <h3 className="font-wide text-[13px] font-medium uppercase tracking-[0.04em] text-wine">{p.title}</h3>
                      <span className="text-[11px] text-subtle">{p.n}</span>
                    </div>
                    <p className="text-[13.5px] leading-relaxed text-muted">{p.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Gallery */}
          <section className="flex flex-col gap-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className={H2}>Our work</h2>
              <Link href="/work" className="border-b border-ink pb-1 text-[12px] font-semibold tracking-[0.2em] hover:border-wine hover:text-wine">
                SEE ALL WORK →
              </Link>
            </div>
            <div className="grid auto-rows-[160px] grid-cols-2 gap-3 md:auto-rows-[200px] lg:grid-cols-4">
              {GALLERY.map((g) => (
                <div key={g.src} className={`relative overflow-hidden rounded-[16px] ${g.cls}`}>
                  <Image src={g.src} alt="" fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover transition-transform duration-500 hover:scale-[1.04]" />
                </div>
              ))}
            </div>
          </section>

          {/* Client stories */}
          <section className="flex flex-col gap-8">
            <h2 className={H2}>What we did for them</h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {STORIES.map((s) => (
                <article key={s.client} className="relative flex flex-col gap-4 overflow-hidden rounded-[18px] border border-line p-6">
                  <span aria-hidden className="absolute right-0 top-0 h-10 w-10 rounded-bl-[18px] bg-cream-deep" />
                  <div className="flex items-center gap-3">
                    <span aria-hidden className="grid h-10 w-10 place-items-center rounded-full bg-wine font-serif text-lg italic text-cream">
                      {s.client[0]}
                    </span>
                    <div>
                      <h3 className="text-[15px] font-semibold">{s.client}</h3>
                      <p className="text-[11px] font-semibold tracking-[0.15em] text-wine">{s.what.toUpperCase()}</p>
                    </div>
                  </div>
                  <p className="text-[14px] leading-relaxed text-muted">{s.body}</p>
                </article>
              ))}
            </div>
          </section>

          {/* Tilted stat cards */}
          <section className="relative flex flex-col items-center gap-10 overflow-hidden rounded-[24px] border border-line px-5 py-14 text-center md:py-16">
            <div
              aria-hidden
              className="absolute inset-0 -z-10 opacity-60 [background-image:linear-gradient(var(--color-line)_1px,transparent_1px),linear-gradient(90deg,var(--color-line)_1px,transparent_1px)] [background-size:64px_64px]"
            />
            <h2 className={H2}>Why brands stay</h2>
            <div className="flex flex-wrap justify-center gap-6 lg:gap-10">
              {STATS.map((s) => (
                <div key={s.k} className={`flex w-[230px] flex-col gap-3 rounded-[18px] bg-wine px-5 py-7 text-cream shadow-[0_20px_40px_rgba(112,37,31,.25)] ${s.tilt}`}>
                  <span className={`${LABEL} text-sand`}>{s.k.toUpperCase()}</span>
                  <span className={`font-wide font-medium leading-none ${s.v.length > 4 ? "text-[22px]" : "text-[clamp(28px,2.6vw,36px)]"}`}>{s.v}</span>
                  <span className="text-[13px] leading-snug text-[#e6d6c6]">{s.body}</span>
                </div>
              ))}
            </div>
            <Link href="/contact" className="rounded-full bg-wine px-8 py-4 text-[13px] font-semibold tracking-[0.2em] text-cream hover:bg-wine-deep">
              BOOK A FREE AUDIT
            </Link>
          </section>

          {/* Services price-list style */}
          <section className="grid gap-10 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:gap-12">
            <div className="flex flex-col gap-8">
              <h2 className={H2}>Services</h2>
              <ul className="flex flex-col">
                {SERVICES.map((s) => (
                  <li key={s.slug}>
                    <Link href={serviceHref(s.slug)} className="group flex items-baseline gap-3 py-3.5">
                      <span className="text-[15px] font-medium transition-colors group-hover:text-wine md:text-base">{s.title}</span>
                      <span aria-hidden className="mb-1 flex-1 border-b border-dotted border-subtle/60" />
                      <span className="text-[13px] font-semibold text-wine transition-transform group-hover:translate-x-1">→</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href="/contact" className="w-fit rounded-full bg-wine px-8 py-4 text-[13px] font-semibold tracking-[0.2em] text-cream hover:bg-wine-deep">
                GET A QUOTE
              </Link>
            </div>
            <div className="relative min-h-[360px] overflow-hidden rounded-[20px]">
              <Image src="/work/photoshoots/fnb-honey-spoon.jpg" alt="" fill sizes="(min-width:768px) 40vw, 100vw" className="object-cover" />
            </div>
          </section>

          {/* FAQ */}
          <section className="mx-auto flex w-full max-w-[860px] flex-col items-center gap-8">
            <h2 className={`${H2} text-center`}>Frequently asked questions</h2>
            <div className="flex w-full flex-col gap-2">
              {FAQS.map((f, i) => (
                <details
                  key={f.q}
                  open={i === 0}
                  className="group rounded-[14px] border border-line px-5 py-4 transition-colors open:border-wine open:bg-wine open:text-cream"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6">
                    <h3 className="text-[13px] font-semibold uppercase tracking-[0.08em] md:text-sm">{f.q}</h3>
                    <span aria-hidden className="text-lg transition-transform group-open:rotate-180">⌄</span>
                  </summary>
                  <p className="mt-3 text-[15px] leading-relaxed text-[#ecdccb]">{f.a}</p>
                </details>
              ))}
            </div>
          </section>

          {/* Contact */}
          <section className="flex flex-col gap-8">
            <h2 className={`${H2} text-center`}>Contact</h2>
            <div className="grid overflow-hidden rounded-[24px] bg-cream-deep md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
              <div className="flex flex-col gap-6 p-7 md:p-10">
                <p className="font-wide text-[15px] font-medium uppercase leading-snug">Book a call or ask us anything</p>
                <div className="flex gap-2">
                  <a href={SITE.whatsappHref} className="rounded-full bg-wine px-4 py-2 text-[12px] font-semibold text-cream">WhatsApp</a>
                  <a href={`mailto:${SITE.email}`} className="rounded-full bg-wine px-4 py-2 text-[12px] font-semibold text-cream">Email</a>
                  <a href="https://www.instagram.com/humanverse_official" className="rounded-full bg-wine px-4 py-2 text-[12px] font-semibold text-cream">Instagram</a>
                </div>
                <div className="flex flex-col gap-1 text-[15px]">
                  <a href={`tel:${SITE.phone.replace(/\s/g, "")}`} className="font-wide text-lg font-medium">{SITE.phone}</a>
                  <a href={`mailto:${SITE.email}`} className="text-muted">{SITE.email}</a>
                  <p className="text-muted">Working worldwide · we travel for shoots</p>
                </div>
                <Link href="/contact" className="w-fit rounded-full bg-wine px-8 py-4 text-[13px] font-semibold tracking-[0.2em] text-cream hover:bg-wine-deep">
                  BOOK A FREE AUDIT
                </Link>
              </div>
              <div className="relative min-h-[300px]">
                <Image src="/work/photoshoots/fnb-cocktail-lineup.jpg" alt="" fill sizes="(min-width:768px) 55vw, 100vw" className="object-cover" />
              </div>
            </div>
          </section>

          {/* Wordmark footer card */}
          <footer className="flex flex-col gap-8 rounded-[24px] bg-cream-deep p-7 md:p-10">
            <div className="flex flex-wrap justify-center gap-x-8 gap-y-2 text-[13px] text-muted">
              <Link href="/work" className="hover:text-wine">Work</Link>
              <Link href={serviceHref(SERVICES[0].slug)} className="hover:text-wine">Services</Link>
              <Link href="/industries/restaurant-marketing" className="hover:text-wine">F&amp;B &amp; Hospitality</Link>
              <Link href="/industries/d2c-marketing" className="hover:text-wine">Product &amp; D2C</Link>
              <Link href="/about" className="hover:text-wine">About</Link>
              <Link href="/journal" className="hover:text-wine">Journal</Link>
            </div>
            <div className="flex flex-col gap-2">
              <span className={`${LABEL} text-subtle`}>AI-POWERED DIGITAL MARKETING</span>
              <span className="font-wide text-[clamp(30px,8.4vw,124px)] font-semibold uppercase leading-[0.9] tracking-[-0.02em] text-wine">
                Humanverse
              </span>
            </div>
            <div className="flex flex-wrap justify-between gap-x-8 gap-y-2 border-t border-line pt-5 text-[13px] text-muted">
              <span>{SITE.phone}</span>
              <span>{SITE.email}</span>
              <span>© {new Date().getFullYear()} Humanverse. All rights reserved.</span>
            </div>
          </footer>
        </div>
      </main>
    </>
  );
}
