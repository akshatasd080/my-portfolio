import { education, experience } from "@/lib/data";
import { SectionKicker, SectionTitle } from "./Section";

export function Experience() {
  return (
    <section id="experience" className="section-pad">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <SectionKicker>03 — Experience</SectionKicker>
        <SectionTitle>Where the work happened.</SectionTitle>

        <div className="mt-12 space-y-5">
          {experience.map((job) => (
            <article
              key={job.company}
              className="grid gap-6 rounded-[2rem] border border-line bg-elev p-6 shadow-[0_12px_36px_var(--shadow)] md:grid-cols-[220px_1fr] md:p-8"
            >
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-accent">{job.period}</p>
                <p className="mt-2 text-sm text-muted">{job.place}</p>
              </div>
              <div>
                <h3 className="font-serif text-3xl">{job.role}</h3>
                <p className="mt-1 font-medium text-accent">{job.company}</p>
                <ul className="mt-5 space-y-2 text-sm leading-7 text-muted">
                  {job.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-3">
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-copper" />
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <div className={`mt-5 grid gap-4 ${education.length > 1 ? "md:grid-cols-2" : ""}`}>
          {education.map((item) => (
            <div
              key={item.school}
              className="rounded-[2rem] border border-line bg-elev p-6 shadow-[0_10px_30px_var(--shadow)]"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">{item.period}</p>
              <h3 className="mt-3 font-serif text-2xl">{item.credential}</h3>
              <p className="mt-2 text-sm text-muted">{item.school}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
