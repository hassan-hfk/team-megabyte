import Reveal from '@/components/ui/Reveal';

/** "Forged in battle, driven by passion, united as Megabyte." */
export default function Manifesto() {
  return (
    <section className="px-site py-28 text-center md:pb-36 md:pt-40">
      <Reveal>
        <p className="kicker mb-10 font-normal text-white/65">Chapter one — who we are</p>
        <h2 className="m-0 flex flex-col items-center gap-1 font-normal">
          <span className="display text-[clamp(52px,9vw,140px)] leading-[0.92]">Forged in battle,</span>
          <span className="serif-i text-[clamp(48px,8vw,124px)] leading-none text-white/70">driven by passion,</span>
          <span className="display text-[clamp(52px,9vw,140px)] leading-[0.92]">
            united as <span className="text-red">Megabyte.</span>
          </span>
        </h2>
        <p className="mx-auto mt-14 max-w-[620px] text-[19px] leading-relaxed text-white/75">
          Expert engineers, fearless builders and fierce competitors. Since 2022 we have designed, machined and fought combat robots — and carried
          Pakistan&apos;s flag into every arena we enter.
        </p>
      </Reveal>
    </section>
  );
}
