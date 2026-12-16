import { Fragment } from "react";
import CircleLink from "./CircleLink";
import Icon from "./Icon";
import Tag from "./Tag";
import { about } from "../data/content";

// "[word]" in the statement = grey accent word
const words = about.statement.split(/(\[[^\]]+\])/).flatMap((part) =>
  part.startsWith("[")
    ? [{ text: part.slice(1, -1), grey: true }]
    : part.split(" ").filter(Boolean).map((w) => ({ text: w, grey: false })),
);

export default function About() {

  return (
    <>
<section id="about" aria-labelledby="about-title" className="relative overflow-hidden section-space">
  {/* decorative triangle */}
  <div className="pointer-events-none absolute top-24 right-0 hidden lg:block" aria-hidden="true">
    <span className="block size-0 border-t-[72px] border-l-[72px] border-t-transparent border-l-ink"></span>
    <span className="absolute -bottom-3 -left-8 block size-8 rounded-tr-full bg-lime"></span>
  </div>

  <div className="wrap">
    <div className="grid gap-6 lg:grid-cols-12">
      <div className="lg:col-span-2 lg:pt-3"><Tag text={about.kicker} /></div>
      <h2
        id="about-title"
        className="caps text-[clamp(2.5rem,6.4vw,5.5rem)] leading-[0.95] font-bold lg:col-span-10"
        data-fill-text
      >
        {
          words.map((w, i) =>
            w.grey ? (
              <Fragment key={i}><span className="fill-word text-mute">{w.text}</span> </Fragment>
            ) : (
              <Fragment key={i}><span className="fill-word" data-fill-word>{w.text}</span> </Fragment>
            ),
          )
        }
      </h2>
    </div>

    <div className="mt-16 grid gap-12 md:grid-cols-2 lg:mt-24 lg:grid-cols-12 lg:gap-6">
      {/* facts */}
      <dl className="grid grid-cols-3 gap-4 border-ink/10 md:col-span-2 lg:col-span-3 lg:grid-cols-1 lg:gap-8 lg:border-r lg:pr-8">
        {
          about.facts.map((f) => (
            <div key={f.label}>
              <dt className="sr-only">{f.label}</dt>
              <dd>
                <span className="caps block text-5xl leading-none lg:text-6xl">{f.value}</span>
                <span className="mt-1 block text-sm leading-snug text-body">{f.label}</span>
              </dd>
            </div>
          ))
        }
      </dl>

      {/* text + circle link */}
      <div className="lg:col-span-4 lg:col-start-5">
        <p className="text-body">{about.text}</p>
        <CircleLink href={about.cta.href} className="mt-10">{about.cta.label}</CircleLink>
      </div>

      {/* image + floating card */}
      <div className="relative flex flex-col gap-4 lg:col-span-4 lg:col-start-9 lg:block">
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl bg-ink lg:ml-auto lg:aspect-[4/5] lg:w-[85%]" aria-hidden="true">
          <span className="absolute -right-16 -bottom-16 size-64 rounded-full border-[40px] border-lime"></span>
          <span className="caps absolute bottom-6 left-6 text-6xl leading-none text-paper">UX<br />UI</span>
        </div>
        <div className="order-first rounded-2xl lg:absolute lg:-top-8 lg:left-0 lg:w-[62%] bg-soft p-6 shadow-[0_20px_40px_-20px_rgba(0,0,0,0.25)] md:p-7">
          <Icon name="quote" className="size-6 text-ink" />
          <p className="mt-4 text-[0.9375rem] leading-snug text-body">{about.cardText}</p>
          <p className="caps mt-5 flex items-center gap-2 text-2xl leading-none">
            <span className="inline-block size-2.5 rounded-full bg-lime ring-4 ring-ink" aria-hidden="true"></span>
            {about.cardTitle}
          </p>
        </div>
      </div>
    </div>
  </div>
</section>
    </>
  );
}
