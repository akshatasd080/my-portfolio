import { awards, certifications, skillGroups } from "@/lib/data";
import { SectionKicker, SectionTitle } from "./Section";

export function Skills() {
  return (
    <section id="skills" className="section-pad">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <SectionKicker>04 — Practice</SectionKicker>
        <SectionTitle>Tools I work with daily.</SectionTitle>

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <div key={group.label} className="rounded-[1.7rem] border border-line bg-elev p-5 shadow-[0_8px_24px_var(--shadow)]">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">{group.label}</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span key={item} className="rounded-full bg-bg px-3 py-1.5 text-sm text-ink">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-[2rem] bg-[#2a221c] p-8 text-[#f8f3ec] sm:p-10">
            {awards.map((award) => (
              <div key={award.title}>
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#e0b08a]">Recognition</p>
                <h3 className="mt-4 font-serif text-4xl">{award.title}</h3>
                <p className="mt-2 text-sm text-accent">{award.org}</p>
                <p className="mt-4 max-w-lg text-sm leading-7 text-white/70">{award.detail}</p>
              </div>
            ))}
          </div>
          <div className="rounded-[2rem] border border-line bg-elev p-8 shadow-[0_10px_30px_var(--shadow)]">
            <h3 className="font-serif text-2xl">Certifications</h3>
            <ul className="mt-5 space-y-3 text-sm leading-6 text-muted">
              {certifications.map((item) => (
                <li key={item} className="border-b border-line pb-3 last:border-0 last:pb-0">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
