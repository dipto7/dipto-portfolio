"use client";

import { useState } from "react";
import SectionHead from "./SectionHead";
import PillButton from "./PillButton";
import Icon from "./Icon";
import { projects } from "../data/projects";
import { sections } from "../data/content";
import { site } from "../data/site";

const filters = ["All", ...new Set(projects.map((p) => p.category))];
// Projects shown before "Show all" is pressed
const FIRST = 8;
// Dribbble's image server resizes on request. Height 0 keeps the whole image, uncropped.
const src = (url: string, w: number) => `${url}?resize=${w}x0`;
const profiles = site.social.filter((s) => s.label !== "LinkedIn");

export default function Work() {
  const [filter, setFilter] = useState("All");
  const [all, setAll] = useState(false);
  const matching = projects.filter((p) => filter === "All" || p.category === filter);
  const visible = new Set((all ? matching : matching.slice(0, FIRST)).map((p) => p.href));

  return (
    <section id="work" aria-labelledby="work-title" className="on-dark section-space bg-ink text-paper">
  <div className="wrap">
    <SectionHead id="work-title" dark {...sections.work} />

    <div className="mt-10 hidden flex-wrap gap-2 [.js_&]:flex" role="group" aria-label="Filter projects">
      {filters.map((f) => (
        <button key={f} type="button" className="rounded-full border border-paper/25 px-5 py-2 text-sm font-semibold aria-pressed:border-lime aria-pressed:bg-lime aria-pressed:text-ink" aria-pressed={filter === f} onClick={() => { setFilter(f); setAll(false); }}>
          {f}
        </button>
      ))}
    </div>

    <div className="relative mt-8" data-cursor-area>
      <ul className="grid gap-4 md:grid-cols-2">
        {
          projects.map((p) => (
            <li key={p.href} data-category={p.category} hidden={!visible.has(p.href)}>
              <a href={p.href} target="_blank" rel="noopener" className="project group flex h-full flex-col rounded-3xl bg-ink-2 p-3 md:p-4">
                <div className="px-2 pt-1 pb-4">
                  <h3 className="flex items-start gap-2 text-xl md:text-2xl">
                    <Icon name="arrow-right" className="mt-1 size-5 shrink-0 rotate-45" />
                    {p.title}
                    <span className="sr-only">(opens in a new tab)</span>
                  </h3>
                  <p className="kicker mt-1.5 pl-7 text-paper/70">{p.category}</p>
                </div>
                <div className="relative mt-auto aspect-[4/3] overflow-hidden rounded-2xl bg-ink">
                  <img src={src(p.image, 800)} srcSet={`${src(p.image, 480)} 480w, ${src(p.image, 800)} 800w, ${src(p.image, 1200)} 1200w`} sizes="(min-width: 768px) 48vw, 100vw" alt="" width="800" height="600" className="h-full w-full object-contain" loading="lazy" decoding="async" />
                </div>
              </a>
            </li>
          ))
        }
      </ul>

      <div className="caps pointer-events-none absolute top-0 left-0 z-20 hidden size-36 items-center justify-center rounded-full bg-lime text-center text-2xl leading-none text-ink opacity-0 [.js_&]:md:flex" aria-hidden="true" data-cursor>
        View<br />project
      </div>
    </div>

    <div className="mt-12 flex flex-wrap justify-center gap-4">
      {visible.size < matching.length && (
        <button type="button" className="hidden h-14 rounded-full bg-lime px-8 text-sm font-bold tracking-[0.04em] text-ink uppercase [.js_&]:inline-block" onClick={() => setAll(true)} data-show-all>
          Show all {matching.length} projects
        </button>
      )}
      {profiles.map((s) => <PillButton key={s.label} href={s.href} variant="light" target="_blank" rel="noopener">{`View ${s.label}`}</PillButton>)}
    </div>
  </div>
</section>
  );
}
