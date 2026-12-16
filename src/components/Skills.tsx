import Tag from "./Tag";
import { skillGroups } from "../data/skills";
import { sections } from "../data/content";


export default function Skills() {

  return (
    <>
<section id="skills" aria-labelledby="skills-title" className="section-space">
  <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-6">
    <div className="lg:col-span-4">
      <Tag text={sections.skills.kicker} />
      <h2 id="skills-title" className="title-xl mt-5">{sections.skills.title}</h2>
      <p className="mt-6 max-w-[20rem] text-body">{sections.skills.intro}</p>
    </div>
    <div className="space-y-3 lg:col-span-7 lg:col-start-6">
      {
        skillGroups.map((g) => (
          <div key={g.title} className="rounded-2xl bg-soft p-6 md:p-8">
            <h3 className="text-2xl">{g.title}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {g.items.map((item) => <li key={item} className="rounded-full bg-paper px-4 py-1.5 text-sm font-medium">{item}</li>)}
            </ul>
          </div>
        ))
      }
    </div>
  </div>
</section>
    </>
  );
}
