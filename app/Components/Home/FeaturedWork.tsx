import Link from "next/link";

const projects = [
  {
    title: "Effortless Events",
    href: "https://www.effortlessevents.in/",
    category: ["SEO", "Website", "Branding"],
    result: "Luxury Events",
    metric: "Premium Event Booking Platform",
  },
  {
    title: "Seezen Coffee House",
    href: "https://seezen.in/",
    category: ["SEO", "Content", "Website"],
    result: "Hospitality",
    metric: "Premium Coffee House Website",
  },
  {
    title: "KinderArt Impex",
    href: "https://www.kinderartimpex.com/",
    category: ["SEO", "Content", "Strategy"],
    result: "B2B",
    metric: "Educational Toys & Learning",
  },
];

export default function FeaturedWork() {
  return (
    <section className="bg-white py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-6">

        {/* Header */}

        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">

          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-violet-600">
              FEATURED WORK
            </p>

            <h2 className="font-serif text-4xl leading-tight text-zinc-900 md:text-5xl">
              Real Results.
              <br />
              Real Impact.
            </h2>
          </div>

          <Link
            href="/work"
            className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-900 transition hover:gap-3"
          >
            View All Projects →
          </Link>

        </div>

        {/* Cards */}

        <div className="mt-12 grid gap-6 lg:grid-cols-3">

          {projects.map((project) => (
            <Link
              key={project.title}
              href={project.href}
              target="_blank"
              className="group rounded-3xl border border-zinc-200 bg-white p-8 transition-all duration-300 hover:-translate-y-2 hover:border-violet-300 hover:shadow-xl"
            >

              {/* Logo Placeholder */}

              <div className="flex h-28 items-center justify-center rounded-2xl bg-zinc-50 text-2xl font-semibold tracking-wide text-zinc-400">
                {project.title}
              </div>

              {/* Content */}

              <div className="mt-8 flex items-start justify-between">

                <div>

                  <h3 className="text-xl font-semibold text-zinc-900">
                    {project.title}
                  </h3>

                  <div className="mt-4 flex flex-wrap gap-2">

                    {project.category.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-violet-50 px-3 py-1 text-xs font-medium text-violet-700"
                      >
                        {tag}
                      </span>
                    ))}

                  </div>

                </div>

                <div className="text-right">

                  <div className="text-lg font-semibold text-zinc-900">
                    {project.result}
                  </div>

                  <p className="mt-1 text-xs text-zinc-500">
                    {project.metric}
                  </p>

                </div>

              </div>

            </Link>
          ))}

        </div>

      </div>
    </section>
  );
}
