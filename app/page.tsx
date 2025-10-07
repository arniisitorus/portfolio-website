import Hero from "@/components/hero"
import About from "@/components/about"
import Experience from "@/components/experience"
import Projects from "@/components/projects"
import Certifications from "@/components/certifications"
import Contact from "@/components/contact"
import Navigation from "@/components/navigation"
import AnimatedBackground from "@/components/animated-background"
import CustomCursor from "@/components/custom-cursor"

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <CustomCursor />
      <AnimatedBackground />
      <Navigation />
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Certifications />
      <Contact />
    </main>
  )
}
