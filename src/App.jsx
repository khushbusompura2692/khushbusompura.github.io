import { AIEngineering } from "./components/AIEngineering"
import { Contact } from "./components/Contact"
import { Experience } from "./components/Experience"
import { Expertise } from "./components/Expertise"
import { Footer } from "./components/layout/Footer"
import { Navbar } from "./components/layout/Navbar"
import { Hero, HeroRule } from "./components/Hero"
import { Leadership } from "./components/Leadership"
import { Projects } from "./components/Projects"
import { Summary } from "./components/Summary"

export default function App() {
  return (
    <div className="min-h-svh bg-[#f4f0ea] text-[#4a453f]">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[60] focus:bg-[#6b5478] focus:px-4 focus:py-2 focus:text-[#faf7f2]"
      >
        Skip to main content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <HeroRule />
        <Summary />
        <Expertise />
        <Experience />
        <Projects />
        <Leadership />
        <AIEngineering />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
