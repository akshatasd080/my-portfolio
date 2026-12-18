import Image from "next/image";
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
                  <span key={`${group.label}-${item}`} className="rounded-full bg-bg px-3 py-1.5 text-sm text-ink">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {awards.length > 0 ? (
          <div className="mt-8 grid items-stretch gap-5 lg:grid-cols-2">
            {awards.map((award) => (
              <div
                key={award.title}
                className="flex flex-col justify-center rounded-[2rem] bg-[#2a221c] p-8 text-[#f8f3ec] sm:p-10"
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#e0b08a]">Recognition</p>
                <h3 className="mt-4 font-serif text-4xl">{award.title}</h3>
                <p className="mt-2 text-sm text-accent">{award.org}</p>
                <p className="mt-4 max-w-lg text-sm leading-7 text-white/70">{award.detail}</p>
              </div>
            ))}
            {awards.map((award) => (
              <div
                key={`${award.title}-photo`}
                className="overflow-hidden rounded-[2rem] border border-line bg-elev shadow-[0_18px_40px_var(--shadow)]"
              >
                <Image
                  src={award.image}
                  alt={`${award.title} — ${award.org}`}
                  width={1080}
                  height={1350}
                  className="block h-auto w-full"
                  sizes="(min-width: 1024px) 480px, 90vw"
                />
              </div>
            ))}
          </div>
        ) : null}

        {certifications.length > 0 ? (
          <div className="mt-5 rounded-[2rem] border border-line bg-elev p-8 shadow-[0_10px_30px_var(--shadow)]">
            <h3 className="font-serif text-2xl">Certifications</h3>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {certifications.map((item) => (
                <li key={item} className="border-b border-line pb-3 text-sm leading-6 text-muted last:border-0 last:pb-0 sm:[&:nth-last-child(-n+2)]:border-0 sm:[&:nth-last-child(-n+2)]:pb-0">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </section>
  );
}
