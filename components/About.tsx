import { capabilities, profile } from "@/lib/data";

export function About() {
  return (
    <section id="about" className="section-pad border-t border-line">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[0.4fr_1fr]">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-copper">01 — About</p>
          <h2 className="mt-3 font-serif text-4xl sm:text-5xl">A builder of operational software.</h2>
        </div>
        <div>
          <p className="max-w-2xl text-lg leading-8 text-muted">{profile.summary}</p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {capabilities.map((item) => (
              <article key={item.title} className="rounded-2xl border border-line bg-elev p-6">
                <h3 className="font-medium">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
