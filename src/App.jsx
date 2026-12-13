import { About } from "./components/About"
import { AIEngineering } from "./components/AIEngineering"
import { Contact } from "./components/Contact"
import { Experience } from "./components/Experience"
import { Footer } from "./components/layout/Footer"
import { Navbar } from "./components/layout/Navbar"
import { Hero } from "./components/Hero"
import { Projects } from "./components/Projects"
import { Skills } from "./components/Skills"
import { TechMarquee } from "./components/TechMarquee"

export default function App() {
  return (
    <div className="min-h-svh bg-[#07070d] text-slate-300">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-black"
      >
        Skip to main content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <TechMarquee />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <AIEngineering />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
