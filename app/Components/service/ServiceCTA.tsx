import Link from "next/link";

export default function ServiceCTA() {
  return (
    <section className="bg-[#FAFAFA] py-24">

      <div className="mx-auto max-w-[1450px] px-8 lg:px-16">

        <div className="overflow-hidden rounded-[32px] border border-[#ECECEC] bg-gradient-to-r from-[#F8F5FF] via-white to-[#F8F5FF]">

          <div className="grid items-center gap-10 px-14 py-14 lg:grid-cols-2">

            {/* Left */}

            <div>

              <span className="text-xs font-semibold uppercase tracking-[0.28em] text-violet-500">
                READY TO GROW?
              </span>

              <h2 className="mt-5 font-serif text-5xl leading-tight text-black">
                Let's build your next
                <br />
                growth engine.
              </h2>

            </div>

            {/* Right */}

            <div className="flex flex-col justify-center border-l border-[#E5E5E5] pl-14">

              <p className="max-w-md text-[17px] leading-8 text-zinc-600">
                Book a free strategy call and discover how Humanverse
                can help your business grow with AI-powered marketing.
              </p>

              <Link
                href="/contact"
                className="mt-8 inline-flex w-fit items-center rounded-full bg-black px-8 py-4 text-sm font-medium text-white transition-all duration-300 hover:bg-violet-600"
              >
                Book a Strategy Call
                <span className="ml-3">→</span>
              </Link>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}
