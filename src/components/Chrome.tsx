import { AnimatePresence, motion, useMotionValue, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { useEffect, useState } from "react";
import { profile } from "../data";

/** Short luxury curtain intro — exits on a timed reveal, never blocks input afterwards. */
export function Preloader() {
  const [done, setDone] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const t = window.setTimeout(() => setDone(true), reduce ? 200 : 1250);
    return () => window.clearTimeout(t);
  }, [reduce]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-ink"
          initial={{ opacity: 1 }}
          exit={{ y: "-101%", opacity: 1 }}
          transition={{ duration: 0.95, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="flex flex-col items-center">
            <div className="relative flex h-16 w-16 items-center justify-center">
              <motion.span
                className="absolute inset-0 rounded-full border border-gold/25"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.8 }}
              />
              <motion.span
                className="absolute inset-0 rounded-full border-t border-gold"
                animate={{ rotate: 360 }}
                transition={{ duration: 1.6, repeat: Infinity, ease: "linear" }}
              />
              <span className="font-display text-lg tracking-[0.1em] gold-text">{profile.shortName}</span>
            </div>
            <motion.div
              className="mt-8 h-px w-40 overflow-hidden bg-white/10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.15 }}
            >
              <motion.div
                className="h-full w-full origin-left bg-gradient-to-r from-gold/30 via-gold to-gold/30"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: reduce ? 0.1 : 1.05, ease: "easeInOut" }}
              />
            </motion.div>
            <p className="mt-6 text-[0.62rem] uppercase tracking-[0.42em] text-silver/60">
              {profile.name}
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 26, mass: 0.3 });
  return (
    <motion.div
      aria-hidden
      className="fixed inset-x-0 top-0 z-[95] h-[2px] origin-left bg-gradient-to-r from-gold/40 via-gold to-azure/70"
      style={{ scaleX }}
    />
  );
}

export function Grain() {
  return <div aria-hidden className="grain-overlay" />;
}

/** Soft trailing ring on precise pointers only. The native cursor stays visible. */
export function CursorGlow() {
  const reduce = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 380, damping: 40, mass: 0.25 });
  const sy = useSpring(y, { stiffness: 380, damping: 40, mass: 0.25 });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (!fine || reduce) return;
    setEnabled(true);
    const onMove = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduce, x, y]);

  if (!enabled) return null;

  return (
    <>
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[80] hidden h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold/40 lg:block"
        style={{ x: sx, y: sy }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[80] hidden h-1 w-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold lg:block"
        style={{ x, y }}
      />
    </>
  );
}

/** Very light floating dust motes — CSS only, twelve nodes total. */
export function Particles({ count = 12 }: { count?: number }) {
  const motes = Array.from({ length: count }, (_, i) => ({
    left: `${(i * 37 + 9) % 96}%`,
    top: `${(i * 53 + 20) % 90}%`,
    size: 1 + ((i * 7) % 3),
    duration: 16 + ((i * 5) % 14),
    delay: (i * 1.7) % 12,
  }));

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {motes.map((m, i) => (
        <span
          key={i}
          className="drift absolute rounded-full"
          style={{
            left: m.left,
            top: m.top,
            width: m.size,
            height: m.size,
            background: i % 4 === 0 ? "#568BFF" : "#D6B46A",
            boxShadow: `0 0 8px ${i % 4 === 0 ? "#568BFF" : "#D6B46A"}`,
            animationDuration: `${m.duration}s`,
            animationDelay: `${m.delay}s`,
            opacity: 0,
          }}
        />
      ))}
    </div>
  );
}
