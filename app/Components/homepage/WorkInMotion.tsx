import Link from "next/link";
import { Row } from "@/app/Components/work/Showcase";
import { SHOWCASE } from "@/app/lib/work";

const grids = SHOWCASE.find((r) => r.id === "grids")!;

export default function WorkInMotion() {
  return (
    <section id="work" aria-label="Our work" className="flex flex-col gap-10 py-24">
      <div className="mx-auto flex w-full max-w-[1320px] flex-wrap items-end justify-between gap-6 px-[5%] xl:px-0">
        <div className="flex flex-col gap-4">
          <span className="text-[11px] font-semibold tracking-[0.3em] text-subtle">( OUR WORK )</span>
          <h2 className="font-serif text-[clamp(38px,4.4vw,64px)] font-medium leading-[1.02]">
            Proof, <em className="text-wine">not promises.</em>
          </h2>
        </div>
        <Link
          href="/work"
          className="border-b border-ink pb-1 text-[13px] font-semibold tracking-[0.2em] transition-colors hover:border-wine hover:text-wine"
        >
          SEE ALL OUR WORK →
        </Link>
      </div>
      <Row row={{ ...grids, title: "", accent: "" }} reverse={false} hideTitle />
    </section>
  );
}
