import { ArrowUp, Mail } from "lucide-react";
import { contact, footer, profile } from "../data";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-white/[0.07]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -bottom-40 h-80"
        style={{
          background: "radial-gradient(50% 100% at 50% 100%, rgba(214,180,106,.10), transparent 70%)",
        }}
      />
      <div className="shell relative py-14">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <p className="font-display text-[0.95rem] uppercase tracking-[0.14em] text-paper">
              {profile.name}
            </p>
            <p className="mt-3 max-w-xs text-[0.8rem] leading-relaxed text-silver/60">
              {footer.tagline}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href={contact.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              className="group inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-[0.75rem] text-silver transition-colors hover:border-gold/40 hover:text-paper"
            >
              <LinkedinIcon className="h-3.5 w-3.5" />
              LinkedIn
            </a>
            <a
              href={contact.github}
              target="_blank"
              rel="noreferrer noopener"
              className="group inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-[0.75rem] text-silver transition-colors hover:border-gold/40 hover:text-paper"
            >
              <GithubIcon className="h-3.5 w-3.5" />
              GitHub
            </a>
            <a
              href={`mailto:${contact.email}`}
              className="group inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-[0.75rem] text-silver transition-colors hover:border-gold/40 hover:text-paper"
            >
              <Mail className="h-3.5 w-3.5" strokeWidth={1.7} />
              Email
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/[0.06] pt-6 sm:flex-row sm:items-center">
          <p className="text-[0.7rem] tracking-wide text-silver/40">
            © {year} {profile.name}. All rights reserved.
          </p>
          <a
            href="#home"
            className="group inline-flex items-center gap-2 text-[0.62rem] uppercase tracking-[0.26em] text-silver/50 transition-colors hover:text-paper"
          >
            Back to top
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/10 transition-colors group-hover:border-gold/40">
              <ArrowUp className="h-3 w-3 transition-transform group-hover:-translate-y-0.5" />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
