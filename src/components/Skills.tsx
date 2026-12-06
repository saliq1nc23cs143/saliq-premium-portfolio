import { motion, useReducedMotion } from "framer-motion";
import { BrainCircuit, Code2, Compass, Database, LineChart, LayoutTemplate, Wrench } from "lucide-react";
import { Reveal, SectionHead } from "./ui";
import { skillGroups, type SkillGroup } from "../data";

const icons: Record<SkillGroup["icon"], typeof Code2> = {
  code: Code2,
  layout: LayoutTemplate,
  chart: LineChart,
  brain: BrainCircuit,
  database: Database,
  tool: Wrench,
  compass: Compass,
};

export default function Skills() {
  const reduce = useReducedMotion();

  return (
    <section id="skills" className="relative scroll-mt-24 overflow-hidden py-24 sm:py-28 lg:py-36">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(50% 45% at 88% 8%, rgba(86,139,255,.10), transparent 65%), radial-gradient(45% 40% at 8% 85%, rgba(214,180,106,.08), transparent 70%)",
        }}
      />

      <div className="shell relative">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHead
            index="02"
            label="Technical Skills"
            title={
              <>
                A toolkit built for <span className="serif text-gold-soft">real problems</span>
              </>
            }
          />
          <Reveal delay={0.2}>
            <p className="max-w-xs text-[0.8rem] leading-relaxed text-silver/70 lg:text-right">
              Grouped by discipline rather than ranked by numbers — capabilities shown as they are
              used in practice.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, i) => {
            const Icon = icons[group.icon];
            const wide = i === 2 || i === 5;
            return (
              <Reveal
                key={group.title}
                delay={0.04 * i}
                className={wide ? "md:col-span-2 lg:col-span-1" : ""}
              >
                <motion.article
                  whileHover={reduce ? undefined : { y: -4 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="group card relative h-full overflow-hidden p-6"
                >
                  <div
                    aria-hidden
                    className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-100"
                    style={{ background: "rgba(214,180,106,.16)" }}
                  />
                  <div className="relative flex items-start justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.02] text-gold/80 transition-colors duration-500 group-hover:border-gold/35 group-hover:text-gold">
                      <Icon className="h-[18px] w-[18px]" strokeWidth={1.5} />
                    </span>
                    <span className="font-display text-[0.6rem] tracking-[0.24em] text-silver/30">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="relative mt-5 font-display text-[1.02rem] leading-snug text-paper">
                    {group.title}
                  </h3>
                  <p className="relative mt-1.5 text-[0.72rem] leading-relaxed text-silver/55">
                    {group.caption}
                  </p>

                  <div className="relative mt-5 flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="inline-flex items-center rounded-lg border border-white/[0.07] bg-white/[0.025] px-2.5 py-1.5 text-[0.72rem] text-silver transition-colors duration-300 group-hover:border-white/12 group-hover:text-paper/85"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </motion.article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
