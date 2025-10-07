"use client"

import { useEffect, useRef, useState } from "react"
import { Card } from "@/components/ui/card"
import { Briefcase, GraduationCap } from "lucide-react"

export default function Experience() {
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

  const experiences = [
    {
      type: "work",
      title: "Quality Assurance Engineer",
      company: "PT Lima Ventura Indonesia (perqara.com)",
      location: "Jakarta",
      period: "2024 - 2025",
      description: [
        "Performed manual testing for web and mobile applications in dev, staging, and production environments",
        "Managed test cases and reports using Qase.io with structured documentation",
        "Tracked bugs and managed tasks using Jira, collaborating with developers",
        "Conducted API testing with Postman for endpoint validation",
        "Developed regression test automation scripts using Katalon Studio (Groovy/Java)",
      ],
    },
    {
      type: "work",
      title: "Intern - IT Developer",
      company: "Yayasan Satriabudi Dharma Setia (YSDS)",
      location: "Tangerang",
      period: "2024",
      description: [
        "Developed clinic system features using PHP (Laravel) integrated with Satusehat",
        "Managed APIs and databases using SQL to support application functionality",
        "Used Gitbash for version control to maintain code consistency",
      ],
    },
    {
      type: "education",
      title: "Information System",
      company: "Del Institute of Technology",
      location: "Faculty of Informatics and Electrical Engineering",
      period: "2020 - 2024",
      description: ["GPA: 3.59"],
    },
  ]

  return (
    <section id="experience" ref={sectionRef} className="relative py-20 px-4 bg-muted/20">
      <div className="container mx-auto max-w-6xl">
        <div
          className={`transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center">
            <span className="text-gradient">Experience & Education</span>
          </h2>

          <div className="relative">
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-primary via-accent to-secondary opacity-50" />
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-primary via-accent to-secondary animate-pulse" />

            <div className="space-y-12">
              {experiences.map((exp, index) => (
                <div
                  key={index}
                  className={`relative flex flex-col md:flex-row gap-8 ${
                    index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  } transition-all duration-700 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"}`}
                  style={{ transitionDelay: `${index * 200}ms` }}
                >
                  <div className="absolute left-8 md:left-1/2 -ml-4 w-8 h-8 rounded-full bg-primary border-4 border-background animate-pulse shadow-lg shadow-primary/50">
                    <div className="absolute inset-0 rounded-full bg-primary animate-ping opacity-75" />
                  </div>

                  <div className={`flex-1 ${index % 2 === 0 ? "md:text-right md:pr-12" : "md:pl-12"}`}>
                    <Card className="glass p-6 hover:glow transition-all duration-500 ml-16 md:ml-0 group hover:scale-[1.02] hover:-translate-y-3 relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-accent/10 to-secondary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                      <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-2xl" />
                      <div className="absolute bottom-0 left-0 w-20 h-20 bg-gradient-to-tr from-accent/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-2xl" />

                      <div className="relative z-10">
                        <div className="flex items-start gap-3 mb-4">
                          <div className="relative p-3 rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-all duration-500 group-hover:scale-125 group-hover:rotate-[360deg] shadow-lg group-hover:shadow-2xl group-hover:shadow-primary/50">
                            <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-primary/40 via-accent/30 to-secondary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-pulse" />
                            <div className="absolute -inset-1 rounded-xl bg-gradient-to-r from-primary to-accent opacity-0 group-hover:opacity-75 blur-md transition-all duration-500" />
                            {exp.type === "work" ? (
                              <Briefcase className="h-6 w-6 text-primary relative z-10 group-hover:scale-110 transition-transform duration-500" />
                            ) : (
                              <GraduationCap className="h-6 w-6 text-primary relative z-10 group-hover:scale-110 transition-transform duration-500" />
                            )}
                          </div>
                          {/* </CHANGE> */}
                          <div className="flex-1">
                            <h3 className="text-xl font-semibold mb-1 group-hover:text-primary transition-colors">
                              {exp.title}
                            </h3>
                            <p className="text-primary font-medium mb-1">{exp.company}</p>
                            <p className="text-sm text-muted-foreground mb-2">
                              {exp.location} • {exp.period}
                            </p>
                          </div>
                        </div>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                          {exp.description.map((item, i) => (
                            <li key={i} className="flex items-start gap-2 group/item">
                              <span className="text-primary mt-1 group-hover:scale-150 group-hover/item:rotate-90 transition-all duration-300 inline-block">
                                •
                              </span>
                              <span className="group-hover/item:text-foreground transition-colors">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </Card>
                  </div>

                  <div className="flex-1 hidden md:block" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
