import { profile } from "@/lib/data";

export function Footer() {
  return (
    <footer className="px-5 pb-8 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 rounded-full border border-line bg-elev px-6 py-4 text-sm text-muted shadow-[0_8px_24px_var(--shadow)] sm:flex-row sm:items-center sm:justify-between">
        <p suppressHydrationWarning>© {new Date().getFullYear()} {profile.name}</p>
        <div className="flex gap-5">
          <a href={`mailto:${profile.email}`} className="hover:text-accent">Email</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="hover:text-accent">LinkedIn</a>
          <a href={profile.resume} download className="hover:text-accent">Resume</a>
        </div>
      </div>
    </footer>
  );
}
