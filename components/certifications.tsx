"use client"

import { useEffect, useRef, useState } from "react"
import { Card } from "@/components/ui/card"
import { Award, Trophy, Users, BookOpen } from "lucide-react"

export default function Certifications() {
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

  const certifications = [
    {
      category: "QA & Testing",
      icon: Award,
      items: [
        "Intensive Bootcamp Quality Assurance Automation Katalon - Afteroffice Academy (2025)",
        "TOEFL ITP - IES FOUNDATION - 563 Score (2023)",
      ],
    },
    {
      category: "Data Science & ML",
      icon: BookOpen,
      items: [
        "Machine Learning Specialization by Andrew Ng - Coursera (2024)",
        "Deep Learning AI TensorFlow Developer - Coursera (2024)",
        "TensorFlow Data and Deployment Specialization - Coursera (2024)",
        "Mathematics for Machine Learning and Data Science - Coursera (2024)",
        "Machine Learning Path (Bangkit Program) - MBKM Dicoding (2024)",
        "Belajar Analisis Data dengan Python - Dicoding (2024)",
        "Alibaba Cloud Data Analysis - Alibaba Cloud (2024)",
      ],
    },
    {
      category: "Development & IT",
      icon: Trophy,
      items: [
        "Google IT Automation with Python - Coursera (2024)",
        "Analyze Data to Answer Questions - Coursera (2024)",
        "Share Data Through the Art of Visualization - Coursera (2024)",
        "Structuring ML Projects - Coursera (2024)",
      ],
    },
    {
      category: "Organizations & Activities",
      icon: Users,
      items: [
        "Participant of Hackathon Code for the Nation 2022",
        "ASEAN Data Science Explorers Enablement Session (2023)",
        "Secretary of BEM Department of Relations and Community Services (2022)",
        "Member of BEM Department of Relations and Community Services (2022)",
        "Teaching Assistant - Discrete Mathematics (2022)",
        "Alma Mater Love Program Committee (PCA) Evaluation Division (2021)",
        "TPL Tanoto Scholarship Student (2020-2024)",
      ],
    },
  ]

  return (
    <section id="certifications" ref={sectionRef} className="relative py-20 px-4 bg-muted/20">
      <div className="container mx-auto max-w-6xl">
        <div
          className={`transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-center">
            <span className="text-gradient">Certifications & Achievements</span>
          </h2>

          <p className="text-lg text-muted-foreground text-center max-w-3xl mx-auto mb-16">
            Continuous learning and professional development through certifications and active participation
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {certifications.map((cert, index) => (
              <Card
                key={cert.category}
                className={`glass p-6 hover:glow transition-all duration-500 group hover:scale-[1.02] hover:-translate-y-3 relative overflow-hidden ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-accent/5 to-secondary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/20 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-accent/20 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="relative group/icon">
                      <div className="absolute -inset-2 rounded-2xl bg-gradient-to-r from-primary via-accent to-secondary opacity-0 group-hover:opacity-75 blur-xl transition-all duration-700 animate-pulse" />
                      <div className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-primary/60 to-accent/40 opacity-0 group-hover:opacity-100 blur-md transition-all duration-500" />
                      <div className="relative p-4 rounded-2xl bg-primary/20 group-hover:bg-primary/30 transition-all duration-700 group-hover:scale-125 group-hover:rotate-[360deg] shadow-lg group-hover:shadow-2xl group-hover:shadow-primary/50 transform-gpu">
                        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/40 via-accent/30 to-secondary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        <div className="absolute inset-0 rounded-2xl border-2 border-primary/0 group-hover:border-primary/60 transition-all duration-500" />
                        <cert.icon className="h-7 w-7 text-primary relative z-10 group-hover:scale-125 transition-all duration-700 drop-shadow-[0_0_8px_rgba(59,130,246,0.5)] group-hover:drop-shadow-[0_0_20px_rgba(59,130,246,1)]" />
                      </div>
                    </div>
                    {/* </CHANGE> */}
                    <h3 className="text-2xl font-semibold group-hover:text-primary transition-colors duration-300">
                      {cert.category}
                    </h3>
                  </div>

                  <ul className="space-y-3">
                    {cert.items.map((item, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 text-sm text-muted-foreground group/item hover:text-foreground transition-all duration-300 hover:translate-x-2"
                        style={{
                          transitionDelay: `${i * 30}ms`,
                          opacity: isVisible ? 1 : 0,
                          transform: isVisible ? "translateX(0)" : "translateX(-10px)",
                        }}
                      >
                        <span className="text-primary mt-1 group-hover/item:scale-150 group-hover/item:rotate-180 transition-all duration-300 inline-block">
                          •
                        </span>
                        <span className="leading-relaxed">{item}</span>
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
