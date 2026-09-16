import { education, experience } from "@/lib/data";

export function Experience() {
  return (
    <section id="experience" className="section-pad border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-copper">03 — Experience</p>
        <h2 className="mt-3 font-serif text-4xl sm:text-5xl">Where the work happened.</h2>

        <div className="mt-14 space-y-0">
          {experience.map((job) => (
            <article key={job.company} className="grid gap-6 border-t border-line py-10 md:grid-cols-[220px_1fr]">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-muted">{job.period}</p>
                <p className="mt-2 text-sm text-muted">{job.place}</p>
              </div>
              <div>
                <h3 className="font-serif text-3xl">{job.role}</h3>
                <p className="mt-1 text-accent">{job.company}</p>
                <ul className="mt-5 space-y-2 text-sm leading-7 text-muted">
                  {job.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-3">
                      <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-copper" />
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-4 grid gap-6 border-t border-line pt-10 md:grid-cols-2">
          {education.map((item) => (
            <div key={item.school} className="rounded-2xl border border-line bg-elev p-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-copper">{item.period}</p>
              <h3 className="mt-3 font-serif text-2xl">{item.credential}</h3>
              <p className="mt-2 text-sm text-muted">{item.school}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
