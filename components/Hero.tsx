import { highlights, profile } from "@/lib/data";
import { DeviceStack } from "./PhoneMock";

const highlightIcons = [
  <svg key="flutter" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6">
    <path d="M4 14 14 4h6L10 14l5 5H9l-5-5Z" />
  </svg>,
  <svg key="code" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6">
    <path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 5l-4 14" />
  </svg>,
  <svg key="team" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6">
    <circle cx="9" cy="8" r="3" />
    <circle cx="16" cy="9" r="2.4" />
    <path d="M3 19c.8-3 3-4.5 6-4.5s5.2 1.5 6 4.5M14 14.6c1.8-.3 3.7.6 4.6 3.4" />
  </svg>,
  <svg key="solve" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6">
    <path d="M4 19h16M7 16V9a5 5 0 0 1 10 0v7M9 19v2M15 19v2" />
  </svg>,
];

export function Hero() {
  return (
    <section id="top" className="relative overflow-x-clip">
      <div className="pointer-events-none absolute -left-16 bottom-0 h-48 w-48 rounded-full bg-[#c9d9b8]/50 blur-2xl" />
      <div className="relative mx-auto max-w-6xl px-5 pb-16 pt-10 sm:px-8 sm:pt-12">
        <div className="grid items-center gap-8 lg:grid-cols-[1fr_1.05fr]">
          <div className="reveal">
            <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-forest">
              <span className="h-2 w-2 rounded-full bg-forest" />
              {profile.availability}
            </p>
            <h1 className="mt-5 font-serif text-[4.6rem] leading-[0.86] tracking-tight text-ink sm:text-[6.4rem]">
              {profile.firstName}
              <span className="mt-1 block text-accent">{profile.lastName}</span>
            </h1>
            <span className="mt-5 block h-[3px] w-24 rounded-full bg-accent" />
            <p className="mt-6 max-w-lg text-[17px] leading-8 text-muted">
              {profile.role} based in {profile.location}. I analyze business
              data, build interactive dashboards, and ship production Flutter
              apps for CRM, HRMS, and field operations to the Play Store.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(196,90,50,0.28)] transition hover:brightness-110"
              >
                <span>→</span> View Selected Work
              </a>
              <a
                href={profile.resume}
                download
                className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-6 py-3.5 text-sm font-semibold text-ink shadow-sm dark:bg-elev"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M7 4h7l4 4v12H7z" />
                  <path d="M14 4v4h4" />
                </svg>
                Download Resume
              </a>
            </div>
          </div>
          <DeviceStack />
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((item, index) => (
            <div key={item.title} className="flex items-start gap-3 rounded-2xl px-1 py-2">
              <span className="mt-0.5 text-accent">{highlightIcons[index]}</span>
              <div>
                <p className="font-semibold">{item.title}</p>
                <p className="text-sm text-muted">{item.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
