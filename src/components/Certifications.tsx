import { BadgeCheck } from "lucide-react";
import { Reveal, SectionHead } from "./ui";
import { certifications } from "../data";

export default function Certifications() {
  return (
    <section id="certifications" className="relative scroll-mt-24 overflow-hidden py-24 sm:py-28 lg:py-36">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background: "radial-gradient(55% 50% at 50% 0%, rgba(214,180,106,.09), transparent 65%)",
        }}
      />
      <div className="shell relative">
        <SectionHead
          index="06"
          label="Certifications"
          title={
            <>
              Continuous Learning.{" "}
              <span className="serif text-gold-soft">Practical Growth.</span>
            </>
          }
          description={certifications.note}
        />

        <div className="mt-14 grid gap-4 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal>
            <div className="card relative flex h-full flex-col justify-between overflow-hidden p-8">
              <div
                aria-hidden
                className="absolute -right-10 -top-10 h-40 w-40 rounded-full border border-gold/10"
              />
              <div>
                <p className="font-display text-[clamp(3.4rem,7vw,5rem)] leading-none tracking-[-0.05em] gold-text">
                  {certifications.count}
                </p>
                <p className="mt-3 text-[0.72rem] uppercase tracking-[0.24em] text-silver/70">
                  Technical Certifications
                </p>
              </div>

              <div className="mt-8">
                <p className="text-[0.72rem] uppercase tracking-[0.2em] text-silver/45">Topics</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {certifications.topics.map((t) => (
                    <span
                      key={t}
                      className="rounded-lg border border-gold/15 bg-gold/[0.04] px-2.5 py-1.5 text-[0.72rem] text-gold/85"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          <div className="grid gap-3 sm:grid-cols-2">
            {certifications.organisations.map((org, i) => (
              <Reveal key={org.name} delay={0.05 * i} className="h-full">
                <div className="group card card-hover flex h-full flex-col p-5">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-[1.02rem] tracking-[-0.01em] text-paper">
                      {org.name}
                    </span>
                    <BadgeCheck
                      className="h-4 w-4 text-gold/45 transition-colors group-hover:text-gold"
                      strokeWidth={1.6}
                    />
                  </div>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {org.topics.map((t) => (
                      <span key={t} className="text-[0.7rem] text-silver/60">
                        {t}
                        <span aria-hidden className="ml-1.5 text-white/15">
                          /
                        </span>
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
            <Reveal delay={0.28} className="sm:col-span-2">
              <p className="rounded-xl border border-dashed border-white/10 px-4 py-3 text-[0.72rem] leading-relaxed text-silver/45">
                Certificate names, dates and credential IDs are intentionally omitted until verified
                details are added — this section can hold them individually later.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
