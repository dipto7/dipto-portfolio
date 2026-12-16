import SectionHead from "./SectionHead";
import PillButton from "./PillButton";
import Icon from "./Icon";
import { services } from "../data/services";
import { sections } from "../data/content";
import { cx } from "../lib/cx";

// Card colours rotate: lime, dark, white
const looks = [
  { card: "bg-lime text-ink", body: "text-ink/80", line: "border-ink/20", icon: "bg-ink text-lime" },
  { card: "bg-ink-2 text-paper", body: "text-paper/70", line: "border-paper/15", icon: "bg-lime text-ink" },
  { card: "bg-paper text-ink", body: "text-body", line: "border-ink/15", icon: "bg-ink text-lime" },
] as const;

export default function Services() {

  return (
    <>
<section id="services" aria-labelledby="services-title" className="on-dark section-space bg-ink text-paper">
  <div className="wrap">
    <SectionHead id="services-title" dark {...sections.services} />

    <ul className="mt-14 grid gap-4 md:grid-cols-2 lg:mt-20 lg:grid-cols-3">
      {
        services.map((s, i) => {
          const look = looks[i % looks.length]!;
          return (
            <li key={s.title} className={cx(["service group flex flex-col rounded-3xl p-7 md:p-8", look.card])}>
              <div className={cx(["flex items-center justify-between border-b pb-4", look.line])}>
                <span className="kicker">{String(i + 1).padStart(2, "0")}</span>
                <span className={cx(["flex size-12 items-center justify-center rounded-full transition-transform duration-500 group-hover:rotate-[-12deg]", look.icon])}>
                  <Icon name={s.icon} className="size-6" />
                </span>
              </div>
              <h3 className="mt-8 text-3xl md:text-[2.125rem]">{s.title}</h3>
              <p className={cx(["mt-3 text-[0.9375rem]", look.body])}>{s.text}</p>
              <ul className={cx(["mt-6 border-t text-[0.9375rem] font-medium", look.line])}>
                {s.deliverables.map((d) => (
                  <li key={d} className={cx(["border-b py-2.5", look.line])}>{d}</li>
                ))}
              </ul>
              <a href="#contact" className="link-arrow mt-auto self-start pt-8">
                Ask about this <Icon name="arrow-right" className="size-4" />
              </a>
            </li>
          );
        })
      }

      {/* closing card */}
      <li className="flex flex-col justify-between rounded-3xl border border-dashed border-paper/25 p-7 md:p-8">
        <div>
          <span className="caps text-6xl leading-none text-lime" aria-hidden="true">?</span>
          <h3 className="mt-6 text-3xl md:text-[2.125rem]">Have something else in mind?</h3>
          <p className="mt-3 text-[0.9375rem] text-paper/70">
            Tell me about your product and goals, and I'll suggest where to start.
          </p>
        </div>
        <PillButton href="#contact" variant="lime" className="mt-10">Talk to me</PillButton>
      </li>
    </ul>
  </div>
</section>
    </>
  );
}
