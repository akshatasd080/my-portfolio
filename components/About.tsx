import Image from "next/image";
import { capabilities, profile } from "@/lib/data";
import { SectionKicker, SectionTitle } from "./Section";

export function About() {
  return (
    <section id="about" className="section-pad">
      <div className="mx-auto grid max-w-6xl items-start gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[0.42fr_1fr]">
        <div>
          <SectionKicker>01 — About</SectionKicker>
          <SectionTitle>Data, dashboards, and production apps.</SectionTitle>
          <div className="relative mt-8 overflow-hidden rounded-[2rem] border border-line bg-elev shadow-[0_18px_40px_var(--shadow)]">
            <Image
              src={profile.photo}
              alt={profile.name}
              width={900}
              height={1125}
              className="block h-auto w-full"
              sizes="(min-width: 1024px) 280px, 90vw"
              priority
            />
          </div>
        </div>
        <div>
          <p className="max-w-2xl text-lg leading-8 text-muted">{profile.summary}</p>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {capabilities.map((item, index) => (
              <article
                key={item.title}
                className="rounded-[1.7rem] border border-line bg-elev p-6 shadow-[0_10px_30px_var(--shadow)]"
              >
                <p className="font-mono text-[10px] text-accent">0{index + 1}</p>
                <h3 className="mt-3 font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
