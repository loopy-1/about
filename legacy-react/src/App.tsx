import { Hero } from "./sections/Hero"
import { About } from "./sections/About"
import { TechnicalSide } from "./sections/TechnicalSide"
import { OpenCodeSection } from "./sections/OpenCodeSection"
import { Projects } from "./sections/Projects"
import { TheLoop } from "./sections/TheLoop"
import { Contact } from "./sections/Contact"

export const App = () => {
  return (
    <div>
      <Hero />
      <About />
      <TechnicalSide />
      <OpenCodeSection />
      <Projects />
      <TheLoop />
      <Contact />
    </div>
  )
}