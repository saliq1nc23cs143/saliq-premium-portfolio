import { Reveal, SectionHead, Counter } from "./ui";
import { about, stats } from "../data";
import { MapPin, GraduationCap, Building2, CalendarClock, Gauge } from "lucide-react";

const cardIcons = [MapPin, GraduationCap, Building2, CalendarClock, Gauge];

export default function About() {
  return (
    <section id="about" className="relative scroll-mt-24 py-24 sm:py-28 lg:py-36">
      <div className="shell">
        <SectionHead
          index="01"
          label="About"
          title={
            <>
              Beyond the <span className="serif text-gold-soft">Code</span>
            </>
          }
        />

        <div className="mt-14 grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div>
            {about.paragraphs.map((p, i) => (
              <Reveal key={i} delay={0.05 * i}>
                <p
                  className={
                    i === 0
                      ? "text-[1.02rem] leading-[1.85] text-paper/90"
                      : "mt-5 text-[0.95rem] leading-[1.85] text-silver"
                  }
                >
                  {p}
                </p>
              </Reveal>
            ))}

            <Reveal delay={0.2}>
              <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-white/[0.07] pt-6">
                <span className="text-[0.62rem] uppercase tracking-[0.28em] text-silver/50">
                  Focus
                </span>
                {["Software Engineering", "Data Analytics", "Applied AI"].map((t) => (
                  <span key={t} className="text-[0.8rem] text-paper/80">
                    {t}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {about.cards.map((card, i) => {
              const Icon = cardIcons[i] ?? MapPin;
              return (
                <Reveal key={card.label} delay={0.05 * i} className="h-full">
                  <div className="card card-hover group h-full p-5">
                    <div className="flex items-center gap-2.5">
                      <Icon
                        className="h-3.5 w-3.5 text-gold/70 transition-colors group-hover:text-gold"
                        strokeWidth={1.6}
                      />
                      <span className="text-[0.58rem] uppercase tracking-[0.24em] text-silver/60">
                        {card.label}
                      </span>
                    </div>
                    <p className="mt-3 font-display text-[0.95rem] leading-snug text-paper">
                      {card.value}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

        <Reveal delay={0.1}>
          <div className="mt-16 grid grid-cols-2 gap-y-10 border-y border-white/[0.07] py-10 lg:grid-cols-4 lg:gap-y-0">
            {stats.map((s, i) => (
              <div
                key={s.label}
                className={`px-1 lg:px-8 ${i > 0 ? "lg:border-l lg:border-white/[0.07]" : ""}`}
              >
                <p className="font-display text-[clamp(2rem,3.4vw,2.9rem)] leading-none tracking-[-0.04em]">
                  <span className="gold-text">
                    <Counter value={s.value} />
                    {s.suffix}
                  </span>
                </p>
                <p className="mt-3 text-[0.7rem] uppercase leading-relaxed tracking-[0.16em] text-silver/70">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
