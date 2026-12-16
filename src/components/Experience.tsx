import SectionHead from "./SectionHead";
import { jobs } from "../data/experience";
import { sections } from "../data/content";


export default function Experience() {

  return (
    <>
<section id="experience" aria-labelledby="experience-title" className="section-space bg-paper text-ink">
  <div className="wrap">
    <SectionHead id="experience-title" {...sections.experience} />

    <ol className="mt-12 border-t border-ink/15 lg:mt-16">
      {
        jobs.map((job) => (
          <li key={job.company} className="grid gap-4 border-b border-ink/15 py-8 md:py-10 lg:grid-cols-12 lg:gap-6">
            <div className="lg:col-span-3">
              <p className="kicker inline-block rounded-full bg-lime px-3 py-1.5 text-[0.6875rem]">{job.period}</p>
            </div>
            <div className="lg:col-span-4">
              <h3 className="text-2xl md:text-3xl">{job.role}</h3>
              <p className="mt-2 font-semibold">{job.company}</p>
            </div>
            <ul className="list-disc space-y-2 pl-4 text-[0.9375rem] text-body lg:col-span-5">
              {job.points.map((p) => <li key={p}>{p}</li>)}
            </ul>
          </li>
        ))
      }
    </ol>
  </div>
</section>
    </>
  );
}
