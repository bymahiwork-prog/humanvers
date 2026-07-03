import Link from "next/link";

export default function HeroContent() {
  return (
    <div className="max-w-2xl">

      {/* Badge */}
      <div className="inline-flex items-center rounded-full border border-violet-200 bg-violet-50 px-4 py-2">
        <span className="text-xs font-semibold uppercase tracking-[0.25em] text-violet-700">
          AI Powered • Human Led • Results Driven
        </span>
      </div>

      {/* Heading */}
      <h1 className="mt-8 font-serif text-5xl font-medium leading-[1.05] tracking-tight text-zinc-900 md:text-7xl">
        Marketing.
        <br />
        Engineered for
        <br />
        the <span className="text-violet-600">AI Era.</span>
      </h1>

      {/* Description */}
      <p className="mt-8 max-w-xl text-lg leading-8 text-zinc-600">
        Humanverse combines AI strategy, creativity, automation, and
        performance marketing to build growth systems that don't just
        generate attention—they create measurable business impact.
      </p>

      {/* CTA Buttons */}
      <div className="mt-10 flex flex-wrap gap-4">

        <Link
          href="/contact"
          className="inline-flex items-center rounded-full bg-zinc-900 px-7 py-4 text-sm font-medium text-white transition-all duration-300 hover:bg-violet-600"
        >
          Start a Project
          <span className="ml-2">→</span>
        </Link>

        <Link
          href="/work"
          className="inline-flex items-center rounded-full border border-zinc-300 bg-white px-7 py-4 text-sm font-medium text-zinc-800 transition-all duration-300 hover:border-violet-600 hover:text-violet-600"
        >
          View Our Work
          <span className="ml-2">→</span>
        </Link>

      </div>

    </div>
  );
}
