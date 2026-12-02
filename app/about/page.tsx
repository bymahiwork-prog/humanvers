import type { Metadata } from "next";
import Image from "next/image";
import Header from "@/app/Components/site/Header";
import Footer from "@/app/Components/site/Footer";
import { FinalCta } from "@/app/Components/homepage/QuotesFaqCta";
import { CLIENTS, SITE } from "@/app/lib/site";

const TITLE = "About Humanverse | AI-Powered Digital Marketing Agency";
const DESCRIPTION =
  "Humanverse is an AI-powered digital marketing agency founded by Mahi and Mayank, working with F&B, hospitality and product brands worldwide.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/about" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/about" },
};

const FOUNDERS = ["Mahi", "Mayank"];

const BTS = [
  { src: "/about/bts-phone-flatlay.jpg", alt: "Shooting a flat lay on a phone", w: 735, h: 1103, offset: "lg:mt-0" },
  { src: "/about/bts-podcast-camera.jpg", alt: "Camera set up for a podcast shoot", w: 736, h: 981, offset: "lg:mt-24" },
  { src: "/about/bts-phone-recording.jpg", alt: "Recording product content on a phone", w: 736, h: 920, offset: "lg:mt-8" },
  { src: "/about/bts-studio-shoot.jpg", alt: "Studio shoot on a tripod", w: 735, h: 1103, offset: "lg:mt-32" },
];

const MONTH = [
  { week: "Week 01", title: "Plan", body: "Calendar, hooks and a shot list, agreed with you before anything is made." },
  { week: "Week 02", title: "Shoot & create", body: "Real shoots, edits, grids and AI video, made for how people actually scroll." },
  { week: "Week 03", title: "Launch", body: "Posts go live on time. Ads switch on. We watch what lands." },
  { week: "Week 04", title: "Report & refine", body: "A plain-English report: what worked, what didn’t, what we do next." },
];

const WONT = [
  "No fake followers or bought engagement.",
  "No copy-paste templates.",
  "No reports padded with vanity numbers.",
  "No disappearing after the first invoice.",
];

const ld = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: TITLE,
  description: DESCRIPTION,
  url: `${SITE.url}/about`,
  mainEntity: {
    "@type": "MarketingAgency",
    name: "Humanverse",
    url: SITE.url,
    areaServed: "Worldwide",
    founder: FOUNDERS.map((name) => ({ "@type": "Person", name })),
  },
};

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="overflow-x-hidden">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }}
        />

        {/* Opening */}
        <section className="px-[5%] pb-14 pt-20 md:pb-20 md:pt-28">
          <div className="mx-auto flex max-w-[1100px] flex-col gap-8">
            <h1 className="text-[11px] font-semibold tracking-[0.3em] text-wine">
              ABOUT HUMANVERSE — AI-POWERED DIGITAL MARKETING AGENCY
            </h1>
            <p className="font-serif text-[clamp(40px,5.6vw,84px)] leading-[1.02] tracking-[-0.01em]">
              We’re a small team that cares too much about how your brand <em className="text-wine">feels.</em>
            </p>
          </div>
        </section>

        {/* Letter */}
        <section className="border-y border-line bg-cream-deep px-[5%] py-14 md:py-20">
          <div className="mx-auto grid max-w-[1100px] gap-10 md:grid-cols-[220px_1fr] md:gap-16">
            <h2 className="text-[11px] font-semibold tracking-[0.3em] text-subtle">A NOTE FROM THE FOUNDERS</h2>
            <div className="flex max-w-[680px] flex-col gap-6 font-serif text-[clamp(20px,1.8vw,24px)] leading-[1.55] text-ink">
              <p>
                Humanverse started with a simple frustration. We kept seeing brands with great food, beautiful spaces
                and products people would love, and marketing that made them look like everyone else.
              </p>
              <p>
                So we built the agency we wished those brands had. One team that plans the content, shoots it, edits
                it, runs the ads and builds the website, so nothing gets lost between five different vendors.
              </p>
              <p>
                We use AI for what it’s good at: research, speed, and testing more ideas than a traditional agency
                can. Everything your customer actually sees, we make by hand, with taste.
              </p>
              <p>
                We’d rather work with fewer brands and do it properly. If that sounds like what you need, we’d love to
                hear from you.
              </p>
              <div className="mt-4 flex flex-col gap-1 border-t border-line pt-6">
                <p className="text-[clamp(30px,3vw,40px)] italic leading-none text-wine">
                  {FOUNDERS.join(" & ")}
                </p>
                <p className="font-sans text-[11px] font-semibold tracking-[0.3em] text-subtle">FOUNDERS, HUMANVERSE</p>
              </div>
            </div>
          </div>
        </section>

        {/* Behind the scenes */}
        <section className="px-[5%] py-14 md:py-20">
          <div className="mx-auto max-w-[1320px]">
            <h2 className="mb-10 font-serif text-[clamp(32px,3.6vw,52px)] leading-[1.05]">
              Behind the <em className="text-wine">scenes</em>
            </h2>
            <div className="grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4 lg:items-start">
              {BTS.map((p) => (
                <figure key={p.src} className={`overflow-hidden rounded-2xl ${p.offset}`}>
                  <Image
                    src={p.src}
                    alt={p.alt}
                    width={p.w}
                    height={p.h}
                    sizes="(min-width:1024px) 25vw, 50vw"
                    className="h-auto w-full object-cover"
                  />
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* A month with us */}
        <section className="bg-wine px-[5%] py-14 text-cream md:py-20">
          <div className="mx-auto max-w-[1320px]">
            <h2 className="mb-10 font-serif text-[clamp(32px,3.6vw,52px)] leading-[1.05]">
              What a month with us <em className="text-sand">looks like</em>
            </h2>
            <ol className="grid border-t border-sand/40 md:grid-cols-4">
              {MONTH.map((m) => (
                <li
                  key={m.week}
                  className="flex flex-col gap-3 border-b border-sand/40 py-7 md:border-b-0 md:border-r md:px-6 md:first:pl-0 md:last:border-r-0"
                >
                  <span className="text-[11px] font-semibold tracking-[0.3em] text-sand">{m.week.toUpperCase()}</span>
                  <h3 className="font-serif text-[clamp(24px,2.2vw,30px)] leading-tight">{m.title}</h3>
                  <p className="text-[15px] leading-relaxed text-[#e6d6c6]">{m.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* What we won't do */}
        <section className="px-[5%] py-14 md:py-20">
          <div className="mx-auto grid max-w-[1100px] gap-10 md:grid-cols-[220px_1fr] md:gap-16">
            <h2 className="font-serif text-[clamp(32px,3.6vw,52px)] leading-[1.05]">
              What we <em className="text-wine">won’t</em> do
            </h2>
            <ul className="border-t-[1.5px] border-ink">
              {WONT.map((w) => (
                <li key={w} className="border-b border-line py-5 font-serif text-[clamp(22px,2.4vw,32px)] leading-tight">
                  {w}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Where we've worked */}
        <section className="border-t border-line px-[5%] py-14 md:py-16">
          <div className="mx-auto flex max-w-[1100px] flex-col gap-6">
            <h2 className="text-[11px] font-semibold tracking-[0.3em] text-subtle">BRANDS WE’VE WORKED WITH</h2>
            <p className="font-serif text-[clamp(26px,3vw,40px)] leading-snug">
              {CLIENTS.map((c, i) => (
                <span key={c}>
                  {c}
                  {i < CLIENTS.length - 1 && <span className="mx-3 italic text-wine">/</span>}
                </span>
              ))}
            </p>
          </div>
        </section>

        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
