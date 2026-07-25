import Image from "next/image";
import Link from "next/link";

const services = [
  {
    icon: "/icons/seo.svg",
    title: "SEO",
    description:
      "AI-driven SEO strategies that rank higher, attract qualified traffic and build long-term authority.",
  },
  {
    icon: "/icons/automation.svg",
    title: "AI Automation",
    description:
      "Automate repetitive workflows, streamline operations and scale your marketing effortlessly.",
  },
  {
    icon: "/icons/content.svg",
    title: "Content Studio",
    description:
      "AI-assisted content production built to create premium, high-performing content at scale.",
  },
  {
    icon: "/icons/ads.svg",
    title: "Paid Advertising",
    description:
      "Performance-driven Google and Meta campaigns focused on measurable business growth.",
  },
  {
    icon: "/icons/branding.svg",
    title: "Brand Identity",
    description:
      "Create premium brands that stand out through strategy, design and memorable positioning.",
  },
  {
    icon: "/icons/web.svg",
    title: "Web Experience",
    description:
      "Conversion-focused websites engineered for speed, SEO and exceptional user experience.",
  },
];

export default function ServicesSection() {
  return (
    <section className="bg-[#FAFAFA] py-28">
      <div className="mx-auto max-w-[1450px] px-8 lg:px-16">
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.title}
              className="group rounded-[28px] border border-[#ECECEC] bg-white p-10 transition-all duration-300 hover:-translate-y-2 hover:border-[#8B5CF6] hover:shadow-[0_20px_50px_rgba(139,92,246,0.08)]"
            >
              {/* Icon */}
              <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-full bg-[#F5F3FF]">
                <Image
                  src={service.icon}
                  alt={service.title}
                  width={28}
                  height={28}
                />
              </div>

              {/* Title */}
              <h3 className="font-serif text-[36px] leading-tight text-black">
                {service.title}
              </h3>

              {/* Description */}
              <p className="mt-5 text-[17px] leading-8 text-[#666]">
                {service.description}
              </p>

              {/* CTA */}
              <Link
                href="/contact"
                className="mt-12 inline-flex items-center gap-2 text-sm font-semibold text-black transition hover:text-[#7C5CF6]"
              >
                Learn More →
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
