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
  imageUrl?: string;
}

export default function PortfolioPage() {
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const projects: Project[] = [
    {
      id: "emperor-fitness",
      title: "Emperor Fitness Web",
      category: "web",
      badgeText: "Fitness & Wellness",
      description: "A comprehensive digital platform for fitness enthusiasts, featuring workout tracking, nutrition planning, and community engagement.",
      metrics: "High User Engagement | Responsive Design",
      techStack: ["Next.js", "React", "Tailwind CSS"],
      gradientBg: "from-slate-900 via-blue-950 to-neutral-900",
      imageUrl: "https://res.cloudinary.com/dzrsq52v7/image/upload/v1784976764/emperor-fitness_wtbndd.png"
    },
    {
      id: "buildx-admin",
      title: "BuildX Rewards Admin Web",
      category: "enterprise",
      badgeText: "Admin Dashboard",
      description: "A powerful administrative portal for the BuildX Rewards ecosystem, offering deep insights, user management, and analytics.",
      metrics: "Streamlined Operations | Data Insights",
      techStack: ["React", "TypeScript", "Dashboard UI"],
      gradientBg: "from-blue-900 via-indigo-950 to-slate-900",
      imageUrl: "https://res.cloudinary.com/dzrsq52v7/image/upload/v1784976763/buildx-admin_y0l61u.png"
    },
    {
      id: "buildx-customer",
      title: "BuildX Rewards Customer Web",
      category: "web",
      badgeText: "Customer Portal",
      description: "The customer-facing portal for BuildX Rewards, allowing users to track points, redeem rewards, and engage with the loyalty program.",
      metrics: "Enhanced Loyalty | Intuitive UI",
      techStack: ["Next.js", "Tailwind CSS", "Redux"],
      gradientBg: "from-neutral-900 via-emerald-950 to-neutral-900",
      imageUrl: "https://res.cloudinary.com/dzrsq52v7/image/upload/v1784976763/buildx-customer_alycwv.png"
    },
    {
      id: "gbc-ecommerce",
      title: "Giftbebeyondco Web Ecommerce",
      category: "web",
      badgeText: "E-Commerce",
      description: "A modern e-commerce platform for Giftbebeyondco, providing a seamless shopping experience with elegant design and secure checkout.",
      metrics: "Increased Sales | Fast Load Times",
      techStack: ["Next.js", "Stripe", "Shopify Headless"],
      gradientBg: "from-neutral-800 via-amber-950 to-slate-900",
      imageUrl: "https://res.cloudinary.com/dzrsq52v7/image/upload/v1784976764/gbc_dwpiyx.png"
    },
    {
      id: "buildx-multitenant",
      title: "BuildX Rewards Multitenant APP",
      category: "mobile",
      badgeText: "Multi-tenant App",
      description: "A scalable, multi-tenant application architecture serving multiple businesses under the BuildX Rewards umbrella.",
      metrics: "Scalable Architecture | Multi-tenant",
      techStack: ["React Native", "Node.js", "PostgreSQL"],
      gradientBg: "from-slate-900 via-purple-950 to-slate-900",
      imageUrl: "https://res.cloudinary.com/dzrsq52v7/image/upload/v1784976763/buildx-admin_y0l61u.png"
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
                <div className={`h-64 bg-gradient-to-br ${project.gradientBg} flex flex-col justify-between text-white relative overflow-hidden group`}>
                  {project.imageUrl ? (
                    <>
                      <img 
                        src={project.imageUrl} 
                        alt={project.title} 
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-90" 
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/10 transition-opacity duration-300 group-hover:opacity-80"></div>
                    </>
                  ) : (
                    <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-secondary/20 rounded-full blur-2xl pointer-events-none"></div>
                  )}
                  
                  <div className="relative z-10 p-8 h-full flex flex-col justify-between">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-mono px-3 py-1 bg-black/40 backdrop-blur-md rounded-full text-white uppercase font-bold border border-white/10">
                        {project.badgeText}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-2xl font-bold text-white group-hover:text-secondary transition-colors drop-shadow-lg">
                        {project.title}
                      </h3>
                    </div>
                  </div>
                </div>

                {/* Body Content */}
                <div className="p-8 space-y-6 flex-grow flex flex-col justify-between">
                  <div className="space-y-4">
                    <p className="text-xs text-on-surface-variant leading-relaxed line-clamp-3">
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
                      className="w-full text-center py-3 bg-surface-container hover:bg-secondary hover:text-white rounded-full text-xs font-bold transition-all flex items-center justify-center gap-2 group/btn"
                    >
                      View Case Study Details
                      <span className="material-symbols-outlined text-sm transition-transform group-hover/btn:translate-x-1">arrow_forward</span>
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
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-surface-container-lowest max-w-4xl w-full rounded-card border border-outline-variant/30 overflow-hidden shadow-2xl relative flex flex-col md:flex-row max-h-[90vh]">
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/50 text-white hover:bg-black/70 backdrop-blur-md transition-colors"
              aria-label="Close modal"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
            
            {/* Modal Image Left Side (Desktop) / Top (Mobile) */}
            <div className={`w-full md:w-1/2 h-48 md:h-auto relative bg-gradient-to-br ${selectedProject.gradientBg}`}>
              {selectedProject.imageUrl ? (
                <img 
                  src={selectedProject.imageUrl} 
                  alt={selectedProject.title} 
                  className="absolute inset-0 w-full h-full object-cover" 
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center opacity-20">
                  <span className="material-symbols-outlined text-9xl">image</span>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent md:hidden"></div>
            </div>

            {/* Modal Content Right Side (Desktop) / Bottom (Mobile) */}
            <div className="w-full md:w-1/2 p-8 md:p-10 space-y-6 overflow-y-auto">
              <div className="space-y-3">
                <span className="text-xs font-mono font-bold text-secondary uppercase bg-secondary/10 px-3 py-1 rounded-full inline-block">
                  {selectedProject.badgeText}
                </span>
                <h2 className="text-3xl font-extrabold text-primary">{selectedProject.title}</h2>
              </div>

              <div className="bg-surface-container p-4 rounded-xl border border-surface-container-high space-y-1">
                <span className="text-xs font-bold text-secondary uppercase">Key Metrics Achieved</span>
                <p className="text-base font-bold text-primary">{selectedProject.metrics}</p>
              </div>

              <div className="space-y-2">
                <h4 className="text-sm font-bold text-primary">Overview & Architectural Challenge:</h4>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  {selectedProject.description} Designed and engineered by our team using modern architectural principles, automated CI/CD deployment pipelines, and scalable infrastructure.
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

              <div className="pt-6 flex flex-col sm:flex-row gap-4 mt-auto">
                <Link
                  href="/#contact"
                  onClick={() => setSelectedProject(null)}
                  className="flex-1 text-center bg-secondary hover:bg-blue-600 text-white font-bold py-3.5 rounded-full text-sm transition-colors shadow-lg shadow-secondary/20"
                >
                  Discuss Similar Project
                </Link>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="px-8 py-3.5 border border-outline-variant hover:bg-surface-container rounded-full text-sm font-bold text-on-surface transition-colors"
                >
                  Close
                </button>
              </div>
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
                className="bg-secondary hover:bg-blue-600 text-white font-bold text-sm px-8 py-4 rounded-full transition-all inline-block shadow-lg shadow-secondary/30"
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

