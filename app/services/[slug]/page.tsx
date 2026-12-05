import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/app/Components/site/Header";
import Footer from "@/app/Components/site/Footer";
import { FinalCta } from "@/app/Components/homepage/QuotesFaqCta";
import WebPortfolio from "@/app/Components/service/WebPortfolio";
import { Row } from "@/app/Components/work/Showcase";
import { HOME_ROW } from "@/app/lib/work";
import { SERVICE_PAGES, getServicePage } from "@/app/lib/services";
import { SERVICES, SITE, serviceHref } from "@/app/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICE_PAGES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = getServicePage(slug);
  if (!page) return {};
  return {
    title: { absolute: page.metaTitle },
    description: page.metaDescription,
    alternates: { canonical: serviceHref(slug) },
    openGraph: { title: page.metaTitle, description: page.metaDescription, url: serviceHref(slug), images: ["/og.jpg"] },
  };
}

const ld = (data: object) => ({ __html: JSON.stringify(data).replace(/</g, "\\u003c") });

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = getServicePage(slug);
  if (!page) notFound();

  const others = SERVICES.filter((s) => s.slug !== slug);

  const serviceLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: page.h1,
    description: page.metaDescription,
    url: `${SITE.url}${serviceHref(slug)}`,
    areaServed: "Worldwide",
    provider: { "@type": "MarketingAgency", name: "Humanverse", url: SITE.url },
  };
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: page.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  const crumbsLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
      { "@type": "ListItem", position: 2, name: page.h1, item: `${SITE.url}${serviceHref(slug)}` },
    ],
  };

  return (
    <>
      <Header />
      <main id="main" className="overflow-x-hidden">
        <script type="application/ld+json" dangerouslySetInnerHTML={ld(serviceLd)} />
        <script type="application/ld+json" dangerouslySetInnerHTML={ld(faqLd)} />
        <script type="application/ld+json" dangerouslySetInnerHTML={ld(crumbsLd)} />

        {/* Hero */}
        <section className="px-[5%] pb-24 pt-16">
          <div className="mx-auto flex max-w-[1320px] flex-wrap items-center gap-14">
            <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-7">
              <nav aria-label="Breadcrumb" className="text-[13px] font-semibold tracking-[0.15em] text-subtle">
                <Link href="/" className="hover:text-wine">HOME</Link> / SERVICES / {page.n}
              </nav>
              <p className="font-display text-[clamp(40px,5.5vw,84px)] font-extrabold leading-[0.95] tracking-[-0.03em]">
                {page.display[0]} <span className="accent text-wine">{page.display[1]}</span>
              </p>
              <h1 className="border-l-[3px] border-wine pl-4 text-lg font-semibold">{page.h1}</h1>
              <p className="max-w-[540px] text-lg leading-relaxed text-muted">{page.intro}</p>
              <div className="flex flex-wrap gap-3.5">
                <Link href="/contact" className="rounded-full bg-wine px-7 py-4 font-semibold text-cream hover:bg-wine-deep">
                  Get a Free Audit
                </Link>
                <a
                  href={SITE.whatsappHref}
                  className="rounded-full border-[1.5px] border-ink px-7 py-4 font-semibold hover:bg-ink hover:text-cream"
                >
                  Chat on WhatsApp
                </a>
              </div>
            </div>
            <div aria-hidden="true" className={`relative flex-[1_1_380px] ${page.visual.wide ? "pb-28" : "pb-16"}`}>
              {page.visual.img ? (
                <div
                  className={`relative -rotate-3 overflow-hidden rounded-3xl border border-[#e0d3c2] bg-cream-deep shadow-[0_24px_50px_rgba(25,23,21,.12)] ${
                    page.visual.wide ? "aspect-[16/10] w-[94%] max-w-[600px]" : "aspect-[4/5] w-[80%] max-w-[420px]"
                  }`}
                >
                  <Image
                    src={page.visual.img}
                    alt=""
                    fill
                    sizes={page.visual.wide ? "600px" : "420px"}
                    className={`object-cover ${page.visual.wide ? "object-top" : ""}`}
                    priority
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-cream/95 px-3 py-1.5 text-[11px] font-bold tracking-[0.15em] text-wine">
                    {page.visual.k1}
                  </span>
                </div>
              ) : (
                <div className="flex w-[94%] max-w-[560px] -rotate-3 flex-col gap-4 rounded-3xl border border-[#e0d3c2] bg-cream p-6 shadow-[0_24px_50px_rgba(25,23,21,.12)]">
                  <span className="flex justify-between text-xs font-bold tracking-[0.15em] text-wine">
                    {page.visual.k1}
                    <span className="font-semibold text-subtle">ILLUSTRATIVE EXAMPLE</span>
                  </span>
                  <div className="flex items-center gap-3 rounded-full border border-line bg-white/70 px-5 py-3 text-[15px] text-ink">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <circle cx="11" cy="11" r="7" />
                      <path d="m20 20-3.5-3.5" />
                    </svg>
                    best café near me
                  </div>
                  {[
                    { name: "Your Café", meta: "★ 4.8 · 1.2k reviews · Open now", top: true },
                    { name: "Another café", meta: "★ 4.3 · 640 reviews" },
                    { name: "Corner bistro", meta: "★ 4.1 · 310 reviews" },
                  ].map((r) => (
                    <div
                      key={r.name}
                      className={`flex items-center justify-between rounded-2xl px-4 py-3 ${r.top ? "bg-wine text-cream" : "bg-cream-deep text-muted"}`}
                    >
                      <span className="flex flex-col">
                        <span className={`text-[15px] font-semibold ${r.top ? "" : "text-ink"}`}>{r.name}</span>
                        <span className={`text-[12.5px] ${r.top ? "text-sand" : ""}`}>{r.meta}</span>
                      </span>
                      {r.top && <span className="text-[11px] font-bold tracking-[0.15em] text-sand">#1</span>}
                    </div>
                  ))}
                </div>
              )}
              <div className={`absolute right-0 flex w-[78%] rotate-3 flex-col gap-3 rounded-3xl bg-ink p-7 text-cream shadow-[0_24px_50px_rgba(25,23,21,.3)] ${page.visual.img ? "bottom-0 max-w-[360px]" : "bottom-0"}`}>
                <span className="text-xs font-bold tracking-[0.15em] text-sand">{page.visual.k2}</span>
                <span className="text-[17px] leading-normal">{page.visual.v2}</span>
              </div>
            </div>
          </div>
        </section>

        {slug === "website-design" && <WebPortfolio />}
        {slug === "social-media-marketing" && (
          <section aria-label="Grids and social creatives we've made" className="pb-20">
            <Row row={HOME_ROW} reverse={false} />
          </section>
        )}

        {/* Pillars */}
        <section className="bg-wine px-[5%] py-24 text-cream">
          <div className="mx-auto max-w-[1320px]">
            <h2 className="accent mb-14 text-[clamp(34px,4.2vw,60px)] leading-[1.05]">
              {page.pillarsHeading[0]}{" "}
              <span className="font-display font-extrabold not-italic tracking-[-0.02em]">{page.pillarsHeading[1]}</span>
            </h2>
            <div className="flex flex-wrap gap-6">
              {page.pillars.map((p) => (
                <div key={p.title} className="flex flex-[1_1_300px] flex-col gap-3.5 border-t-[1.5px] border-sand pt-6">
                  <span className="font-display text-[64px] font-extrabold leading-[0.85] text-transparent [-webkit-text-stroke:1.5px_var(--color-sand)]">
                    {p.n}
                  </span>
                  <h3 className="font-display text-2xl font-bold">{p.title}</h3>
                  <p className="text-base leading-relaxed text-[#e6d6c6]">{p.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Included */}
        <section className="px-[5%] py-24">
          <div className="mx-auto flex max-w-[1320px] flex-wrap gap-14">
            <h2 className="flex-[1_1_300px] font-display text-[clamp(34px,4vw,56px)] font-extrabold leading-[0.95] tracking-[-0.025em]">
              What’s <span className="accent text-wine">included</span>
            </h2>
            <ul className="flex min-w-0 flex-[999_1_560px] flex-wrap gap-x-8">
              {page.included.map((it) => (
                <li key={it} className="flex flex-[1_1_260px] items-start gap-3.5 border-b border-line py-5">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#70251f" strokeWidth="2" aria-hidden="true" className="mt-0.5 flex-none">
                    <path d="M4 12l5 5L20 6" />
                  </svg>
                  <span className="text-[17px]">{it}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-cream-deep px-[5%] py-24">
          <div className="mx-auto max-w-[900px]">
            <h2 className="accent mb-8 text-[clamp(32px,3.6vw,52px)] text-wine">Questions, answered</h2>
            <div className="border-t-[1.5px] border-ink">
              {page.faqs.map((f) => (
                <details key={f.q} className="group border-b border-line py-6">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-display text-xl font-semibold">
                    <h3>{f.q}</h3>
                    <span className="text-2xl text-wine transition-transform group-open:rotate-45" aria-hidden="true">+</span>
                  </summary>
                  <p className="mt-3 text-base leading-relaxed text-muted">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Other services */}
        <section className="px-[5%] py-24">
          <div className="mx-auto max-w-[1320px]">
            <h2 className="mb-10 font-display text-[clamp(30px,3.4vw,48px)] font-extrabold tracking-[-0.02em]">
              More ways we <span className="accent text-wine">grow brands</span>
            </h2>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {others.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={serviceHref(s.slug)}
                    className="flex h-full flex-col gap-2 rounded-2xl border border-line p-5 hover:border-wine hover:bg-cream-deep"
                  >
                    <span className="accent text-xl text-wine">{s.n}</span>
                    <span className="font-display text-lg font-bold leading-tight">{s.title}</span>
                    <span className="text-sm text-subtle">{s.menu}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
