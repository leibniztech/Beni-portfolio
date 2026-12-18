import { Footer } from "@/components/layout/Footer";
import { About } from "@/components/sections/About";
import { Blog } from "@/components/sections/Blog";
import { Certifications } from "@/components/sections/Certifications";
import { Contact } from "@/components/sections/Contact";
import { Education } from "@/components/sections/Education";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Leadership } from "@/components/sections/Leadership";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { isShown } from "@/lib/sections";

/** The single page, sections in the order set in CLAUDE.md. */
export default function Home() {
  return (
    <>
      <main id="main">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Leadership />
        <Education />
        {isShown("certifications") && <Certifications />}
        {isShown("blog") && <Blog />}
        <Contact />
      </main>
      <Footer />
    </>
  );
}
