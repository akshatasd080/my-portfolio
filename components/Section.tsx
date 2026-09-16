import type { ReactNode } from "react";

export function SectionKicker({ children }: { children: ReactNode }) {
  return (
    <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-accent">{children}</p>
  );
}

export function SectionTitle({ children }: { children: ReactNode }) {
  return <h2 className="mt-3 max-w-xl font-serif text-4xl leading-[1.05] sm:text-5xl">{children}</h2>;
}
