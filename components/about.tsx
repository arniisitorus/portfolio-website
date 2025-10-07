"use client"

import { useEffect, useRef, useState } from "react"
import { Card } from "@/components/ui/card"
import { Code, Database, TestTube, Zap } from "lucide-react"

export default function About() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const skills = [
    {
      icon: TestTube,
      title: "Testing & QA",
      items: ["Katalon Studio", "Selenium (Basic)", "Postman", "Jira", "Qase.io"],
    },
    {
      icon: Code,
      title: "Development",
      items: ["PHP (Laravel)", "Python", "JavaScript (Basic)", "Git"],
    },
    {
      icon: Database,
      title: "Database",
      items: ["SQL", "API Testing", "Data Analysis"],
    },
    {
      icon: Zap,
      title: "Soft Skills",
      items: ["Critical Thinking", "Communication", "Time Management", "Detail Oriented"],
    },
  ]

  return (
    <section id="about" ref={sectionRef} className="relative py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div
          className={`transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-center">
            <span className="text-gradient">About Me</span>
          </h2>

          <p className="text-lg text-muted-foreground text-center max-w-3xl mx-auto mb-16 leading-relaxed">
            I have about 2 years of experience in software development, with the past year focused on my role as a Quality Assurance Engineer at PT Lima Ventura (perqara.com),
            skilled in manual and automation testing. With a solid foundation in application development and strong attention to
            detail, I am eager to contribute to delivering high-quality and impactful digital solutions.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skills.map((skill, index) => (
              <Card
                key={skill.title}
                className={`glass p-6 hover:glow transition-all duration-500 group hover:scale-[1.05] hover:-translate-y-4 relative overflow-hidden ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-all duration-500 group-hover:scale-150" />

                <div className="relative z-10 flex flex-col items-center text-center">
                  <div className="mb-4 relative group/icon">
                    <div className="absolute -inset-2 rounded-2xl bg-gradient-to-r from-primary via-accent to-secondary opacity-0 group-hover:opacity-75 blur-xl transition-all duration-700 group-hover:animate-pulse" />
                    <div className="relative p-4 rounded-2xl bg-primary/20 group-hover:bg-primary/30 transition-all duration-700 group-hover:scale-150 group-hover:rotate-[360deg] shadow-lg group-hover:shadow-2xl group-hover:shadow-primary/50 transform-gpu">
                      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/60 via-accent/40 to-secondary/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      <div className="absolute inset-0 rounded-2xl border-2 border-primary/0 group-hover:border-primary/50 transition-all duration-500" />
                      <skill.icon className="h-8 w-8 text-primary relative z-10 group-hover:rotate-[360deg] group-hover:scale-125 transition-all duration-700 drop-shadow-[0_0_8px_rgba(59,130,246,0.5)] group-hover:drop-shadow-[0_0_16px_rgba(59,130,246,1)]" />
                    </div>
                  </div>
                  {/* </CHANGE> */}

                  <h3 className="text-xl font-semibold mb-4 group-hover:text-primary transition-colors duration-300">
                    {skill.title}
                  </h3>

                  <ul className="space-y-2">
                    {skill.items.map((item, i) => (
                      <li
                        key={item}
                        className="text-sm text-muted-foreground group-hover:text-foreground transition-all duration-300 hover:scale-110 hover:text-primary cursor-default"
                        style={{ transitionDelay: `${i * 50}ms` }}
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
