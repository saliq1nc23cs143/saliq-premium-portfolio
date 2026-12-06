import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { ArrowDown, ArrowRight, Download, Mail } from "lucide-react";
import { useEffect } from "react";
import { contact, profile } from "../data";
import { Particles } from "./Chrome";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.35 } },
};
const item = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
};

const nameWords = profile.name.split(" ");

function Portrait() {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 90, damping: 22, mass: 0.6 });
  const sy = useSpring(my, { stiffness: 90, damping: 22, mass: 0.6 });
  const rotateY = useTransform(sx, [-0.5, 0.5], [5, -5]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [-5, 5]);
  const shiftX = useTransform(sx, [-0.5, 0.5], [-12, 12]);
  const shiftY = useTransform(sy, [-0.5, 0.5], [-10, 10]);

  useEffect(() => {
    if (reduce) return;
    const onMove = (e: PointerEvent) => {
      mx.set(e.clientX / window.innerWidth - 0.5);
      my.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [mx, my, reduce]);

  return (
    <div className="relative mx-auto w-full max-w-[24rem] sm:max-w-[26rem] lg:max-w-[27rem]">
      {/* soft animated aura */}
      <div
        aria-hidden
        className="absolute -inset-10 rounded-[3rem] opacity-70 blur-3xl"
        style={{
          background:
            "radial-gradient(50% 50% at 30% 25%, rgba(214,180,106,.22), transparent 70%), radial-gradient(50% 50% at 75% 75%, rgba(86,139,255,.20), transparent 70%)",
        }}
      />
      <div
        aria-hidden
        className="spin-slow absolute -inset-[3px] rounded-[2.15rem]"
        style={{
          background:
            "conic-gradient(from 0deg, transparent 0deg, rgba(214,180,106,.55) 60deg, transparent 130deg, transparent 220deg, rgba(86,139,255,.35) 290deg, transparent 340deg)",
          mask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
          maskComposite: "exclude",
          WebkitMask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
          WebkitMaskComposite: "xor",
          padding: "1.5px",
        }}
      />

      <motion.div
        style={reduce ? undefined : { rotateX, rotateY, x: shiftX, y: shiftY, transformPerspective: 1100 }}
        className="relative"
      >
        <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-ink-soft">
          <img
            src={profile.photo}
            alt={`Portrait of ${profile.name}`}
            width={900}
            height={1000}
            fetchPriority="high"
            decoding="async"
            className="aspect-[4/5] w-full object-cover object-top"
            style={{ filter: "grayscale(0.06) contrast(1.03) saturate(1.02)" }}
          />
          {/* warm studio light + bottom scrim to seat the photo on the dark page */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(to top, #080B12 2%, rgba(8,11,18,.55) 22%, rgba(8,11,18,0) 52%), radial-gradient(70% 60% at 80% 10%, rgba(214,180,106,.16), transparent 65%)",
            }}
          />
          <div aria-hidden className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10" />
        </div>

        {/* caption plate */}
        <div className="absolute inset-x-4 bottom-4 flex items-center justify-between rounded-2xl border border-white/10 px-4 py-3 backdrop-blur-md"
          style={{ background: "linear-gradient(120deg, rgba(16,22,33,.82), rgba(16,22,33,.55))" }}
        >
          <div>
            <p className="font-display text-[0.68rem] tracking-[0.2em] text-paper">BENGALURU, IN</p>
            <p className="mt-1 text-[0.62rem] tracking-[0.14em] text-silver/70">B.TECH · CSE · 2027</p>
          </div>
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-gold/30 text-gold">
            <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </motion.div>

      {/* floating tech chips */}
      <motion.div
        aria-hidden
        className="float-slow absolute -left-4 top-[18%] hidden sm:block"
        style={{ animationDelay: "0.4s" }}
      >
        <div className="glass rounded-xl px-3 py-2 text-[0.62rem] tracking-[0.16em] text-silver">
          <span className="text-gold">01</span> · PYTHON
        </div>
      </motion.div>
      <div aria-hidden className="float-slow absolute -right-3 top-[38%] hidden sm:block" style={{ animationDelay: "1.4s" }}>
        <div className="glass rounded-xl px-3 py-2 text-[0.62rem] tracking-[0.16em] text-silver">
          <span className="text-azure">02</span> · POWER BI
        </div>
      </div>
      <div aria-hidden className="float-slow absolute -right-6 bottom-[26%] hidden md:block" style={{ animationDelay: "2.2s" }}>
        <div className="glass rounded-xl px-3 py-2 text-[0.62rem] tracking-[0.16em] text-silver">
          <span className="text-gold">03</span> · LLMs
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  const reduce = useReducedMotion();

  return (
    <section id="home" className="relative overflow-hidden pt-[104px] pb-16 lg:min-h-screen lg:pt-[120px]">
      {/* atmosphere */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 55% at 78% 22%, rgba(86,139,255,.13), transparent 65%), radial-gradient(55% 50% at 15% 12%, rgba(214,180,106,.10), transparent 62%), radial-gradient(80% 60% at 50% 110%, rgba(16,22,33,.9), transparent)",
        }}
      />
      <div aria-hidden className="grid-veil pointer-events-none absolute inset-0 opacity-60" />
      <Particles count={10} />

      <div className="shell relative grid items-center gap-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
        <motion.div variants={container} initial="hidden" animate="show" className="relative z-10">
          {profile.availability && (
            <motion.div variants={item} className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold/70" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-gold" />
              </span>
              <span className="text-[0.62rem] uppercase tracking-[0.26em] text-silver">
                {profile.availability}
              </span>
            </motion.div>
          )}

          <h1
            aria-label={profile.name}
            className="mt-7 font-display text-[clamp(2.15rem,5.4vw,3.75rem)] font-medium uppercase leading-[0.98] tracking-[-0.035em] text-paper"
          >
            {nameWords.map((word, i) => (
              <span
                key={word}
                aria-hidden
                className="mr-[0.24em] inline-block overflow-hidden pb-[0.08em] align-bottom"
              >
                <motion.span
                  className="inline-block"
                  initial={reduce ? { y: 0 } : { y: "108%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1.05, delay: 0.35 + i * 0.11, ease: EASE }}
                >
                  <span className={i === nameWords.length - 1 ? "gold-text" : undefined}>{word}</span>
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.div variants={item} className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2">
            {profile.roleParts.map((part, i) => (
              <span key={part} className="flex items-center gap-3">
                {i > 0 && <span aria-hidden className="h-3 w-px bg-white/20" />}
                <span className="text-[0.72rem] uppercase tracking-[0.22em] text-silver">{part}</span>
              </span>
            ))}
          </motion.div>

          <motion.h2
            variants={item}
            className="mt-8 max-w-xl text-[clamp(1.5rem,2.7vw,2.1rem)] font-normal leading-[1.18] tracking-[-0.025em] text-paper"
          >
            {profile.headlineLines[0]}{" "}
            <span className="serif text-gold-soft">{profile.headlineLines[1]}</span>
          </motion.h2>

          <motion.p variants={item} className="mt-6 max-w-xl text-[0.95rem] leading-[1.75] text-silver">
            {profile.intro}
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#projects" className="btn btn-gold group">
              Explore My Work
              <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
            </a>
            <a href="#contact" className="btn btn-ghost">
              Let&apos;s Connect
              <Mail className="h-4 w-4" strokeWidth={1.7} />
            </a>
            <a
              href={profile.resume}
              download
              className="btn btn-quiet group text-[0.8rem]"
            >
              <Download className="h-4 w-4 transition-transform duration-500 group-hover:translate-y-0.5" strokeWidth={1.7} />
              Download Resume
            </a>
          </motion.div>

          <motion.div variants={item} className="mt-10 flex items-center gap-5">
            <a
              href={contact.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="LinkedIn profile"
              className="text-silver transition-colors hover:text-gold"
            >
              <LinkedinIcon className="h-[18px] w-[18px]" />
            </a>
            <a
              href={contact.github}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="GitHub profile"
              className="text-silver transition-colors hover:text-gold"
            >
              <GithubIcon className="h-[18px] w-[18px]" />
            </a>
            <a
              href={`mailto:${contact.email}`}
              aria-label="Send an email"
              className="text-silver transition-colors hover:text-gold"
            >
              <Mail className="h-[18px] w-[18px]" strokeWidth={1.6} />
            </a>
            <span aria-hidden className="h-px w-12 bg-white/15" />
            <span className="text-[0.66rem] uppercase tracking-[0.2em] text-silver/60">
              {contact.location}
            </span>
          </motion.div>
        </motion.div>

        <motion.div
          initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.45, ease: EASE }}
          className="relative z-10"
        >
          <Portrait />
        </motion.div>
      </div>

      <div className="shell relative mt-16 hidden items-center justify-between lg:flex">
        <a
          href="#about"
          className="group flex items-center gap-3 text-[0.62rem] uppercase tracking-[0.3em] text-silver/60 transition-colors hover:text-paper"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 transition-colors group-hover:border-gold/40">
            <ArrowDown className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-y-0.5" />
          </span>
          Scroll to explore
        </a>
        <p className="text-[0.62rem] uppercase tracking-[0.3em] text-silver/40">
          Portfolio — 2026
        </p>
      </div>
    </section>
  );
}
