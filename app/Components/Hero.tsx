import HeroSphere from "./HeroSphere";
import FloatingPills from "./FloatingPills";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#faf9f7]">
      {/* Glow */}
      <div className="absolute right-0 top-20 h-[650px] w-[650px] rounded-full bg-violet-300/20 blur-[150px]" />

      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10">

        <div className="grid items-center gap-16 lg:grid-cols-2">

          {/* LEFT */}

          <div>

            <span className="inline-flex rounded-full border border-violet-200 bg-violet-50 px-4 py-2 text-xs font-medium tracking-wide text-violet-700">
              AI • STRATEGY • CONTENT • GROWTH
            </span>

            <h1 className="mt-8 font-serif text-5xl leading-tight tracking-tight text-zinc-900 md:text-7xl">
              Marketing.
              <br />
              Engineered for
              <br />
              the <span className="text-violet-700">AI Era.</span>
            </h1>

            <p className="mt-8 max-w-xl text-lg leading-8 text-zinc-600">
              Humanverse combines AI strategy, creativity and automation to
              build marketing systems that don't just generate attention —
              they generate growth.
            </p>

            <div className="mt-10 flex gap-4">

              <Link
                href="/contact"
                className="rounded-xl bg-black px-7 py-4 text-white transition hover:bg-zinc-800"
              >
                Start a Project →
              </Link>

              <Link
                href="/work"
                className="rounded-xl border border-zinc-300 bg-white px-7 py-4 transition hover:bg-zinc-100"
              >
                View Our Work
              </Link>

            </div>

          </div>

          {/* RIGHT */}

          <div className="relative flex justify-center">

            <FloatingPills />

            <HeroSphere />

          </div>

        </div>

      </div>

    </section>
  );
}
