import { GraduationCap, Languages as LanguagesIcon, MapPin } from "lucide-react";
import { Reveal, SectionHead } from "./ui";
import { education, languages } from "../data";

export default function Education() {
  return (
    <section id="education" className="relative scroll-mt-24 py-24 sm:py-28 lg:py-36">
      <div className="shell">
        <SectionHead
          index="07"
          label="Education & Languages"
          title={
            <>
              Foundations, <span className="serif text-gold-soft">formally built</span>
            </>
          }
        />

        <div className="mt-14 grid gap-4 lg:grid-cols-[1.4fr_0.6fr]">
          <div className="relative pl-8 sm:pl-10">
            <div aria-hidden className="absolute left-[7px] top-3 bottom-3 w-px bg-white/[0.08] sm:left-[11px]" />
            {education.map((item) => (
              <Reveal key={item.institution}>
                <div className="relative">
                  <span aria-hidden className="absolute -left-8 top-8 flex h-4 w-4 items-center justify-center sm:-left-10">
                    <span className="absolute h-4 w-4 rounded-full bg-gold/12" />
                    <span className="h-[7px] w-[7px] rounded-full bg-gold shadow-[0_0_14px_rgba(214,180,106,.8)]" />
                  </span>

                  <article className="card card-hover p-7 sm:p-9">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div className="flex items-start gap-4">
                        <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-gold/25 bg-gold/[0.05] text-gold">
                          <GraduationCap className="h-5 w-5" strokeWidth={1.5} />
                        </span>
                        <div>
                          <h3 className="font-display text-[1.15rem] leading-snug text-paper sm:text-[1.3rem]">
                            {item.institution}
                          </h3>
                          <p className="mt-1.5 text-[0.85rem] text-silver">{item.degree}</p>
                        </div>
                      </div>
                      <span className="rounded-full border border-white/10 bg-white/[0.02] px-3.5 py-1.5 text-[0.65rem] tracking-wide text-silver">
                        {item.period}
                      </span>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
                      <span className="inline-flex items-center gap-1.5 text-[0.75rem] text-silver/70">
                        <MapPin className="h-3.5 w-3.5 text-gold/50" strokeWidth={1.6} />
                        {item.location}
                      </span>
                      {item.metrics.map((m) => (
                        <span
                          key={m}
                          className="rounded-full border border-white/[0.08] bg-white/[0.025] px-3 py-1 text-[0.72rem] text-paper/80"
                        >
                          {m}
                        </span>
                      ))}
                    </div>
                  </article>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.12}>
            <div className="card flex h-full flex-col p-6">
              <div className="flex items-center gap-2.5">
                <LanguagesIcon className="h-4 w-4 text-gold/70" strokeWidth={1.6} />
                <span className="text-[0.58rem] uppercase tracking-[0.26em] text-silver/55">
                  Languages
                </span>
              </div>
              <ul className="mt-5 space-y-2.5">
                {languages.map((lang, i) => (
                  <li
                    key={lang}
                    className="group flex items-center justify-between rounded-xl border border-white/[0.07] bg-white/[0.02] px-4 py-3 transition-colors duration-300 hover:border-gold/30"
                  >
                    <span className="text-[0.9rem] text-paper/90">{lang}</span>
                    <span className="font-display text-[0.6rem] tracking-[0.2em] text-silver/30">
                      0{i + 1}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-auto pt-5 text-[0.68rem] leading-relaxed text-silver/40">
                Proficiency levels are intentionally not listed.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
