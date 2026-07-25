import ServiceCard from "./ServiceCard";

export default function ServicesSection() {
  return (
    <section className="bg-[#FAFAFA] py-28">
      <div className="mx-auto max-w-[1450px] px-8 lg:px-16">
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

          <ServiceCard
            icon="/icons/seo.svg"
            title="SEO"
            description="AI-driven SEO strategies that rank higher, attract qualified traffic and build long-term authority."
          />

          <ServiceCard
            icon="/icons/automation.svg"
            title="AI Automation"
            description="Automate repetitive workflows, streamline operations and scale your marketing effortlessly."
          />

          <ServiceCard
            icon="/icons/content.svg"
            title="Content Studio"
            description="AI-assisted content production built to create premium, high-performing content at scale."
          />

          <ServiceCard
            icon="/icons/ads.svg"
            title="Paid Advertising"
            description="Performance-driven Google and Meta campaigns focused on measurable business growth."
          />

          <ServiceCard
            icon="/icons/branding.svg"
            title="Brand Identity"
            description="Create premium brands that stand out through strategy, design and memorable positioning."
          />

          <ServiceCard
            icon="/icons/web.svg"
            title="Web Experience"
            description="Conversion-focused websites engineered for speed, SEO and exceptional user experience."
          />

        </div>
      </div>
    </section>
  );
}
