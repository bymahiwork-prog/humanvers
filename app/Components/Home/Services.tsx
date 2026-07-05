import {
  Search,
  Megaphone,
  PenSquare,
  Bot,
  Palette,
  MonitorSmartphone,
  ArrowRight,
} from "lucide-react";

const services = [
  {
    icon: Search,
    title: "SEO",
    description:
      "Increase rankings, drive qualified traffic, and build long-term organic growth.",
  },
  {
    icon: Megaphone,
    title: "Paid Advertising",
    description:
      "Launch high-performing Google and Meta campaigns that maximize ROI.",
  },
  {
    icon: PenSquare,
    title: "Content Studio",
    description:
      "AI-assisted content, copywriting, creative assets and storytelling.",
  },
  {
    icon: Bot,
    title: "AI Automation",
    description:
      "Automate workflows, nurture leads, and streamline marketing operations.",
  },
  {
    icon: Palette,
    title: "Brand Identity",
    description:
      "Craft memorable brands with strategic positioning and consistent design.",
  },
  {
    icon: MonitorSmartphone,
    title: "Web Experience",
    description:
      "Fast, SEO-optimized websites designed to convert visitors into customers.",
  },
];

export default function Services() {
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">

        {/* Header */}
        <div className="grid gap-8 lg:grid-cols-2 lg:items-end">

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
            <p className="max-w-md text-base leading-7 text-zinc-500">
              From strategy to execution, we combine AI, creativity,
              performance marketing and automation to build scalable growth
              systems for ambitious brands.
            </p>
          </div>
        </div>

        {/* Cards */}

        <div className="mt-16 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">

          {services.map((service) => {
            const Icon = service.icon;

            return (
              <div
                key={service.title}
                className="group rounded-3xl border border-zinc-200 bg-white p-8 transition-all duration-300 hover:-translate-y-2 hover:border-violet-300 hover:shadow-xl"
              >
                {/* Icon */}

                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-50 transition duration-300 group-hover:bg-violet-100">
                  <Icon className="h-6 w-6 text-violet-600" />
                </div>

                {/* Title */}

                <h3 className="mt-8 text-2xl font-semibold text-zinc-900">
                  {service.title}
                </h3>

                {/* Description */}

                <p className="mt-4 leading-7 text-zinc-500">
                  {service.description}
                </p>

                {/* CTA */}

                <button className="mt-8 inline-flex items-center gap-2 font-medium text-zinc-900 transition group-hover:gap-3">
                  Learn More
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            );
          })}
        </div>

        {/* CTA */}

        <div className="mt-16 text-center">
          <button className="inline-flex items-center gap-3 rounded-full bg-black px-7 py-4 text-white transition hover:bg-zinc-800">
            Explore All Services
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>

      </div>
    </section>
  );
}
