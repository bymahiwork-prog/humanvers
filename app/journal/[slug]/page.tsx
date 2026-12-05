import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/app/Components/site/Header";
import Footer from "@/app/Components/site/Footer";
import { FinalCta } from "@/app/Components/homepage/QuotesFaqCta";
import { JOURNAL, formatDate, getPost, journalHref } from "@/app/lib/journal";
import { SERVICES, SITE, serviceHref } from "@/app/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return JOURNAL.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: { absolute: `${post.seoTitle} | Humanverse` },
    description: post.description,
    alternates: { canonical: journalHref(slug) },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      url: journalHref(slug),
      publishedTime: post.date,
      images: [post.image],
    },
  };
}

const ld = (data: object) => ({ __html: JSON.stringify(data).replace(/</g, "\\u003c") });

export default async function JournalPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const url = `${SITE.url}${journalHref(slug)}`;
  const related = post.related
    .map((s) => SERVICES.find((x) => x.slug === s))
    .filter((s): s is (typeof SERVICES)[number] => Boolean(s));
  const more = JOURNAL.filter((p) => p.slug !== slug).slice(0, 2);

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    image: `${SITE.url}${post.image}`,
    mainEntityOfPage: url,
    author: { "@type": "Organization", name: "Humanverse", url: SITE.url },
    publisher: { "@type": "Organization", name: "Humanverse", url: SITE.url },
  };
  const crumbsLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
      { "@type": "ListItem", position: 2, name: "Journal", item: `${SITE.url}/journal` },
      { "@type": "ListItem", position: 3, name: post.title, item: url },
    ],
  };
  const faqLd = post.faqs && {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: post.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <>
      <Header />
      <main id="main" className="overflow-x-hidden">
        <script type="application/ld+json" dangerouslySetInnerHTML={ld(articleLd)} />
        <script type="application/ld+json" dangerouslySetInnerHTML={ld(crumbsLd)} />
        {faqLd && <script type="application/ld+json" dangerouslySetInnerHTML={ld(faqLd)} />}

        <article>
          <header className="px-[5%] pb-10 pt-14 md:pt-20">
            <div className="mx-auto flex max-w-[820px] flex-col gap-6">
              <nav aria-label="Breadcrumb" className="text-[11px] font-semibold tracking-[0.3em] text-subtle">
                <Link href="/" className="hover:text-wine">HOME</Link> /{" "}
                <Link href="/journal" className="hover:text-wine">JOURNAL</Link> /{" "}
                <span className="text-wine">{post.category.toUpperCase()}</span>
              </nav>
              <h1 className="font-serif text-[clamp(34px,4.2vw,56px)] leading-[1.08]">{post.title}</h1>
              <p className="text-[17px] leading-relaxed text-muted">{post.description}</p>
              <p className="text-[13px] text-subtle">
                By Humanverse · {formatDate(post.date)} · {post.readMins} min read
              </p>
            </div>
          </header>

          <div className="px-[3%]">
            <div className="relative mx-auto aspect-[16/9] max-w-[1200px] overflow-hidden rounded-[28px] md:aspect-[21/9]">
              <Image src={post.image} alt={post.imageAlt} fill priority sizes="(min-width:1200px) 1200px, 94vw" className="object-cover" />
            </div>
          </div>

          <div className="px-[5%] py-14 md:py-20">
            <div className="mx-auto flex max-w-[720px] flex-col gap-10 text-[17px] leading-[1.75] text-ink-soft">
              <p className="font-serif text-[clamp(22px,2vw,26px)] leading-[1.5] text-ink">{post.intro}</p>
              {post.body.map((b) => (
                <section key={b.h2} className="flex flex-col gap-4">
                  <h2 className="font-display text-[clamp(22px,2vw,26px)] font-semibold leading-tight text-ink">{b.h2}</h2>
                  {b.paras?.map((p) => <p key={p}>{p}</p>)}
                  {b.list && (
                    <ul className="flex flex-col gap-3">
                      {b.list.map((li) => (
                        <li key={li} className="flex gap-3">
                          <span aria-hidden className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-wine" />
                          <span>{li}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}

              {post.faqs && (
                <section className="flex flex-col gap-2">
                  <h2 className="mb-2 font-display text-[clamp(22px,2vw,26px)] font-semibold leading-tight text-ink">
                    Quick answers
                  </h2>
                  {post.faqs.map((f) => (
                    <div key={f.q} className="border-t border-line py-5">
                      <h3 className="mb-2 text-[17px] font-semibold text-ink">{f.q}</h3>
                      <p>{f.a}</p>
                    </div>
                  ))}
                </section>
              )}

              {related.length > 0 && (
                <aside className="flex flex-col gap-4 rounded-[20px] bg-wine p-7 text-cream">
                  <span className="text-[11px] font-semibold tracking-[0.3em] text-sand">WANT US TO DO THIS FOR YOU?</span>
                  <ul className="flex flex-col">
                    {related.map((s) => (
                      <li key={s.slug}>
                        <Link href={serviceHref(s.slug)} className="group flex items-center justify-between border-b border-sand/40 py-3">
                          <span className="font-serif text-[22px] group-hover:text-sand">{s.title}</span>
                          <span aria-hidden className="text-sand">→</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </aside>
              )}
            </div>
          </div>
        </article>

        {more.length > 0 && (
          <section className="border-t border-line px-[5%] py-14 md:py-16">
            <div className="mx-auto flex max-w-[1200px] flex-col gap-8">
              <h2 className="font-wide text-[clamp(20px,2.2vw,28px)] font-medium uppercase">Keep reading</h2>
              <div className="grid gap-6 md:grid-cols-2">
                {more.map((p) => (
                  <Link key={p.slug} href={journalHref(p.slug)} className="group flex gap-5 rounded-[20px] border border-line p-4">
                    <div className="relative aspect-square w-28 shrink-0 overflow-hidden rounded-[14px] md:w-36">
                      <Image src={p.image} alt={p.imageAlt} fill sizes="144px" className="object-cover" />
                    </div>
                    <div className="flex flex-col justify-center gap-2">
                      <span className="text-[11px] font-semibold tracking-[0.3em] text-wine">{p.category.toUpperCase()}</span>
                      <h3 className="font-serif text-[22px] leading-tight group-hover:text-wine">{p.title}</h3>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
