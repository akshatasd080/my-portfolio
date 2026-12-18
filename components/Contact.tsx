import { profile } from "@/lib/data";
import { SectionKicker, SectionTitle } from "./Section";

const details = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  { label: "Phone", value: profile.phone, href: profile.phoneHref },
  { label: "Location", value: profile.location },
  { label: "LinkedIn", value: "akshat-saxena-454a8a250", href: profile.linkedin },
];

export function Contact() {
  return (
    <section id="contact" className="section-pad">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <SectionKicker>05 — Contact</SectionKicker>
        <SectionTitle>Let’s build the next release.</SectionTitle>
        <p className="mt-5 max-w-xl text-muted">
          Available for full-time Data Analyst and Flutter / mobile engineering roles. Reach out directly by email, phone, or LinkedIn.
        </p>
        <dl className="mt-10 grid gap-4 sm:grid-cols-2">
          {details.map((item) => (
            <div key={item.label} className="rounded-[1.7rem] border border-line bg-elev px-5 py-5 shadow-[0_10px_30px_var(--shadow)]">
              <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">{item.label}</dt>
              <dd className="mt-2 text-base font-medium">
                {item.href ? (
                  <a
                    className="hover:text-accent"
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                  >
                    {item.value}
                  </a>
                ) : (
                  item.value
                )}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
