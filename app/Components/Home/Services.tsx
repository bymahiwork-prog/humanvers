import { Icon } from "@iconify/react";
import Link from "next/link";

const services = [
  {
    title: "SEO",
    description:
      "Increase rankings, drive qualified traffic and build long-term organic growth.",
    icon: "solar:magnifer-linear",
  },
  {
    title: "Paid Advertising",
    description:
      "Launch high-performing Google and Meta campaigns that maximize ROI.",
    icon: "solar:megaphone-3-linear",
  },
  {
    title: "Content Studio",
    description:
      "AI-powered content, copywriting, creative assets and storytelling.",
    icon: "solar:pen-2-linear",
  },
  {
    title: "AI Automation",
    description:
      "Automate workflows, nurture leads and streamline repetitive marketing tasks.",
    icon: "solar:cpu-bolt-linear",
  },
  {
    title: "Brand Identity",
    description:
      "Build memorable brands with clear positioning and premium visual identity.",
    icon: "solar:palette-round-linear",
  },
  {
    title: "Web Experience",
    description:
      "Fast, SEO-ready websites designed to convert visitors into customers.",
    icon: "solar:window-frame-linear",
  },
];

export default function Services() {
  return (
    <section className="py-24 bg-white">
      <div className="mx-auto max-w-7xl px-6">

        {/* Header */}

        <div className="grid gap-12 lg:grid-cols-2 lg:items-end">

          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-violet-600 font-semibold">
              WHAT WE DO
            </p>

            <h2 className="mt-4 font-serif text-4xl md:text-5xl leading-tight text-zinc-900">
              End-to-End Marketing.
              <br />
              Powered by AI.
            </h2>
          </div>

          <div className="lg:pl-20">
            <p className="text-zinc-500 leading-8">
              From strategy to execution, we combine AI, creativity,
              performance marketing and automation to build scalable growth
              systems that drive measurable business results.
            </p>
          </div>

        </div>

        {/* Services */}

        <div className="mt-20 grid gap-6 md:grid-cols-2 xl:grid-cols-3">

          {services.map((service) => (
            <div
              key={service.title}
              className="group rounded-3xl border border-zinc-200 bg-white p-8 transition-all duration-300 hover:-translate-y-2 hover:border-violet-300 hover:shadow-xl"
            >
              {/* Icon */}

              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-50 transition-all duration-300 group-hover:bg-violet-100">
                <Icon
                  icon={service.icon}
                  className="text-violet-600"
                  width={26}
                />
              </div>

              {/* Title */}

              <h3 className="mt-8 text-2xl font-semibold text-zinc-900">
                {service.title}
              </h3>

              {/* Description */}

              <p className="mt-4 text-zinc-500 leading-7">
                {service.description}
              </p>

              {/* Link */}

              <Link
                href="/services"
                className="mt-8 inline-flex items-center gap-2 font-medium text-zinc-900 transition-all duration-300 group-hover:gap-3"
              >
                Learn More

                <Icon
                  icon="solar:arrow-right-linear"
                  width={18}
                />
              </Link>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}
