import { projects } from "@/lib/data";
import { PhoneMock, PhonePair } from "./PhoneMock";

export function Projects() {
  return (
    <section id="work" className="section-pad border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-copper">02 — Selected work</p>
            <h2 className="mt-3 font-serif text-4xl sm:text-5xl">Products in production.</h2>
          </div>
          <p className="max-w-sm text-sm leading-6 text-muted">
            Enterprise mobile systems for solar operations, people management, and field teams.
          </p>
        </div>

        <div className="mt-14 divide-y divide-line border-y border-line">
          {projects.map((project) => (
            <article
              key={project.title}
              className="grid gap-8 py-12 transition hover:bg-elev/70 lg:grid-cols-[140px_1fr_260px] lg:items-center"
            >
              <p className="font-mono text-sm text-copper">{project.index}</p>
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="font-serif text-3xl">{project.title}</h3>
                  {project.live ? (
                    <span className="rounded-full border border-forest/30 bg-forest/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-forest">
                      Play Store
                    </span>
                  ) : null}
                </div>
                <p className="mt-2 text-muted">{project.subtitle}</p>
                <ul className="mt-5 space-y-2 text-sm leading-6 text-muted">
                  {project.points.map((point) => (
                    <li key={point} className="flex gap-3">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                      {point}
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-line px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-muted"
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
