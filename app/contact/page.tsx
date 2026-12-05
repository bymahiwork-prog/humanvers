import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/app/Components/site/Header";
import Footer from "@/app/Components/site/Footer";
import { SITE } from "@/app/lib/site";

const TITLE = "Contact Humanverse | Book a Free Marketing Audit";
const DESCRIPTION =
  "Talk to Humanverse about social media, ads, SEO, websites or AI video for your F&B, hospitality or product brand. Book a free 20-minute audit.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/contact" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/contact", images: ["/og.jpg"] },
};

const WA_TEXT = encodeURIComponent("Hi Humanverse, I'd like a free marketing audit for my brand.");

const CHANNELS = [
  { label: "WhatsApp", value: "+91 82876 44511", href: `${SITE.whatsappHref}?text=${WA_TEXT}`, note: "Fastest reply" },
  { label: "Call", value: SITE.phone, href: SITE.phoneHref, note: "Speak to us" },
  { label: "Email", value: SITE.email, href: `mailto:${SITE.email}`, note: "For briefs and decks" },
  { label: "Instagram", value: "@humanverse_official", href: "https://instagram.com/humanverse_official", note: "See our latest work" },
];

const NEXT = [
  { n: "01", title: "You message us", body: "Tell us your brand, your city and what you want more of." },
  { n: "02", title: "20-minute call", body: "We look at your Instagram, Google and ads together. No pitch." },
  { n: "03", title: "A clear plan", body: "You get a simple plan and a quote. Yours to keep, whether or not we work together." },
];

const ld = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: TITLE,
  description: DESCRIPTION,
  url: `${SITE.url}/contact`,
  mainEntity: {
    "@type": "MarketingAgency",
    name: "Humanverse",
    url: SITE.url,
    email: SITE.email,
    telephone: SITE.phone,
    areaServed: "Worldwide",
  },
};

export default function ContactPage() {
  return (
    <>
      <Header />
      <main id="main" className="overflow-x-hidden">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
        <div className="px-[3%] py-6">
          <section className="mx-auto grid max-w-[1400px] overflow-hidden rounded-[28px] border border-line md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
            <div className="flex flex-col gap-8 px-7 py-12 md:px-14 md:py-16">
              <div className="flex flex-col gap-5">
                <h1 className="text-[11px] font-semibold tracking-[0.3em] text-wine">
                  CONTACT HUMANVERSE — BOOK A FREE MARKETING AUDIT
                </h1>
                <p className="font-wide text-[clamp(26px,3.4vw,48px)] font-medium uppercase leading-[1.08]">
                  Tell us about <span className="text-wine">your brand.</span>
                </p>
                <p className="max-w-[480px] text-[15px] leading-relaxed text-muted md:text-base">
                  F&amp;B, hospitality or product brand, anywhere in the world. Pick whatever is easiest for you.
                </p>
              </div>
              <ul className="grid gap-3 sm:grid-cols-2">
                {CHANNELS.map((c) => (
                  <li key={c.label}>
                    <a
                      href={c.href}
                      className={`group flex h-full flex-col gap-2 rounded-[18px] border p-5 transition-colors ${
                        c.label === "WhatsApp" ? "border-wine bg-wine text-cream" : "border-line hover:border-wine"
                      }`}
                    >
                      <span className={`text-[11px] font-semibold tracking-[0.2em] ${c.label === "WhatsApp" ? "text-sand" : "text-wine"}`}>
                        {c.label.toUpperCase()} · {c.note.toUpperCase()}
                      </span>
                      <span className="break-all text-[17px] font-semibold">{c.value}</span>
                    </a>
                  </li>
                ))}
              </ul>
              <p className="max-w-[520px] text-[13px] leading-relaxed text-subtle">
                When you contact us, we use your details only to reply and prepare your audit or quote. See our{" "}
                <Link href="/privacy" className="text-wine underline">Privacy Policy</Link>.
              </p>
            </div>
            <div className="relative min-h-[320px] md:min-h-[560px]">
              <Image
                src="/about/bts-podcast-camera.jpg"
                alt="Camera set up for a Humanverse shoot"
                fill
                priority
                sizes="(min-width:768px) 42vw, 100vw"
                className="object-cover"
              />
            </div>
          </section>
        </div>

        <section className="px-[5%] py-14 md:py-20">
          <div className="mx-auto max-w-[1200px]">
            <h2 className="mb-10 font-wide text-[clamp(22px,2.4vw,32px)] font-medium uppercase">What happens next</h2>
            <ol className="grid border-t border-line md:grid-cols-3">
              {NEXT.map((s) => (
                <li key={s.n} className="flex flex-col gap-3 border-b border-line py-7 md:border-b-0 md:border-r md:px-7 md:first:pl-0 md:last:border-r-0">
                  <span className="text-[11px] font-semibold tracking-[0.3em] text-wine">{s.n}</span>
                  <h3 className="font-serif text-[clamp(24px,2.2vw,30px)] leading-tight">{s.title}</h3>
                  <p className="text-[15px] leading-relaxed text-muted">{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
