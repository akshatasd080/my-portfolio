"use client";

import { FormEvent, useState } from "react";
import { profile } from "@/lib/data";

export function Contact() {
  const [sent, setSent] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || "");
    const email = String(form.get("email") || "");
    const message = String(form.get("message") || "");
    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name}\n${email}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <section id="contact" className="section-pad border-t border-line">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-copper">05 — Contact</p>
          <h2 className="mt-3 font-serif text-4xl sm:text-5xl">Let’s build the next release.</h2>
          <p className="mt-5 max-w-md text-muted">
            Available for full-time Flutter and mobile engineering roles. Reach out for product work, Play Store delivery, or CRM/HRMS builds.
          </p>

          <dl className="mt-10 space-y-5 text-sm">
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">Email</dt>
              <dd className="mt-1">
                <a className="hover:text-accent" href={`mailto:${profile.email}`}>
                  {profile.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">Phone</dt>
              <dd className="mt-1">
                <a className="hover:text-accent" href={profile.phoneHref}>
                  {profile.phone}
                </a>
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">Location</dt>
              <dd className="mt-1">{profile.location}</dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">LinkedIn</dt>
              <dd className="mt-1">
                <a className="hover:text-accent" href={profile.linkedin} target="_blank" rel="noreferrer">
                  akshat-saxena-454a8a250
                </a>
              </dd>
            </div>
          </dl>
        </div>

        <form onSubmit={onSubmit} className="rounded-3xl border border-line bg-elev p-6 sm:p-8">
          <label className="block text-sm">
            Name
            <input
              required
              name="name"
              className="mt-2 w-full rounded-xl border border-line bg-bg px-4 py-3 outline-none transition focus:border-accent"
            />
          </label>
          <label className="mt-5 block text-sm">
            Email
            <input
              required
              type="email"
              name="email"
              className="mt-2 w-full rounded-xl border border-line bg-bg px-4 py-3 outline-none transition focus:border-accent"
            />
          </label>
          <label className="mt-5 block text-sm">
            Message
            <textarea
              required
              name="message"
              rows={5}
              className="mt-2 w-full resize-y rounded-xl border border-line bg-bg px-4 py-3 outline-none transition focus:border-accent"
            />
          </label>
          <button
            type="submit"
            className="mt-6 w-full rounded-full bg-accent py-3 text-sm font-medium text-white transition hover:brightness-110"
          >
            {sent ? "Opening your email app…" : "Send a message"}
          </button>
          <p className="mt-3 text-center text-xs text-muted">
            Opens your mail client so the note goes directly to {profile.email}.
          </p>
        </form>
      </div>
    </section>
  );
}
