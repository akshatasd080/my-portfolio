import { projects } from "@/lib/data";
import { PhoneMock, PhonePair } from "./PhoneMock";
import { SectionKicker, SectionTitle } from "./Section";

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
            Enterprise mobile systems for solar operations, people management, and field teams.
          </p>
        </div>

        <div className="mt-12 space-y-6">
          {projects.map((project) => (
            <article
              key={project.title}
              className="grid gap-8 rounded-[2rem] border border-line bg-elev px-5 py-10 shadow-[0_12px_36px_var(--shadow)] sm:px-8 lg:grid-cols-[72px_1fr_280px] lg:items-center"
            >
              <p className="font-mono text-sm text-accent">{project.index}</p>
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="font-serif text-3xl">{project.title}</h3>
                  {project.live ? (
                    <span className="rounded-full bg-forest/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-forest">
                      Play Store
                    </span>
                  ) : null}
                </div>
                <p className="mt-2 text-muted">{project.subtitle}</p>
                <ul className="mt-5 space-y-2 text-sm leading-6 text-muted">
                  {project.points.map((point) => (
                    <li key={point} className="flex gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      {point}
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-bg px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex justify-center lg:justify-end">
                {"screens" in project && project.screens ? (
                  <PhonePair theme={project.theme} screens={project.screens} />
                ) : (
                  <PhoneMock theme={project.theme} />
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
