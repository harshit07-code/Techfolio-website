"use client";

import Link from "next/link";
import { useState } from "react";

interface Project {
  id: string;
  title: string;
  category: "web" | "mobile" | "ai" | "enterprise";
  badgeText: string;
  description: string;
  metrics: string;
  techStack: string[];
  gradientBg: string;
}

export default function PortfolioPage() {
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const projects: Project[] = [
    {
      id: "vortex",
      title: "Vortex Cloud Systems",
      category: "enterprise",
      badgeText: "Enterprise SaaS & Cloud",
      description: "Redefining multi-cloud infrastructure management through intuitive 3D topology visualization and AI-driven cost optimizations.",
      metrics: "50k+ Active Seats | -35% AWS Costs",
      techStack: ["Next.js", "TypeScript", "Three.js", "GraphQL", "AWS"],
      gradientBg: "from-slate-900 via-blue-950 to-neutral-900"
    },
    {
      id: "neuralpath",
      title: "NeuralPath AI",
      category: "ai",
      badgeText: "AI & Machine Learning",
      description: "Generative predictive modeling for global logistics route optimization and carbon footprint reduction.",
      metrics: "-40% Transit Delays | 12M Predictions/Day",
      techStack: ["Python", "PyTorch", "Pinecone", "FastAPI", "React"],
      gradientBg: "from-blue-900 via-indigo-950 to-slate-900"
    },
    {
      id: "aurelius",
      title: "Aurelius Wealth Management",
      category: "mobile",
      badgeText: "Mobile Fintech",
      description: "Crafting a luxury investment app experience for high-net-worth individuals with biometric security and real-time trade execution.",
      metrics: "$2.4B Assets Tracked | 4.9★ App Store Rating",
      techStack: ["React Native", "Swift", "WebSockets", "Node.js"],
      gradientBg: "from-neutral-900 via-emerald-950 to-neutral-900"
    },
    {
      id: "atelier",
      title: "Atelier Living E-Commerce",
      category: "web",
      badgeText: "Modern Web App",
      description: "High-fashion digital commerce portal featuring custom 3D furniture customization and sub-second page transitions.",
      metrics: "+310% Conversion Rate | 99/100 Core Web Vitals",
      techStack: ["Next.js 16", "Tailwind CSS", "Shopify Headless", "WebGL"],
      gradientBg: "from-neutral-800 via-amber-950 to-slate-900"
    },
    {
      id: "titan",
      title: "Titan Data Core",
      category: "enterprise",
      badgeText: "Enterprise Infrastructure",
      description: "Ultra-scalable distributed database architecture for multi-national financial transaction redundancy.",
      metrics: "99.999% SLA Uptime | 100k TPS",
      techStack: ["Go", "Kubernetes", "PostgreSQL", "Kafka", "Docker"],
      gradientBg: "from-slate-900 via-purple-950 to-slate-900"
    },
    {
      id: "lumina",
      title: "Lumina Intelligence",
      category: "ai",
      badgeText: "AI Analytics",
      description: "AI-powered real-time equity market sentiment analysis for global hedge funds and private equity firms.",
      metrics: "< 50ms Processing Latency | 50M News Articles Scanned",
      techStack: ["Python", "LLMs", "Redis", "Next.js", "Tailwind"],
      gradientBg: "from-blue-950 via-neutral-900 to-indigo-950"
    }
  ];

  const filteredProjects = activeFilter === "all"
    ? projects
    : projects.filter(p => p.category === activeFilter);

  return (
    <div className="space-y-0 pb-20">
      {/* Hero Section */}
      <header className="relative pt-16 pb-20 md:pt-24 md:pb-28 bg-gradient-to-b from-surface via-background to-background text-center md:text-left overflow-hidden">
        <div className="max-w-container-max mx-auto px-6 md:px-margin-desktop">
          <div className="max-w-3xl space-y-6">
            <span className="text-xs font-bold text-secondary uppercase tracking-widest bg-secondary/10 px-4 py-1.5 rounded-full inline-block">
              CASE STUDIES & SELECTED WORK
            </span>
            <h1 className="text-4xl md:text-6xl font-extrabold text-on-surface leading-tight">
              Crafting Excellence: <br />
              <span className="text-secondary italic">Our Architectural Achievements.</span>
            </h1>
            <p className="text-lg md:text-xl text-on-surface-variant leading-relaxed">
              We blend technical precision with artistic vision to build digital solutions that define industries. Explore our portfolio of enterprise software and web platforms.
            </p>
          </div>
        </div>
      </header>

      {/* Filter Tabs & Grid */}
      <section className="py-12 bg-background">
        <div className="max-w-container-max mx-auto px-6 md:px-margin-desktop space-y-12">
          {/* Category Filter Tabs */}
          <div className="flex flex-wrap gap-3 items-center">
            {["all", "web", "mobile", "ai", "enterprise"].map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-6 py-2.5 rounded-full text-xs font-bold capitalize transition-all duration-200 border ${
                  activeFilter === filter
                    ? "bg-primary text-on-primary border-primary shadow-md"
                    : "bg-surface-container-lowest text-on-surface-variant border-outline-variant/40 hover:border-secondary hover:text-secondary"
                }`}
              >
                {filter === "all" ? "All Projects" : filter}
              </button>
            ))}
          </div>

          {/* Grid of Projects */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="bg-surface-container-lowest rounded-card overflow-hidden border border-outline-variant/30 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between group"
              >
                {/* Project Header Banner */}
                <div className={`h-64 bg-gradient-to-br ${project.gradientBg} p-8 flex flex-col justify-between text-white relative overflow-hidden`}>
                  <div className="flex justify-between items-center z-10">
                    <span className="text-[10px] font-mono px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-white uppercase font-bold">
                      {project.badgeText}
                    </span>
                  </div>

                  <div className="z-10">
                    <h3 className="text-2xl font-bold text-white group-hover:text-secondary-fixed transition-colors">
                      {project.title}
                    </h3>
                  </div>

                  {/* Subtle Background Glow */}
                  <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-secondary/20 rounded-full blur-2xl pointer-events-none"></div>
                </div>

                {/* Body Content */}
                <div className="p-8 space-y-6 flex-grow flex flex-col justify-between">
                  <div className="space-y-4">
                    <p className="text-xs text-on-surface-variant leading-relaxed">
                      {project.description}
                    </p>

                    <div className="bg-surface-container-low p-3 rounded-xl border border-surface-container text-xs space-y-1">
                      <span className="text-[10px] font-bold text-secondary uppercase">METRICS & OUTCOMES:</span>
                      <p className="font-bold text-primary">{project.metrics}</p>
                    </div>
                  </div>

                  <div className="space-y-4 pt-4 border-t border-surface-container">
                    <div className="flex flex-wrap gap-1.5">
                      {project.techStack.map((tech, tIdx) => (
                        <span key={tIdx} className="text-[10px] bg-surface-container text-on-surface-variant px-2.5 py-1 rounded-md font-mono">
                          {tech}
                        </span>
                      ))}
                    </div>

                    <button
                      onClick={() => setSelectedProject(project)}
                      className="w-full text-center py-3 bg-surface-container hover:bg-secondary hover:text-white rounded-full text-xs font-bold transition-all flex items-center justify-center gap-2"
                    >
                      View Case Study Details
                      <span className="material-symbols-outlined text-sm">visibility</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Study Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-surface-container-lowest max-w-2xl w-full rounded-card border border-outline-variant/30 p-8 space-y-6 max-h-[90vh] overflow-y-auto shadow-2xl relative">
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-6 right-6 p-2 rounded-full hover:bg-surface-container text-on-surface"
              aria-label="Close modal"
            >
              <span className="material-symbols-outlined">close</span>
            </button>

            <div className="space-y-2">
              <span className="text-xs font-mono font-bold text-secondary uppercase bg-secondary/10 px-3 py-1 rounded-full">
                {selectedProject.badgeText}
              </span>
              <h2 className="text-3xl font-extrabold text-primary pt-2">{selectedProject.title}</h2>
            </div>

            <div className="bg-surface-container p-4 rounded-xl border border-surface-container-high space-y-1">
              <span className="text-xs font-bold text-secondary uppercase">Key Metrics Achieved</span>
              <p className="text-base font-bold text-primary">{selectedProject.metrics}</p>
            </div>

            <div className="space-y-2">
              <h4 className="text-sm font-bold text-primary">Overview & Architectural Challenge:</h4>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                {selectedProject.description} Designed and engineered by Techfolio using modern microservice principles, automated CI/CD deployment pipelines, and zero-downtime releases.
              </p>
            </div>

            <div className="space-y-2">
              <h4 className="text-sm font-bold text-primary">Tech Stack Employed:</h4>
              <div className="flex flex-wrap gap-2">
                {selectedProject.techStack.map((tech, i) => (
                  <span key={i} className="text-xs bg-primary text-white px-3 py-1 rounded-lg font-mono">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 flex gap-4">
              <Link
                href="/#contact"
                onClick={() => setSelectedProject(null)}
                className="flex-1 text-center bg-secondary hover:bg-blue-600 text-white font-bold py-3 rounded-full text-xs transition-colors"
              >
                Discuss Similar Project
              </Link>
              <button
                onClick={() => setSelectedProject(null)}
                className="px-6 border border-outline-variant hover:bg-surface-container rounded-full text-xs font-semibold text-on-surface"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CTA Section */}
      <section className="pt-16">
        <div className="max-w-container-max mx-auto px-6 md:px-margin-desktop">
          <div className="bg-primary text-white p-10 md:p-16 rounded-card text-center space-y-6 shadow-2xl">
            <h2 className="text-3xl md:text-5xl font-extrabold">Ready to Build the Next Industry Benchmark?</h2>
            <p className="text-neutral-400 text-base md:text-lg max-w-xl mx-auto">
              Our architects are ready to translate your vision into a digital masterpiece. Let&apos;s create something extraordinary.
            </p>
            <div>
              <Link
                href="/#contact"
                className="bg-secondary hover:bg-blue-600 text-white font-bold text-sm px-8 py-4 rounded-full transition-all inline-block shadow-lg"
              >
                Start Your Project Today
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
