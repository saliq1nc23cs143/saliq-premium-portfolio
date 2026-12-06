import Nav from "./components/Nav";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Achievements from "./components/Achievements";
import Certifications from "./components/Certifications";
import Education from "./components/Education";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { CursorGlow, Grain, Preloader, ScrollProgress } from "./components/Chrome";

const marqueeItems = [
  "Python",
  "Java",
  "SQL",
  "React.js",
  "Node.js",
  "Power BI",
  "NumPy",
  "Pandas",
  "Docker",
  "OpenCV",
  "MySQL",
  "MongoDB",
  "Git",
  "Scikit-learn",
  "pytest",
  "REST APIs",
];

function Marquee() {
  const row = [...marqueeItems, ...marqueeItems];
  return (
    <div
      aria-hidden
      className="relative overflow-hidden border-y border-white/[0.06] bg-white/[0.012] py-5"
      style={{
        maskImage: "linear-gradient(to right, transparent, #000 12%, #000 88%, transparent)",
        WebkitMaskImage: "linear-gradient(to right, transparent, #000 12%, #000 88%, transparent)",
      }}
    >
      <div className="marquee-track flex w-max items-center gap-10">
        {row.map((item, i) => (
          <span key={`${item}-${i}`} className="flex items-center gap-10">
            <span className="font-display text-[0.7rem] uppercase tracking-[0.24em] text-silver/45">
              {item}
            </span>
            <span className="h-1 w-1 rotate-45 bg-gold/40" />
          </span>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <>
      <Preloader />
      <ScrollProgress />
      <Grain />
      <CursorGlow />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:rounded-full focus:bg-gold focus:px-4 focus:py-2 focus:text-ink"
      >
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <Marquee />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Achievements />
        <Certifications />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
