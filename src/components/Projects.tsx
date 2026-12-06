import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ChevronDown, Plus } from "lucide-react";
import { useState } from "react";
import { Reveal, SectionHead } from "./ui";
import ProjectVisual from "./ProjectVisual";
import { GithubIcon } from "./BrandIcons";
import { projects, type Project } from "../data";

function StatusBadge({ status }: { status: string }) {
  const tone = status.startsWith("Ongoing")
    ? "border-azure/30 bg-azure/[0.07] text-azure"
    : status === "Building"
      ? "border-gold/30 bg-gold/[0.07] text-gold"
      : "border-white/12 bg-white/[0.04] text-silver";
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[0.6rem] uppercase tracking-[0.14em] ${tone}`}
    >
      <span aria-hidden className="h-1 w-1 rounded-full bg-current" />
      {status}
    </span>
  );
}

function ProjectCard({ project, featured, flip }: { project: Project; featured: boolean; flip?: boolean }) {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();

  return (
    <motion.article
      whileHover={reduce ? undefined : { y: -4 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className="group card relative h-full overflow-hidden"
    >
      <div
        className={`grid h-full ${featured ? "lg:grid-cols-[1.15fr_1fr]" : "grid-rows-[auto_1fr]"}`}
      >
        <div
          className={`relative overflow-hidden ${
            featured
              ? `min-h-[240px] lg:min-h-[380px] ${flip ? "lg:order-2" : ""}`
              : "aspect-[16/10] border-b border-white/[0.06]"
          }`}
        >
          <div className="absolute inset-0 transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]">
            <ProjectVisual variant={project.visual} accent={project.accent} />
          </div>
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              background: featured
                ? "linear-gradient(to top, rgba(8,11,18,.5), transparent 55%)"
                : "linear-gradient(to top, rgba(8,11,18,.35), transparent 45%)",
            }}
          />
          <div className="absolute left-4 top-4 flex items-center gap-2">
            <span className="rounded-md border border-white/10 bg-black/40 px-2 py-1 font-display text-[0.6rem] tracking-[0.2em] text-silver backdrop-blur">
              {project.number}
            </span>
            {project.status && <StatusBadge status={project.status} />}
          </div>
        </div>

        <div className={`flex flex-col p-6 sm:p-7 ${featured ? "" : ""}`}>
          <h3 className="font-display text-[1.15rem] uppercase leading-tight tracking-[-0.01em] text-paper sm:text-[1.3rem]">
            {project.title}
          </h3>
          <p className="mt-1.5 text-[0.78rem] uppercase tracking-[0.14em] text-gold/80">
            {project.subtitle}
          </p>
          <p className="mt-4 text-[0.87rem] leading-relaxed text-silver">{project.description}</p>

          <div className="mt-5 flex flex-wrap gap-1.5">
            {project.tech.map((t) => (
              <span
                key={t}
                className="rounded-md border border-white/[0.08] bg-white/[0.025] px-2 py-1 text-[0.68rem] text-silver/85"
              >
                {t}
              </span>
            ))}
          </div>

          <div className="mt-auto pt-6">
            <AnimatePresence initial={false}>
              {open && (
                <motion.div
                  key="details"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <div className="mb-5 rounded-xl border border-white/[0.07] bg-white/[0.02] p-4">
                    <p className="text-[0.58rem] uppercase tracking-[0.24em] text-silver/50">
                      Key features
                    </p>
                    <ul className="mt-3 grid gap-2">
                      {project.features.map((f) => (
                        <li key={f} className="flex gap-2.5 text-[0.8rem] leading-relaxed text-silver/85">
                          <span aria-hidden className="mt-[6px] h-1 w-1 shrink-0 rounded-full bg-gold/70" />
                          {f}
                        </li>
                      ))}
                    </ul>
                    {project.visual === "trends" && (
                      <p className="mt-3 border-t border-white/[0.06] pt-3 text-[0.72rem] leading-relaxed text-silver/55">
                        Platform integrations are in progress; live data is not yet available from
                        every source.
                      </p>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                className="inline-flex items-center gap-2 rounded-full border border-white/12 px-4 py-2 text-[0.75rem] text-paper transition-colors duration-300 hover:border-gold/45 hover:bg-gold/[0.06]"
              >
                {open ? "Hide details" : "Project details"}
                {open ? (
                  <ChevronDown className="h-3.5 w-3.5 rotate-180 transition-transform" />
                ) : (
                  <Plus className="h-3.5 w-3.5" />
                )}
              </button>

              {project.github ? (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-2 text-[0.75rem] text-silver transition-colors hover:text-gold"
                >
                  <GithubIcon className="h-3.5 w-3.5" />
                  GitHub
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              ) : (
                <span className="text-[0.68rem] tracking-wide text-silver/40">
                  Repository not public
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="relative scroll-mt-24 overflow-hidden py-24 sm:py-28 lg:py-36">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(45% 40% at 12% 6%, rgba(214,180,106,.08), transparent 65%), radial-gradient(50% 45% at 92% 78%, rgba(86,139,255,.10), transparent 70%)",
        }}
      />

      <div className="shell relative">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHead
            index="04"
            label="Featured Projects"
            title={
              <>
                Selected <span className="serif text-gold-soft">work</span>
              </>
            }
            description="Six projects spanning analytics, applied AI, inclusive technology and computer vision — built to be used, not just demonstrated."
          />
          <Reveal delay={0.2}>
            <a
              href="https://github.com/saliq1nc23cs143"
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2 text-[0.78rem] text-silver transition-colors hover:text-gold"
            >
              <GithubIcon className="h-4 w-4" />
              Browse GitHub profile
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-4 lg:grid-cols-12">
          {projects.map((project, i) => {
            const featured = i === 0 || i === 3;
            return (
              <Reveal
                key={project.id}
                delay={0.05 * (i % 2)}
                className={featured ? "lg:col-span-12" : "lg:col-span-6"}
              >
                <ProjectCard project={project} featured={featured} flip={i === 3} />
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.1}>
          <p className="mt-8 max-w-2xl text-[0.72rem] leading-relaxed text-silver/45">
            Project visuals are custom interface illustrations — design mockups drawn for this
            portfolio, not screenshots. Status labels reflect the current state of each build.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
