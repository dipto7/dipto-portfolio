import PillButton from "./PillButton";
import Icon from "./Icon";
import { hero } from "../data/content";

const headline = hero.lines.join(" ").split(" ");
const last = headline.pop();

export default function Hero() {

  return (
    <>
<section aria-labelledby="hero-title" className="on-dark hero-grid relative overflow-hidden bg-ink text-paper">
  <div className="wrap relative pt-14 pb-16 text-center md:pt-20 lg:pb-24">
    <p className="tag reveal-fade mx-auto text-paper/80" style={{ "--d": "0.1s" } as React.CSSProperties}>
      <span className="size-2 rounded-full bg-lime" aria-hidden="true"></span>
      {hero.tag}
    </p>

    <h1 id="hero-title" className="caps reveal-fade mx-auto mt-6 max-w-[12ch] text-[clamp(3.5rem,11vw,8.5rem)] leading-[0.86] font-bold" style={{ "--d": "0.2s" } as React.CSSProperties}>
      {headline.join(" ")}
      <span className="mt-[0.08em] inline-block rounded-[0.12em] bg-lime px-[0.12em] pt-[0.07em] text-ink">{last}</span>
    </h1>

    <p className="reveal-fade mx-auto mt-7 max-w-[38rem] text-lg text-paper/75 md:text-xl" style={{ "--d": "0.35s" } as React.CSSProperties}>{hero.intro}</p>

    <div className="reveal-fade mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-4" style={{ "--d": "0.45s" } as React.CSSProperties}>
      <PillButton href={hero.primaryCta.href} variant="lime" size="lg">{hero.primaryCta.label}</PillButton>
      <a href={hero.secondaryCta.href} className="link-arrow">{hero.secondaryCta.label} <Icon name="arrow-right" className="size-4" /></a>
    </div>

  </div>
</section>
    </>
  );
}
