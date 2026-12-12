import { MotionConfig } from "motion/react"
import { ContactMe } from "./components/ContactMe"
import Experience from "./components/Experience"
import HeroSection from "./components/HeroSection"
import Navbar from "./components/Navbar"
import ProjectSection from "./components/ProjectSection"
import Skills from "./components/Skills"

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="flex flex-col p-2 md:p-6 bg-stone-950 overflow-x-hidden min-h-screen">
        <Navbar />

        <div id="About" className="w-full">
          <HeroSection />
        </div>

        <div id="Experience">
          <Experience />
        </div>

        <div id="Skills">
          <Skills />
        </div>

        <div id="Projects">
          <ProjectSection />
        </div>

        <div id="Contact">
          <ContactMe />
        </div>
      </div>
    </MotionConfig>
  )
}

export default App
