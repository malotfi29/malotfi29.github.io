import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import FadeIn from "@/components/FadeIn";

export default function Home() {
  return (
    <main>
    <Hero />
    <FadeIn>
      <About />
    </FadeIn>
    <FadeIn>
      <Skills />
    </FadeIn>
    <FadeIn>
      <Projects />
    </FadeIn>
    <FadeIn>
      <Contact />
    </FadeIn>
  </main>
  );
}