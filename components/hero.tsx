"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Download, Mail, Linkedin, Github, MapPin, Phone } from "lucide-react";
import Image from "next/image";

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleDownloadCV = () => {
    const link = document.createElement("a");
    link.href = "/CV_arni.pdf";
    link.download = "CV_Arni_Febryarti_Sitorus.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 pt-32 pb-20">
      <div className="absolute inset-0 bg-gradient-radial" />

      <div className="relative z-10 max-w-6xl mx-auto">
        <div
          className={`transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="flex justify-center mb-8">
            <div className="relative group">
              {/* Animated rotating rings */}
              <div className="absolute inset-0 -m-8">
                <div className="absolute inset-0 rounded-full border-2 border-primary/30 animate-spin-slow" />
                <div
                  className="absolute inset-0 rounded-full border-2 border-accent/30 animate-spin-reverse"
                  style={{ animationDuration: "8s" }}
                />
                <div
                  className="absolute inset-0 rounded-full border border-secondary/20 animate-ping"
                  style={{ animationDuration: "3s" }}
                />
              </div>

              {/* Glowing orbs around photo */}
              <div className="absolute -inset-12 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div
                  className="absolute top-0 left-1/2 -translate-x-1/2 w-3 h-3 bg-primary rounded-full animate-bounce"
                  style={{ animationDelay: "0s" }}
                />
                <div
                  className="absolute top-1/4 right-0 w-2 h-2 bg-accent rounded-full animate-bounce"
                  style={{ animationDelay: "0.2s" }}
                />
                <div
                  className="absolute bottom-1/4 right-0 w-3 h-3 bg-secondary rounded-full animate-bounce"
                  style={{ animationDelay: "0.4s" }}
                />
                <div
                  className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2 h-2 bg-primary rounded-full animate-bounce"
                  style={{ animationDelay: "0.6s" }}
                />
                <div
                  className="absolute bottom-1/4 left-0 w-3 h-3 bg-accent rounded-full animate-bounce"
                  style={{ animationDelay: "0.8s" }}
                />
                <div
                  className="absolute top-1/4 left-0 w-2 h-2 bg-secondary rounded-full animate-bounce"
                  style={{ animationDelay: "1s" }}
                />
              </div>

              {/* Main glow effect */}
              <div className="absolute -inset-4 bg-gradient-to-r from-primary via-accent to-secondary rounded-full blur-2xl opacity-50 group-hover:opacity-100 transition-all duration-500 animate-pulse" />

              {/* Hexagonal frame container */}
              <div className="relative w-64 h-64 group-hover:scale-110 transition-transform duration-500">
                {/* Hexagon clip path for image */}
                <div className="absolute inset-0 overflow-hidden rounded-full">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-accent/20 to-secondary/20 group-hover:scale-110 transition-transform duration-500" />
                  <Image
                    src="/arni_foto.jpg"
                    alt="Arni Febryarti Sitorus"
                    width={256}
                    height={256}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>

                {/* Hexagonal border */}
                <svg
                  className="absolute inset-0 w-full h-full hidden"
                  viewBox="0 0 100 100"
                >
                  <defs>
                    <linearGradient
                      id="hexGradient"
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="100%"
                    >
                      <stop
                        offset="0%"
                        stopColor="rgb(147, 51, 234)"
                        stopOpacity="0.8"
                      />
                      <stop
                        offset="50%"
                        stopColor="rgb(168, 85, 247)"
                        stopOpacity="0.8"
                      />
                      <stop
                        offset="100%"
                        stopColor="rgb(192, 132, 252)"
                        stopOpacity="0.8"
                      />
                    </linearGradient>
                  </defs>
                  <polygon
                    points="50,5 95,27.5 95,72.5 50,95 5,72.5 5,27.5"
                    fill="none"
                    stroke="url(#hexGradient)"
                    strokeWidth="1"
                    className="group-hover:stroke-[2] transition-all duration-500"
                  />
                </svg>

                {/* Corner accents */}
                <div className="absolute -top-2 -left-2 w-4 h-4 border-t-2 border-l-2 border-primary group-hover:w-6 group-hover:h-6 transition-all duration-300" />
                <div className="absolute -top-2 -right-2 w-4 h-4 border-t-2 border-r-2 border-accent group-hover:w-6 group-hover:h-6 transition-all duration-300" />
                <div className="absolute -bottom-2 -left-2 w-4 h-4 border-b-2 border-l-2 border-secondary group-hover:w-6 group-hover:h-6 transition-all duration-300" />
                <div className="absolute -bottom-2 -right-2 w-4 h-4 border-b-2 border-r-2 border-primary group-hover:w-6 group-hover:h-6 transition-all duration-300" />
              </div>

              {/* Floating particles on hover */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                {[...Array(12)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute w-1 h-1 bg-primary rounded-full animate-float"
                    style={{
                      left: `${Math.random() * 100}%`,
                      top: `${Math.random() * 100}%`,
                      animationDelay: `${i * 0.1}s`,
                      animationDuration: `${2 + Math.random() * 2}s`,
                    }}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="text-center">
            <div className="mb-4">
              <span className="text-primary text-lg font-mono animate-pulse">
                Hello, I'm
              </span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold mb-4 text-balance">
              <span className="text-gradient animate-in fade-in duration-1000">
                Arni Febryarti Sitorus
              </span>
            </h1>

            <h2 className="text-2xl md:text-4xl font-semibold mb-4 text-muted-foreground animate-in fade-in duration-1000 delay-200">
              Quality Assurance Engineer
            </h2>

            <div className="flex flex-wrap items-center justify-center gap-4 mb-6 animate-in fade-in duration-1000 delay-300">
              <div className="glass px-4 py-2 rounded-full flex items-center gap-2 text-sm">
                <MapPin className="h-4 w-4 text-primary" />
                <span>Jakarta, Indonesia</span>
              </div>
              <div className="glass px-4 py-2 rounded-full flex items-center gap-2 text-sm">
                <Phone className="h-4 w-4 text-primary" />
                <span>+62 823 6070 1669</span>
              </div>
            </div>

            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-8 leading-relaxed text-pretty animate-in fade-in duration-1000 delay-500">
              Specialized in manual and automation testing with 1 year of
              experience. Passionate about delivering high-quality digital
              solutions through meticulous testing and continuous learning.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 mb-8 animate-in fade-in duration-1000 delay-700">
              <Button
                size="lg"
                className="glow-hover group relative overflow-hidden"
                onClick={handleDownloadCV}
              >
                <span className="relative z-10 flex items-center">
                  <Download className="mr-2 h-5 w-5 group-hover:animate-bounce" />
                  Download CV
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="glass glow-hover bg-transparent group"
                asChild
              >
                <a href="#contact">
                  <Mail className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
                  Contact Me
                </a>
              </Button>
            </div>

            <div className="flex items-center justify-center gap-6 animate-in fade-in duration-1000 delay-1000">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="glass p-3 rounded-full text-muted-foreground hover:text-primary transition-all duration-300 hover:scale-110 glow-hover"
              >
                <Linkedin className="h-6 w-6" />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="glass p-3 rounded-full text-muted-foreground hover:text-primary transition-all duration-300 hover:scale-110 glow-hover"
              >
                <Github className="h-6 w-6" />
              </a>
              <a
                href="mailto:arni@example.com"
                className="glass p-3 rounded-full text-muted-foreground hover:text-primary transition-all duration-300 hover:scale-110 glow-hover"
              >
                <Mail className="h-6 w-6" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
