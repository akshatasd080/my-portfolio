"use client";

import { useRef } from "react";
import Image from "next/image";
import { projects } from "@/lib/data";
import { SectionKicker, SectionTitle } from "./Section";

type Project = (typeof projects)[number];

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const card = useRef<HTMLElement>(null);
  const shot = project.screens?.[0];

  function onMove(event: React.MouseEvent<HTMLElement>) {
    const el = card.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(900px) rotateY(${x * 10}deg) rotateX(${-y * 8}deg) translateY(-8px)`;
  }

  function onLeave() {
    if (card.current) card.current.style.transform = "";
  }

  return (
    <article
      ref={card}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="project-card group flex flex-col overflow-hidden rounded-[1.8rem] border border-line bg-elev shadow-[0_14px_40px_var(--shadow)]"
      style={{ animationDelay: `${index * 0.12}s` }}
    >
      <div className="flex justify-center bg-gradient-to-b from-[#f3e6d8] to-bg px-6 pb-4 pt-8 dark:from-[#2a221c]">
        {shot ? (
          <div
            className="phone-float w-[150px] rounded-[1.9rem] bg-black p-[7px] shadow-xl"
            style={{ animationDelay: `${index * 0.35}s` }}
          >
            <div className="overflow-hidden rounded-[1.45rem] bg-black">
              <Image
                src={shot.src}
                alt={shot.alt}
                width={390}
                height={844}
                className="block h-auto w-full"
                sizes="150px"
              />
            </div>
          </div>
        ) : null}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-3">
          <p className="font-mono text-[11px] text-accent">{project.index}</p>
          {project.live ? (
            <span className="rounded-full bg-forest/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-forest">
              Play Store
            </span>
          ) : null}
        </div>
        <h3 className="mt-2 font-serif text-2xl">{project.title}</h3>
        <p className="mt-1 text-sm text-muted">{project.subtitle}</p>
        <p className="mt-3 flex-1 text-sm leading-6 text-muted">{project.points[0]}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span key={tag} className="rounded-full bg-bg px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-muted">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <section id="work" className="section-pad">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <SectionKicker>02 — Selected work</SectionKicker>
            <SectionTitle>Products in production.</SectionTitle>
          </div>
          <p className="max-w-sm text-sm leading-6 text-muted">
            Solar CRM and HRMS products with Flutter, REST APIs, PostgreSQL analytics, and Play Store releases.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
