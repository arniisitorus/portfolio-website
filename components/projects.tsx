"use client"

import { useEffect, useRef, useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github } from "lucide-react"

export default function Projects() {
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

  const projects = [
    {
      title: "Automated Testing Suite",
      description: "Comprehensive regression test automation using Katalon Studio for web and mobile applications",
      tags: ["Katalon Studio", "Groovy", "Automation", "QA"],
      image: "/automation-testing-dashboard-with-test-results.jpg",
      demoUrl: "https://demo-automation-testing.vercel.app",
      githubUrl: "https://github.com/yourusername/automation-testing",
    },
    {
      title: "Clinic Management System",
      description: "Full-stack clinic system integrated with Satusehat API for healthcare management",
      tags: ["Laravel", "PHP", "SQL", "API Integration"],
      image: "/healthcare-management-system.png",
      demoUrl: "https://demo-clinic-system.vercel.app",
      githubUrl: "https://github.com/yourusername/clinic-management",
    },
    {
      title: "API Testing Framework",
      description: "Postman collection for comprehensive API testing and validation",
      tags: ["Postman", "API Testing", "REST", "Documentation"],
      image: "/api-testing-interface-with-endpoints.jpg",
      demoUrl: "https://demo-api-testing.vercel.app",
      githubUrl: "https://github.com/yourusername/api-testing",
    },
    {
      title: "Data Analysis Dashboard",
      description: "Python-based data analysis and visualization for quality metrics",
      tags: ["Python", "Data Analysis", "Visualization", "Machine Learning"],
      image: "/data-analysis-dashboard.png",
      demoUrl: "https://demo-data-analysis.vercel.app",
      githubUrl: "https://github.com/yourusername/data-analysis",
    },
  ]

  return (
    <section id="projects" ref={sectionRef} className="relative py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div
          className={`transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-center">
            <span className="text-gradient">Featured Projects</span>
          </h2>

          <p className="text-lg text-foreground/80 text-center max-w-3xl mx-auto mb-16 font-medium">
            A showcase of my work in quality assurance, automation testing, and software development
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <Card
                key={project.title}
                className={`glass-strong overflow-hidden group hover:glow transition-all duration-500 hover:scale-[1.03] hover:-translate-y-3 relative border-2 border-primary/20 hover:border-primary/50 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <div className="relative overflow-hidden h-48">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-full object-cover transition-all duration-700 group-hover:scale-125 group-hover:rotate-3"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/90 to-background/60 group-hover:from-background/95 group-hover:via-background/70 transition-all duration-300" />
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-transparent to-accent/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  <div className="absolute top-0 left-0 w-0 h-0 border-t-4 border-l-4 border-primary group-hover:w-12 group-hover:h-12 transition-all duration-500" />
                  <div className="absolute bottom-0 right-0 w-0 h-0 border-b-4 border-r-4 border-accent group-hover:w-12 group-hover:h-12 transition-all duration-500" />

                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                    <div className="bg-primary/90 backdrop-blur-md px-4 py-2 rounded-full text-xs font-bold shadow-lg shadow-primary/50 border-2 border-primary text-primary-foreground">
                      View Project
                    </div>
                  </div>
                </div>

                <div className="p-6 relative bg-background/80 backdrop-blur-sm">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  <div className="relative z-10">
                    <h3 className="text-xl font-bold mb-3 text-foreground group-hover:text-primary transition-colors duration-300">
                      {project.title}
                    </h3>
                    <p className="text-foreground/90 mb-4 leading-relaxed font-medium group-hover:text-foreground transition-colors">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tags.map((tag, i) => (
                        <span
                          key={tag}
                          className="text-xs px-3 py-1.5 rounded-full bg-primary/30 text-primary-foreground font-semibold hover:bg-primary/50 transition-all duration-300 hover:scale-110 hover:-translate-y-1 cursor-pointer border-2 border-primary/50 hover:border-primary hover:shadow-lg hover:shadow-primary/50"
                          style={{ transitionDelay: `${i * 50}ms` }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex gap-3">
                      <Button
                        size="sm"
                        variant="outline"
                        className="glass-strong bg-background/50 group/btn hover:scale-110 hover:-translate-y-1 transition-all duration-300 hover:border-primary border-2 font-semibold"
                        onClick={() => window.open(project.githubUrl, "_blank")}
                      >
                        <Github className="mr-2 h-4 w-4 group-hover/btn:rotate-[360deg] transition-transform duration-500" />
                        Code
                      </Button>
                      <Button
                        size="sm"
                        className="bg-primary hover:bg-primary/90 text-primary-foreground glow-hover group/btn hover:scale-110 hover:-translate-y-1 transition-all duration-300 font-semibold border-2 border-primary/50"
                        onClick={() => window.open(project.demoUrl, "_blank")}
                      >
                        <ExternalLink className="mr-2 h-4 w-4 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform duration-300" />
                        View
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
