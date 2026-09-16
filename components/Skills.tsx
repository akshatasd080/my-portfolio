import { awards, certifications, skillGroups } from "@/lib/data";

export function Skills() {
  return (
    <section id="skills" className="section-pad border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-copper">04 — Practice</p>
        <h2 className="mt-3 font-serif text-4xl sm:text-5xl">Tools I work with daily.</h2>

        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <div key={group.label}>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">{group.label}</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full bg-elev px-3 py-1.5 text-sm ring-1 ring-line"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-3xl bg-[#1a1612] p-8 text-[#f6f1e8]">
            {awards.map((award) => (
              <div key={award.title}>
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#d4b48c]">Recognition</p>
                <h3 className="mt-4 font-serif text-4xl">{award.title}</h3>
                <p className="mt-2 text-sm text-[#e08a55]">{award.org}</p>
                <p className="mt-4 max-w-lg text-sm leading-7 text-[#f6f1e8]/75">{award.detail}</p>
              </div>
            ))}
          </div>
          <div className="rounded-3xl border border-line bg-elev p-8">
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
