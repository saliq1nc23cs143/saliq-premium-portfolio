import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Briefcase } from "lucide-react";
import { Reveal, SectionHead } from "./ui";
import { experience } from "../data";

export default function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 78%", "end 62%"],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 26, mass: 0.4 });

  return (
    <section id="experience" className="relative scroll-mt-24 py-24 sm:py-28 lg:py-36">
      <div className="shell">
        <SectionHead
          index="03"
          label="Experience"
          title={
            <>
              Where the practice <span className="serif text-gold-soft">began</span>
            </>
          }
          description="Internships across data analysis and data visualization — hands-on work with real datasets, reporting and stakeholder communication."
        />

        <div ref={ref} className="relative mt-14 pl-8 sm:pl-12">
          {/* rail */}
          <div aria-hidden className="absolute left-[7px] top-2 bottom-2 w-px bg-white/[0.08] sm:left-[11px]" />
          <motion.div
            aria-hidden
            style={{ scaleY }}
            className="absolute left-[7px] top-2 bottom-2 w-px origin-top bg-gradient-to-b from-gold via-gold/60 to-transparent sm:left-[11px]"
          />

          <div className="space-y-6">
            {experience.map((job, i) => (
              <Reveal key={job.company} delay={0.08 * i}>
                <div className="relative">
                  <span aria-hidden className="absolute -left-8 top-8 flex h-4 w-4 items-center justify-center sm:-left-12">
                    <span className="absolute h-4 w-4 rounded-full bg-gold/15" />
                    <span className="h-[7px] w-[7px] rounded-full bg-gold shadow-[0_0_14px_rgba(214,180,106,.8)]" />
                  </span>

                  <article className="card card-hover group p-6 sm:p-8">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-2">
                          <Briefcase className="h-3.5 w-3.5 text-gold/70" strokeWidth={1.6} />
                          <span className="text-[0.58rem] uppercase tracking-[0.26em] text-silver/55">
                            {job.tag}
                          </span>
                        </div>
                        <h3 className="mt-3 font-display text-[1.25rem] leading-tight text-paper sm:text-[1.4rem]">
                          {job.role}
                        </h3>
                        <p className="mt-1.5 text-[0.85rem] text-gold/90">{job.company}</p>
                      </div>
                      <span className="rounded-full border border-white/10 bg-white/[0.02] px-3.5 py-1.5 text-[0.65rem] tracking-wide text-silver">
                        {job.period}
                      </span>
                    </div>

                    <p className="mt-5 max-w-2xl text-[0.88rem] leading-relaxed text-silver">
                      {job.summary}
                    </p>

                    <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                      {job.points.map((point) => (
                        <li key={point} className="flex gap-2.5 text-[0.82rem] leading-relaxed text-silver/85">
                          <span aria-hidden className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-gold/70" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </article>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
