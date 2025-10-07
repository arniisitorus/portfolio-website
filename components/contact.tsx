"use client"

import { useEffect, useRef, useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Mail, Linkedin, MapPin, Phone } from "lucide-react"

export default function Contact() {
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

  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "arniisine@gmail.com",
      href: "mailto:arniisine@gmail.com",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+62 823 6070 1669",
      href: "tel:+6282360701669",
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Jakarta, Indonesia",
      href: null,
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "linkedin.com/in/arni-sitorus",
      href: "https://www.linkedin.com/in/arni-febryarti-sitorus/",
    },
  ]

  return (
    <section id="contact" ref={sectionRef} className="relative py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div
          className={`transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-center">
            <span className="text-gradient">Get In Touch</span>
          </h2>

          <p className="text-lg text-muted-foreground text-center max-w-3xl mx-auto mb-16">
            {
              "I'm always open to discussing new opportunities, collaborations, or just having a chat about QA and technology"
            }
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Contact Info */}
            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <Card
                  key={info.label}
                  className={`glass p-6 hover:glow transition-all duration-500 group hover:scale-105 ${
                    isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
                  }`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  {info.href ? (
                    <a
                      href={info.href}
                      target={info.href.startsWith("http") ? "_blank" : undefined}
                      rel={info.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="flex items-center gap-4"
                    >
                      <div className="relative group/icon">
                        <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-primary to-accent opacity-0 group-hover:opacity-75 blur-lg transition-all duration-500" />
                        <div className="relative p-3 rounded-full bg-primary/20 group-hover:bg-primary/30 transition-all duration-500 group-hover:scale-125 group-hover:rotate-[360deg] shadow-lg group-hover:shadow-2xl group-hover:shadow-primary/50">
                          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/50 to-accent/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                          <info.icon className="h-6 w-6 text-primary relative z-10 group-hover:scale-110 transition-transform duration-500 drop-shadow-[0_0_6px_rgba(59,130,246,0.5)] group-hover:drop-shadow-[0_0_12px_rgba(59,130,246,1)]" />
                        </div>
                      </div>
                      {/* </CHANGE> */}
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">{info.label}</p>
                        <p className="font-medium group-hover:text-primary transition-colors">{info.value}</p>
                      </div>
                    </a>
                  ) : (
                    <div className="flex items-center gap-4">
                      <div className="relative group/icon">
                        <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-primary to-accent opacity-0 group-hover:opacity-75 blur-lg transition-all duration-500" />
                        <div className="relative p-3 rounded-full bg-primary/20 group-hover:bg-primary/30 transition-all duration-500 group-hover:scale-125 group-hover:rotate-12 shadow-lg group-hover:shadow-2xl group-hover:shadow-primary/50">
                          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/50 to-accent/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                          <info.icon className="h-6 w-6 text-primary relative z-10 group-hover:scale-110 transition-transform duration-500 drop-shadow-[0_0_6px_rgba(59,130,246,0.5)] group-hover:drop-shadow-[0_0_12px_rgba(59,130,246,1)]" />
                        </div>
                      </div>
                      {/* </CHANGE> */}
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">{info.label}</p>
                        <p className="font-medium">{info.value}</p>
                      </div>
                    </div>
                  )}
                </Card>
              ))}
            </div>

            {/* Contact Form */}
            <Card
              className={`glass p-8 hover:glow transition-all duration-1000 group hover:scale-105 ${
                isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
              }`}
            >
              <form className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-2">
                    Name
                  </label>
                  <Input id="name" placeholder="Your name" className="glass focus:glow transition-all duration-300" />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2">
                    Email
                  </label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your.email@example.com"
                    className="glass focus:glow transition-all duration-300"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2">
                    Message
                  </label>
                  <Textarea
                    id="message"
                    placeholder="Your message..."
                    rows={5}
                    className="glass resize-none focus:glow transition-all duration-300"
                  />
                </div>

                <Button type="submit" className="w-full glow-hover group/btn relative overflow-hidden" size="lg">
                  <span className="relative z-10 flex items-center justify-center">
                    <Mail className="mr-2 h-5 w-5 group-hover/btn:scale-110 transition-transform" />
                    Send Message
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300" />
                </Button>
              </form>
            </Card>
          </div>

          {/* Footer */}
          <div className="mt-20 text-center text-muted-foreground">
            <p className="text-sm">© 2025 Arni Febryarti Sitorus. Built with Next.js and Tailwind CSS.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
