import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Services } from "@/components/services";
import { ExperienceTimeline } from "@/components/experience";
import { Projects } from "@/components/projects";
import { Skills } from "@/components/skills";
import { Faq } from "@/components/faq";
import { Contact } from "@/components/contact";
import { ScrollProgress } from "@/components/ui/scroll-progress";
import { TubesCursor } from "@/components/ui/tubes-cursor";

export default function HomePage() {
  return (
    <>
      {/*
        One canvas behind the entire page. Sections and cards are translucent,
        so the tube trail follows the pointer through every section rather than
        being confined to the hero.
      */}
      <TubesCursor
        colors={["#5aa9ff", "#8965e0", "#f5365c"]}
        lightColors={["#21d4fd", "#b721ff", "#f4d03f", "#11cdef"]}
        className="pointer-events-none fixed inset-0 -z-10"
        randomizeOnClick
      />
      {/* Tames the glow behind body copy without hiding it. Painted after the
          canvas at the same stacking level, so it sits between it and content. */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 bg-[#08080a]/45"
      />
      <ScrollProgress />
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Services />
        <ExperienceTimeline />
        <Projects />
        <Skills />
        <Faq />
      </main>
      <Contact />
    </>
  );
}
