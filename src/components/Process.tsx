import Tag from "./Tag";
import PillButton from "./PillButton";
import { processSection } from "../data/content";


export default function Process() {

  return (
    <>
<section id="process" aria-labelledby="process-title" className="section-space bg-soft">
  <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-6">
    <div className="lg:col-span-5">
      <div className="lg:sticky lg:top-32">
        <Tag text={processSection.kicker} />
        <h2 id="process-title" className="title-xl mt-5 max-w-[12ch]">{processSection.title}</h2>
        <p className="mt-6 max-w-[24rem] text-body">{processSection.intro}</p>
        <PillButton href="#contact" className="mt-10">Start a project</PillButton>
      </div>
    </div>

    <ol className="lg:col-span-6 lg:col-start-7">
      {
        processSection.steps.map((step, i) => (
          <li key={step.title} className="group grid grid-cols-[auto_1fr] gap-x-6 border-b border-ink/15 py-8 first:pt-0 md:gap-x-10" data-process-step>
            <span className="caps flex size-16 items-center justify-center rounded-full bg-paper text-3xl leading-none transition-colors duration-300 group-hover:bg-lime md:size-20 md:text-4xl">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div className="pt-2">
              <h3 className="text-3xl md:text-4xl">{step.title}</h3>
              <p className="mt-3 max-w-[30rem] text-body">{step.text}</p>
            </div>
          </li>
        ))
      }
    </ol>
  </div>
</section>
    </>
  );
}
