import PillButton from "./PillButton";
import Tag from "./Tag";
import { cta } from "../data/content";
import { site, emailLink } from "../data/site";


export default function Cta() {

  return (
    <>
<section aria-labelledby="cta-title" className="wrap pb-20 lg:pb-28">
  <div className="on-dark relative overflow-hidden rounded-[2rem] bg-ink px-6 py-16 text-center text-paper md:px-12 md:py-24">
    {/* lime arcs */}
    <svg className="pointer-events-none absolute -right-24 -bottom-32 h-[26rem] w-[26rem] md:-right-10 md:h-[34rem] md:w-[34rem]" viewBox="0 0 400 400" fill="none" aria-hidden="true" data-cta-arc>
      <circle cx="400" cy="400" r="300" stroke="#c8f31d" strokeWidth="56"></circle>
      <circle cx="400" cy="400" r="210" stroke="#c8f31d" strokeOpacity="0.35" strokeWidth="20"></circle>
    </svg>
    <svg className="pointer-events-none absolute -top-20 -left-20 hidden h-56 w-56 md:block" viewBox="0 0 200 200" fill="none" aria-hidden="true">
      <circle cx="0" cy="0" r="150" stroke="#ffffff" strokeOpacity="0.08" strokeWidth="30"></circle>
    </svg>

    <div className="relative">
      <Tag text={cta.tag} dark className="mx-auto" />
      <h2 id="cta-title" className="mx-auto mt-6 max-w-[14ch] text-[clamp(2.75rem,6.5vw,5.5rem)] leading-none tracking-[-0.045em]">{cta.title}</h2>
      <p className="mx-auto mt-5 max-w-[30rem] text-paper/75">{cta.text}</p>
      <div className="mt-10 flex flex-col items-center gap-6">
        <PillButton href={cta.button.href} variant="lime" size="lg">{cta.button.label}</PillButton>
        <a href={emailLink} className="border-b border-paper/30 pb-1 text-xl transition-colors hover:border-lime hover:text-lime md:text-2xl">{site.email}</a>
      </div>
    </div>
  </div>
</section>
    </>
  );
}
