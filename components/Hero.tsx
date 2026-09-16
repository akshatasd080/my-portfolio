import { profile, stats } from "@/lib/data";
import { DeviceStack } from "./PhoneMock";

export function Hero() {
  return (
    <section id="top" className="mx-auto max-w-6xl px-5 pb-20 pt-10 sm:px-8 sm:pt-16">
      <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="reveal">
          <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-accent">
            {profile.availability}
          </p>
          <h1 className="mt-5 font-serif text-[4.2rem] leading-[0.88] tracking-tight text-ink sm:text-8xl">
            {profile.firstName}
            <span className="mt-1 block text-accent">{profile.lastName}</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-muted">
            {profile.role} based in {profile.location}. I build production
            mobile systems for CRM, HR, and field operations — then ship them
            to the Play Store.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#work"
              className="rounded-full bg-accent px-6 py-3 text-sm font-medium text-white transition hover:brightness-110"
            >
              View selected work
            </a>
            <a
              href={profile.resume}
              download
              className="rounded-full border border-line px-6 py-3 text-sm font-medium transition hover:border-ink"
            >
              Download resume
            </a>
          </div>
        </div>
        <DeviceStack />
      </div>

      <dl className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-4">
        {stats.map((item) => (
          <div key={item.label} className="bg-elev px-5 py-6">
            <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
              {item.label}
            </dt>
            <dd className="mt-2 font-serif text-4xl">{item.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
