import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/app/Components/site/Header";
import Footer from "@/app/Components/site/Footer";
import { FinalCta } from "@/app/Components/homepage/QuotesFaqCta";
import { Row } from "@/app/Components/work/Showcase";
import StillGrid from "@/app/Components/work/StillGrid";
import { INDUSTRY_PAGES, getIndustryPage, industryHref } from "@/app/lib/industries";
import { SERVICES, SITE, serviceHref } from "@/app/lib/site";
import { WORK_TABS } from "@/app/lib/work";

export const dynamicParams = false;

export function generateStaticParams() {
  return INDUSTRY_PAGES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = getIndustryPage(slug);
  if (!page) return {};
  return {
    title: { absolute: page.metaTitle },
    description: page.metaDescription,
    alternates: { canonical: industryHref(slug) },
    openGraph: { title: page.metaTitle, description: page.metaDescription, url: industryHref(slug), images: ["/og.jpg"] },
  };
}

const ld = (data: object) => ({ __html: JSON.stringify(data).replace(/</g, "\\u003c") });

export default async function IndustryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = getIndustryPage(slug);
  if (!page) notFound();

  const services = page.services
    .map((s) => SERVICES.find((x) => x.slug === s))
    .filter((s): s is (typeof SERVICES)[number] => Boolean(s));
  const rows = (WORK_TABS.find((t) => t.id === page.workTab)?.rows ?? []).filter((r) => r.items.length > 0);
  const url = `${SITE.url}${industryHref(slug)}`;

  const serviceLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: page.h1,
    description: page.metaDescription,
    url,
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
      { "@type": "ListItem", position: 2, name: page.h1, item: url },
    ],
  };

  return (
    <>
      <Header />
      <main id="main" className="overflow-x-hidden">
        <script type="application/ld+json" dangerouslySetInnerHTML={ld(serviceLd)} />
        <script type="application/ld+json" dangerouslySetInnerHTML={ld(faqLd)} />
        <script type="application/ld+json" dangerouslySetInnerHTML={ld(crumbsLd)} />

        {/* Banner */}
        <section className="relative isolate overflow-hidden bg-ink text-cream">
          {page.image && (
            <>
              <div aria-hidden className="absolute inset-y-0 right-0 -z-10 w-full md:w-[55%]">
                <Image src={page.image} alt="" fill priority sizes="(min-width:768px) 55vw, 100vw" className="object-cover" />
              </div>
              <div
                aria-hidden
                className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(25,23,21,1)_0%,rgba(25,23,21,.96)_45%,rgba(25,23,21,.35)_100%)]"
              />
            </>
          )}
          <div className="mx-auto flex min-h-[540px] max-w-[1320px] flex-wrap items-center justify-between gap-12 px-[5%] py-20 md:min-h-[600px] xl:px-0">
            <div className="flex max-w-[680px] flex-col gap-7">
              <nav aria-label="Breadcrumb" className="text-[11px] font-semibold tracking-[0.3em] text-sand">
                <Link href="/" className="hover:text-cream">HOME</Link> / INDUSTRIES
              </nav>
              <h1 className="text-[11px] font-semibold tracking-[0.3em] text-sand">{page.h1.toUpperCase()}</h1>
              <p className="font-serif text-[clamp(52px,7vw,104px)] leading-[0.95] tracking-[-0.01em]">
                {page.hook[0]}
                <br />
                <em className="text-sand">{page.hook[1]}</em>
              </p>
              <p className="max-w-[480px] text-base leading-relaxed text-cream/80 md:text-[17px]">{page.intro}</p>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="rounded-full bg-cream px-6 py-4 text-[15px] font-semibold text-wine transition-colors hover:bg-sand"
                >
                  Book a Free Audit →
                </Link>
                <a
                  href="#proof"
                  className="rounded-full border border-sand px-6 py-4 text-[15px] font-semibold text-cream transition-colors hover:bg-cream hover:text-wine"
                >
                  See the work
                </a>
              </div>
            </div>
            {!page.image && (
              <ul className="w-full max-w-[360px] border-t border-sand/40">
                {page.bannerList.map((item, i) => (
                  <li key={item} className="flex items-baseline gap-5 border-b border-sand/40 py-5">
                    <span className="font-serif text-lg italic text-sand">0{i + 1}</span>
                    <span className="font-serif text-[clamp(24px,2.4vw,32px)] leading-none">{item}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>

        {/* Problems */}
        <section className="px-[5%] py-14 md:py-20">
          <div className="mx-auto max-w-[1320px]">
            <h2 className="mb-10 font-serif text-[clamp(32px,3.6vw,52px)] leading-[1.05]">
              Sound <em className="text-wine">familiar?</em>
            </h2>
            <div className="grid border-t border-line md:grid-cols-3">
              {page.problems.map((p, i) => (
                <div key={p.title} className="flex flex-col gap-4 border-b border-line py-8 md:border-b-0 md:border-r md:px-8 md:first:pl-0 md:last:border-r-0">
                  <span className="font-serif text-lg italic text-wine">{["i.", "ii.", "iii."][i]}</span>
                  <h3 className="font-serif text-[clamp(24px,2.2vw,30px)] leading-tight">{p.title}</h3>
                  <p className="text-[15px] leading-relaxed text-muted">{p.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="bg-wine px-[5%] py-14 text-cream md:py-20">
          <div className="mx-auto flex max-w-[1320px] flex-wrap gap-12">
            <h2 className="flex-[1_1_300px] font-serif text-[clamp(32px,3.6vw,52px)] leading-[1.05]">
              How we <em className="text-sand">fix it</em>
            </h2>
            <ul className="min-w-0 flex-[999_1_600px] border-t border-sand/40">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={serviceHref(s.slug)}
                    className="group flex items-center justify-between gap-6 border-b border-sand/40 py-5"
                  >
                    <span className="flex flex-col gap-1">
                      <span className="font-serif text-[clamp(22px,2.2vw,30px)] leading-tight transition-colors group-hover:text-sand">
                        {s.title}
                      </span>
                      <span className="text-sm text-[#e6d6c6]">{s.blurb}</span>
                    </span>
                    <span aria-hidden className="text-xl text-sand transition-transform group-hover:translate-x-1">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Proof */}
        <section id="proof" aria-label="Our work" className="flex flex-col gap-16 py-14 md:py-20">
          <div className="mx-auto flex w-[90%] max-w-[1320px] flex-wrap items-end justify-between gap-6">
            <h2 className="font-serif text-[clamp(32px,3.6vw,52px)] leading-[1.05]">
              Work we’re <em className="text-wine">proud of</em>
            </h2>
            <Link
              href="/work"
              className="border-b border-ink pb-1 text-[13px] font-semibold tracking-[0.2em] transition-colors hover:border-wine hover:text-wine"
            >
              SEE ALL OUR WORK →
            </Link>
          </div>
          {rows.map((row, i) =>
            row.still ? <StillGrid key={row.id} row={row} /> : <Row key={row.id} row={row} reverse={i % 2 === 1} />,
          )}
        </section>

        {/* Result */}
        {page.result && (
          <section className="bg-cream-deep px-[5%] py-14 md:py-16">
            <div className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-8">
              <p className="font-serif text-[clamp(72px,10vw,140px)] leading-none text-wine">{page.result.value}</p>
              <div className="flex max-w-[520px] flex-col gap-2">
                <p className="font-serif text-[clamp(24px,2.6vw,36px)] leading-tight">{page.result.label}</p>
                <p className="text-[11px] font-semibold tracking-[0.3em] text-subtle">
                  {page.result.client.toUpperCase()}
                </p>
              </div>
            </div>
          </section>
        )}

        {/* FAQ */}
        <section className="px-[5%] py-14 md:py-20">
          <div className="mx-auto max-w-[900px]">
            <h2 className="mb-8 font-serif text-[clamp(32px,3.6vw,52px)] leading-[1.05]">
              Questions, <em className="text-wine">answered</em>
            </h2>
            <div className="border-t-[1.5px] border-ink">
              {page.faqs.map((f) => (
                <details key={f.q} className="group border-b border-line py-6">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-semibold">
                    <h3>{f.q}</h3>
                    <span className="text-2xl text-wine transition-transform group-open:rotate-45" aria-hidden="true">+</span>
                  </summary>
                  <p className="mt-3 text-base leading-relaxed text-muted">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
