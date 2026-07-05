import Link from "next/link";

const services = [
  {
    title: "SEO",
    description:
      "Increase rankings, drive qualified traffic, and build long-term organic growth.",
  },
  {
    title: "Paid Advertising",
    description:
      "Launch high-performing Google and Meta campaigns that maximize ROI.",
  },
  {
    title: "Content Studio",
    description:
      "AI-assisted content, copywriting, creative assets, and storytelling.",
  },
  {
    title: "AI Automation",
    description:
      "Automate workflows, nurture leads, and streamline repetitive marketing tasks.",
  },
  {
    title: "Brand Identity",
    description:
      "Create memorable brands with strategic positioning and premium design.",
  },
  {
    title: "Web Experience",
    description:
      "Fast, SEO-ready websites designed to convert visitors into customers.",
  },
];

export default function Services() {
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <div className="grid gap-10 lg:grid-cols-2 lg:items-end">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-violet-600">
              WHAT WE DO
            </p>

            <h2 className="font-serif text-4xl leading-tight text-zinc-900 md:text-5xl">
              End-to-End Marketing.
              <br />
              Powered by AI.
            </h2>
          </div>

          <div className="lg:pl-16">
            <p className="max-w-xl text-base leading-8 text-zinc-500">
              From strategy to execution, we combine AI, creativity,
              performance marketing, and automation to build scalable growth
              systems for ambitious brands.
            </p>
          </div>
        </div>

        {/* Services Grid */}
        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.title}
              className="group rounded-3xl border border-zinc-200 bg-white p-8 transition-all duration-300 hover:-translate-y-2 hover:border-violet-300 hover:shadow-xl"
            >
              {/* Placeholder Icon */}
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-50 transition-all duration-300 group-hover:bg-violet-100">
                <div className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-violet-600 text-xs font-semibold text-violet-600">
                  ◎
                </div>
              </div>

              {/* Title */}
              <h3 className="mt-8 text-2xl font-semibold text-zinc-900">
                {service.title}
              </h3>

              {/* Description */}
              <p className="mt-4 leading-7 text-zinc-500">
                {service.description}
              </p>

              {/* Divider */}
              <div className="my-8 h-px bg-zinc-200" />

              {/* CTA */}
              <Link
                href="/services"
                className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-900 transition-all duration-300 group-hover:gap-3"
              >
                Learn More

                <span className="text-lg transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </Link>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 flex justify-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-3 rounded-full bg-zinc-900 px-8 py-4 text-sm font-medium text-white transition-all duration-300 hover:bg-violet-700"
          >
            Explore All Services

            <span className="text-lg">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
