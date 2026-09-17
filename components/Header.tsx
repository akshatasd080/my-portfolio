"use client";

import Image from "next/image";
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
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <div className="nav-pill mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-full border border-white/70 bg-elev/90 px-3 py-2 backdrop-blur-xl sm:px-4">
        <a href="#top" className="flex items-center gap-2.5 pl-1">
          <span className="relative inline-flex h-10 w-10 overflow-hidden rounded-2xl bg-[#2a221c]">
            <Image
              src={profile.photo}
              alt={profile.name}
              width={80}
              height={80}
              className="h-full w-full object-cover object-[center_18%]"
              priority
            />
          </span>
          <span className="hidden font-medium sm:block">Akshat Saxena</span>
        </a>

        <nav className="hidden items-center gap-4 xl:flex">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink/80 transition hover:text-accent"
            >
              <span className="mr-1.5 text-accent">{item.index}</span>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a
            href={profile.resume}
            download
            className="hidden items-center gap-2 rounded-full bg-accent px-4 py-2.5 text-xs font-semibold text-white shadow-[0_8px_20px_rgba(196,90,50,0.28)] transition hover:brightness-110 sm:inline-flex"
          >
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 4v10M8 10l4 4 4-4M6 18h12" />
            </svg>
            Download CV
          </a>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line xl:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="flex flex-col gap-1.5">
              <span className={`block h-px w-4 bg-ink transition ${open ? "translate-y-[4px] rotate-45" : ""}`} />
              <span className={`block h-px w-4 bg-ink transition ${open ? "-translate-y-[4px] -rotate-45" : ""}`} />
            </span>
          </button>
        </div>
      </div>

      {open ? (
        <div className="mx-auto mt-2 max-w-6xl rounded-[1.8rem] border border-line bg-elev px-5 py-6 shadow-lg xl:hidden">
          <nav className="flex flex-col gap-3">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="font-serif text-3xl"
              >
                <span className="mr-3 font-mono text-sm text-accent">{item.index}</span>
                {item.label}
              </a>
            ))}
            <a
              href={profile.resume}
              download
              className="mt-3 inline-flex w-fit rounded-full bg-accent px-5 py-3 text-sm text-white"
            >
              Download CV
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
