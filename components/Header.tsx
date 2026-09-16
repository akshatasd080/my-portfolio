"use client";

import { useEffect, useState } from "react";
import { nav, profile } from "@/lib/data";
import { ThemeToggle } from "./ThemeToggle";

export function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <a href="#top" className="font-serif text-xl tracking-tight text-ink">
          AS
        </a>

        <nav className="hidden items-center gap-5 lg:flex">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted transition hover:text-ink"
            >
              <span className="mr-2 text-copper">{item.index}</span>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <a
            href={profile.resume}
            download
            className="hidden rounded-full bg-ink px-4 py-2 text-xs font-medium tracking-wide text-bg transition hover:bg-accent sm:inline-flex"
          >
            Download CV
          </a>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">Menu</span>
            <span className="flex flex-col gap-1.5">
              <span className={`block h-px w-4 bg-ink transition ${open ? "translate-y-[4px] rotate-45" : ""}`} />
              <span className={`block h-px w-4 bg-ink transition ${open ? "-translate-y-[4px] -rotate-45" : ""}`} />
            </span>
          </button>
        </div>
      </div>

      {open ? (
        <div className="border-t border-line bg-bg px-5 py-6 lg:hidden">
          <nav className="flex flex-col gap-4">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="font-serif text-3xl"
              >
                <span className="mr-3 font-mono text-sm text-copper">{item.index}</span>
                {item.label}
              </a>
            ))}
            <a
              href={profile.resume}
              download
              className="mt-4 inline-flex w-fit rounded-full bg-ink px-5 py-3 text-sm text-bg"
            >
              Download CV
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
