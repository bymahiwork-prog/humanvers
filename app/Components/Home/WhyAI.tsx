const stats = [
  {
    number: "10X",
    title: "Faster Execution",
    description:
      "AI accelerates research, planning, content creation and campaign delivery.",
  },
  {
    number: "3X",
    title: "Content Velocity",
    description:
      "Produce more high-quality content while maintaining consistency and quality.",
  },
  {
    number: "24/7",
    title: "Always Optimizing",
    description:
      "Automated workflows keep your marketing running beyond business hours.",
  },
  {
    number: "100%",
    title: "Human Strategy",
    description:
      "Every AI workflow is guided by strategic thinking and creative expertise.",
  },
];

export default function WhyAI() {
  return (
    <section className="bg-white py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Left */}
          <div className="max-w-xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-violet-600">
              WHY AI CHANGES EVERYTHING
            </p>

            <h2 className="font-serif text-4xl leading-tight text-zinc-900 md:text-5xl">
              AI doesn't replace
              <br />
              marketers.
              <br />
              Better marketers
              <br />
              use{" "}
              <span className="text-violet-600">
                AI
              </span>{" "}
              do.
            </h2>

            <p className="mt-6 max-w-md leading-8 text-zinc-500">
              We combine AI with human creativity, strategy and execution to
              build marketing systems that are faster, smarter and built to
              scale.
            </p>
          </div>

          {/* Right */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {stats.map((item) => (
              <div
                key={item.title}
                className="rounded-3xl border border-zinc-200 bg-white p-8 transition-all duration-300 hover:-translate-y-2 hover:border-violet-300 hover:shadow-xl"
              >
                <h3 className="text-5xl font-bold tracking-tight text-zinc-900">
                  {item.number}
                </h3>

                <h4 className="mt-5 text-xl font-semibold text-zinc-900">
                  {item.title}
                </h4>

                <p className="mt-3 leading-7 text-zinc-500">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
