import { Award, Medal, Sparkles, Trophy } from "lucide-react";
import { Reveal, SectionHead } from "./ui";
import { achievements } from "../data";

const iconMap = { trophy: Trophy, medal: Medal };

export default function Achievements() {
  return (
    <section id="achievements" className="relative scroll-mt-24 py-24 sm:py-28 lg:py-36">
      <div className="shell">
        <SectionHead
          index="05"
          label="Achievements"
          title={
            <>
              Recognition, earned <span className="serif text-gold-soft">on the field</span>
            </>
          }
          description="Competitive building and competitive sport — both taught the same lesson about preparation, teamwork and performing under pressure."
        />

        <div className="mt-14 grid gap-4 md:grid-cols-2">
          {achievements.map((item, i) => {
            const Icon = iconMap[item.icon];
            return (
              <Reveal key={item.title} delay={0.08 * i} className="h-full">
                <article className="group card relative h-full overflow-hidden p-7 sm:p-9">
                  <div
                    aria-hidden
                    className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full opacity-60 blur-3xl transition-opacity duration-700 group-hover:opacity-100"
                    style={{
                      background:
                        i === 0
                          ? "radial-gradient(circle, rgba(214,180,106,.20), transparent 70%)"
                          : "radial-gradient(circle, rgba(86,139,255,.18), transparent 70%)",
                    }}
                  />

                  <div className="relative flex items-start justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-gold/25 bg-gold/[0.06] text-gold transition-transform duration-500 group-hover:-translate-y-0.5">
                      <Icon className="h-5 w-5" strokeWidth={1.5} />
                    </span>
                    <Sparkles className="h-3.5 w-3.5 text-gold/30" />
                  </div>

                  <h3 className="relative mt-6 font-display text-[1.3rem] leading-tight text-paper">
                    {item.title}
                  </h3>
                  <p className="relative mt-3 font-display text-[1.65rem] leading-none tracking-[-0.03em] gold-text">
                    {item.award}
                  </p>
                  <p className="relative mt-2 text-[0.75rem] uppercase tracking-[0.16em] text-silver/60">
                    {item.context}
                  </p>

                  <p className="relative mt-5 text-[0.86rem] leading-relaxed text-silver">
                    {item.detail}
                  </p>

                  <ul className="relative mt-5 flex flex-wrap gap-1.5">
                    {item.points.map((p) => (
                      <li
                        key={p}
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.025] px-2.5 py-1 text-[0.68rem] text-silver/80"
                      >
                        <Award className="h-3 w-3 text-gold/60" strokeWidth={1.6} />
                        {p}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
