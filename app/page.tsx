"use client";

import Link from "next/link";
import { useState } from "react";

export default function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [contactSubmitted, setContactSubmitted] = useState(false);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const faqs = [
    {
      question: "What is your typical project timeline?",
      answer: "Most enterprise-level MVP projects range from 3 to 5 months. We prioritize thorough architecture in the first 4 weeks to ensure rapid development thereafter."
    },
    {
      question: "Do you provide ongoing maintenance and post-launch support?",
      answer: "Yes, we offer Tier 1-3 support retainers for all products we build, including server monitoring, security updates, and continuous performance optimization."
    },
    {
      question: "Can you collaborate with our internal engineering team?",
      answer: "Absolutely. We often act as the 'Special Projects' unit for CTOs and tech leads, handling high-complexity modules, performance optimizations, or complete frontend/backend design overhauls."
    },
    {
      question: "What technology stack do you specialize in?",
      answer: "We specialize in modern, high-concurrency stacks including TypeScript, React, Next.js, Node.js, Python, Tailwind CSS, PostgreSQL, AWS, GCP, and Kubernetes."
    }
  ];

  return (
    <div className="space-y-0">
      {/* Hero Section */}
      <header className="relative pt-16 pb-24 md:pt-24 md:pb-32 overflow-hidden bg-gradient-to-b from-surface via-background to-background">
        <div className="max-w-container-max mx-auto px-6 md:px-margin-desktop grid grid-cols-12 items-center gap-gutter">
          {/* Left Content */}
          <div className="col-span-12 lg:col-span-6 z-10 space-y-6">
            <div className="inline-flex items-center gap-2 bg-surface-container border border-surface-container-high px-4 py-2 rounded-full text-secondary font-medium text-xs tracking-wider uppercase">
              <span className="material-symbols-outlined text-sm">auto_awesome</span>
              <span>AWARD-WINNING DIGITAL AGENCY</span>
            </div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-on-background leading-[1.1]">
              Building Digital Products That Move Businesses <span className="text-secondary italic">Forward.</span>
            </h1>

            <p className="text-lg md:text-xl text-on-surface-variant max-w-xl leading-relaxed">
              We architect premium digital experiences for enterprise leaders and high-growth startups who value precision, scalability, and artistic refinement.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="#contact"
                className="bg-primary hover:bg-neutral-800 text-on-primary px-8 py-4 rounded-full font-semibold text-sm active:scale-95 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                Start Your Project
              </Link>
              <Link
                href="/portfolio"
                className="border border-outline-variant text-on-background hover:bg-surface-container-low px-8 py-4 rounded-full font-semibold text-sm transition-all duration-300 flex items-center gap-2 group"
              >
                View Portfolio
                <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">arrow_forward</span>
              </Link>
            </div>
          </div>

          {/* Right Visual Layered Card */}
          <div className="col-span-12 lg:col-span-6 relative mt-12 lg:mt-0">
            <div className="relative w-full aspect-square max-w-lg mx-auto flex items-center justify-center">
              {/* Back card */}
              <div className="absolute w-[85%] h-[65%] bg-surface-container-highest rounded-card ambient-shadow -rotate-6 -translate-x-6 -translate-y-6 z-0 overflow-hidden border border-white/50 p-6 opacity-90">
                <div className="flex justify-between items-center mb-4">
                  <div className="h-3 w-20 bg-secondary/30 rounded-full"></div>
                  <div className="h-3 w-10 bg-outline-variant/30 rounded-full"></div>
                </div>
                <div className="space-y-3">
                  <div className="h-20 bg-white/60 rounded-xl"></div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="h-12 bg-white/60 rounded-xl"></div>
                    <div className="h-12 bg-white/60 rounded-xl"></div>
                  </div>
                </div>
              </div>

              {/* Glass Middle Code snippet Card */}
              <div className="absolute w-[90%] h-[70%] glass-card rounded-card ambient-shadow rotate-3 translate-x-3 translate-y-3 z-20 flex flex-col p-6 shadow-2xl">
                <div className="flex items-center justify-between mb-6 pb-3 border-b border-outline-variant/20">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-400"></div>
                    <div className="w-3 h-3 rounded-full bg-amber-400"></div>
                    <div className="w-3 h-3 rounded-full bg-emerald-400"></div>
                  </div>
                  <div className="text-xs font-mono text-on-surface-variant font-semibold">TechfolioArchitecture.ts</div>
                </div>
                <div className="font-mono text-xs md:text-sm space-y-3">
                  <div className="text-secondary font-bold">const techfolio = &#123;</div>
                  <div className="pl-4 text-on-surface">vision: <span className="text-emerald-600">&quot;Architected Innovation&quot;</span>,</div>
                  <div className="pl-4 text-on-surface">uptime: <span className="text-blue-600">&quot;99.99%&quot;</span>,</div>
                  <div className="pl-4 text-on-surface">security: <span className="text-purple-600">&quot;SOC2 Type II Certified&quot;</span>,</div>
                  <div className="pl-4 text-secondary">status: <span className="text-amber-600">&quot;Ready to Deploy&quot;</span></div>
                  <div>&#125;;</div>
                </div>
                <div className="mt-auto pt-4 flex items-center gap-3">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></div>
                  <span className="text-xs text-on-surface-variant font-mono">System Status: Optimal Performance</span>
                </div>
              </div>

              {/* Floating Badge Mobile Mockup Overlay */}
              <div className="absolute w-[45%] h-[60%] bg-primary text-white rounded-[32px] border-[6px] border-white ambient-shadow translate-x-[35%] -translate-y-[15%] z-30 overflow-hidden p-4 flex flex-col justify-between shadow-2xl">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-mono text-neutral-400">ANALYTICS</span>
                  <span className="material-symbols-outlined text-sm text-secondary-fixed">trending_up</span>
                </div>
                <div>
                  <div className="text-2xl font-bold text-white">+340%</div>
                  <div className="text-[10px] text-neutral-400">Conversion Growth</div>
                </div>
                <div className="bg-neutral-900 p-2.5 rounded-xl border border-neutral-800 space-y-1">
                  <div className="text-[10px] text-secondary font-semibold">Scale Ready</div>
                  <div className="h-1.5 w-full bg-neutral-800 rounded-full overflow-hidden">
                    <div className="h-full w-4/5 bg-secondary rounded-full"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Trusted Logos Marquee */}
      <section className="py-12 border-y border-outline-variant/20 bg-surface-container-lowest">
        <div className="max-w-container-max mx-auto px-6 md:px-margin-desktop">
          <p className="text-center text-xs font-semibold uppercase tracking-widest text-on-surface-variant mb-8">
            TRUSTED BY INDUSTRY LEADERS & INNOVATION PIONEERS
          </p>
          <div className="flex flex-wrap items-center justify-center md:justify-between gap-8 md:gap-12 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
            <span className="font-extrabold text-2xl tracking-widest text-primary">GLOBEX</span>
            <span className="font-extrabold text-2xl tracking-widest text-primary">SOYLENT</span>
            <span className="font-extrabold text-2xl tracking-widest text-primary">INITECH</span>
            <span className="font-extrabold text-2xl tracking-widest text-primary">UMBRELLA</span>
            <span className="font-extrabold text-2xl tracking-widest text-primary">MASSIVE DYNAMIC</span>
            <span className="font-extrabold text-2xl tracking-widest text-primary">OCEANIC</span>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-20 bg-background">
        <div className="max-w-container-max mx-auto px-6 md:px-margin-desktop">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="p-6 rounded-card bg-surface-container-low border border-surface-container">
              <h3 className="text-4xl md:text-5xl font-extrabold text-secondary">250+</h3>
              <p className="text-xs font-bold text-on-surface-variant uppercase tracking-widest mt-2">Projects Delivered</p>
            </div>
            <div className="p-6 rounded-card bg-surface-container-low border border-surface-container">
              <h3 className="text-4xl md:text-5xl font-extrabold text-secondary">15</h3>
              <p className="text-xs font-bold text-on-surface-variant uppercase tracking-widest mt-2">Design & Architecture Awards</p>
            </div>
            <div className="p-6 rounded-card bg-surface-container-low border border-surface-container">
              <h3 className="text-4xl md:text-5xl font-extrabold text-secondary">98%</h3>
              <p className="text-xs font-bold text-on-surface-variant uppercase tracking-widest mt-2">Client Retention Rate</p>
            </div>
            <div className="p-6 rounded-card bg-surface-container-low border border-surface-container">
              <h3 className="text-4xl md:text-5xl font-extrabold text-secondary">12M+</h3>
              <p className="text-xs font-bold text-on-surface-variant uppercase tracking-widest mt-2">Active End Users</p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Services Overview */}
      <section className="bg-surface-container-low py-24 border-t border-surface-container">
        <div className="max-w-container-max mx-auto px-6 md:px-margin-desktop">
          <div className="text-center mb-16 space-y-4">
            <span className="text-xs font-bold text-secondary tracking-widest uppercase bg-surface-container-high px-4 py-1.5 rounded-full">
              CAPABILITIES & SERVICES
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-on-background">Our Specializations</h2>
            <p className="text-on-surface-variant text-base md:text-lg max-w-2xl mx-auto">
              From concept to deployment, we deliver precision-engineered digital products tailored for enterprise scale.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-surface-container-lowest p-8 md:p-10 rounded-card ambient-shadow group hover:-translate-y-2 transition-all duration-300 border border-outline-variant/20 flex flex-col justify-between">
              <div>
                <div className="w-14 h-14 bg-surface-container rounded-2xl flex items-center justify-center mb-6 text-secondary group-hover:bg-secondary group-hover:text-white transition-colors duration-300">
                  <span className="material-symbols-outlined text-3xl">developer_mode</span>
                </div>
                <h3 className="text-2xl font-bold mb-3 text-primary">Custom Software</h3>
                <p className="text-on-surface-variant text-sm leading-relaxed mb-6">
                  Robust back-end systems and intuitive front-end interfaces architected for high-concurrency enterprise needs.
                </p>
              </div>
              <Link href="/services" className="text-secondary font-semibold text-sm inline-flex items-center gap-2 group-hover:gap-3 transition-all">
                Learn more <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </Link>
            </div>

            {/* Card 2 */}
            <div className="bg-surface-container-lowest p-8 md:p-10 rounded-card ambient-shadow group hover:-translate-y-2 transition-all duration-300 border border-outline-variant/20 flex flex-col justify-between">
              <div>
                <div className="w-14 h-14 bg-surface-container rounded-2xl flex items-center justify-center mb-6 text-secondary group-hover:bg-secondary group-hover:text-white transition-colors duration-300">
                  <span className="material-symbols-outlined text-3xl">language</span>
                </div>
                <h3 className="text-2xl font-bold mb-3 text-primary">Modern Web Apps</h3>
                <p className="text-on-surface-variant text-sm leading-relaxed mb-6">
                  Next-generation web applications built with React, Next.js, TypeScript, and high-performance cloud architectures.
                </p>
              </div>
              <Link href="/services" className="text-secondary font-semibold text-sm inline-flex items-center gap-2 group-hover:gap-3 transition-all">
                Learn more <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </Link>
            </div>

            {/* Card 3 */}
            <div className="bg-surface-container-lowest p-8 md:p-10 rounded-card ambient-shadow group hover:-translate-y-2 transition-all duration-300 border border-outline-variant/20 flex flex-col justify-between">
              <div>
                <div className="w-14 h-14 bg-surface-container rounded-2xl flex items-center justify-center mb-6 text-secondary group-hover:bg-secondary group-hover:text-white transition-colors duration-300">
                  <span className="material-symbols-outlined text-3xl">smartphone</span>
                </div>
                <h3 className="text-2xl font-bold mb-3 text-primary">Native Mobile</h3>
                <p className="text-on-surface-variant text-sm leading-relaxed mb-6">
                  Fluid iOS and Android experiences that leverage native capabilities to deliver seamless user journeys.
                </p>
              </div>
              <Link href="/services" className="text-secondary font-semibold text-sm inline-flex items-center gap-2 group-hover:gap-3 transition-all">
                Learn more <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </Link>
            </div>

            {/* Card 4 */}
            <div className="bg-surface-container-lowest p-8 md:p-10 rounded-card ambient-shadow group hover:-translate-y-2 transition-all duration-300 border border-outline-variant/20 flex flex-col justify-between">
              <div>
                <div className="w-14 h-14 bg-surface-container rounded-2xl flex items-center justify-center mb-6 text-secondary group-hover:bg-secondary group-hover:text-white transition-colors duration-300">
                  <span className="material-symbols-outlined text-3xl">psychology</span>
                </div>
                <h3 className="text-2xl font-bold mb-3 text-primary">AI & ML Integration</h3>
                <p className="text-on-surface-variant text-sm leading-relaxed mb-6">
                  Embedding intelligent LLM workflows, generative AI features, and predictive models into existing platforms.
                </p>
              </div>
              <Link href="/services" className="text-secondary font-semibold text-sm inline-flex items-center gap-2 group-hover:gap-3 transition-all">
                Learn more <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </Link>
            </div>

            {/* Card 5 */}
            <div className="bg-surface-container-lowest p-8 md:p-10 rounded-card ambient-shadow group hover:-translate-y-2 transition-all duration-300 border border-outline-variant/20 flex flex-col justify-between">
              <div>
                <div className="w-14 h-14 bg-surface-container rounded-2xl flex items-center justify-center mb-6 text-secondary group-hover:bg-secondary group-hover:text-white transition-colors duration-300">
                  <span className="material-symbols-outlined text-3xl">layers</span>
                </div>
                <h3 className="text-2xl font-bold mb-3 text-primary">SaaS Platforms</h3>
                <p className="text-on-surface-variant text-sm leading-relaxed mb-6">
                  End-to-end multi-tenant SaaS architectures designed for rapid scale, subscription billing, and global reach.
                </p>
              </div>
              <Link href="/services" className="text-secondary font-semibold text-sm inline-flex items-center gap-2 group-hover:gap-3 transition-all">
                Learn more <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </Link>
            </div>

            {/* Card 6 */}
            <div className="bg-surface-container-lowest p-8 md:p-10 rounded-card ambient-shadow group hover:-translate-y-2 transition-all duration-300 border border-outline-variant/20 flex flex-col justify-between">
              <div>
                <div className="w-14 h-14 bg-surface-container rounded-2xl flex items-center justify-center mb-6 text-secondary group-hover:bg-secondary group-hover:text-white transition-colors duration-300">
                  <span className="material-symbols-outlined text-3xl">cloud_done</span>
                </div>
                <h3 className="text-2xl font-bold mb-3 text-primary">Cloud Strategy</h3>
                <p className="text-on-surface-variant text-sm leading-relaxed mb-6">
                  Optimized AWS/Azure/GCP infrastructure migrations focused on security, microservices, and cost optimization.
                </p>
              </div>
              <Link href="/services" className="text-secondary font-semibold text-sm inline-flex items-center gap-2 group-hover:gap-3 transition-all">
                Learn more <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Blueprint Process */}
      <section className="py-24 bg-background">
        <div className="max-w-container-max mx-auto px-6 md:px-margin-desktop">
          <div className="text-center mb-16">
            <span className="text-xs font-bold text-secondary tracking-widest uppercase">METHODOLOGY</span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-primary mt-2">The Techfolio Blueprint</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-surface-container-lowest p-8 rounded-card border border-outline-variant/30 relative">
              <span className="text-xs font-bold text-secondary tracking-widest uppercase">PHASE 01</span>
              <h3 className="text-2xl font-bold text-primary mt-2 mb-3">Discovery & Audit</h3>
              <p className="text-on-surface-variant text-sm leading-relaxed">
                We dive deep into your technical landscape, business targets, and user needs to architect a bulletproof foundation.
              </p>
            </div>

            <div className="bg-surface-container-lowest p-8 rounded-card border border-outline-variant/30 relative">
              <span className="text-xs font-bold text-secondary tracking-widest uppercase">PHASE 02</span>
              <h3 className="text-2xl font-bold text-primary mt-2 mb-3">Design & Prototype</h3>
              <p className="text-on-surface-variant text-sm leading-relaxed">
                High-fidelity wireframes and interactive user flows that bridge the gap between imagination and technical feasibility.
              </p>
            </div>

            <div className="bg-surface-container-lowest p-8 rounded-card border border-outline-variant/30 relative">
              <span className="text-xs font-bold text-secondary tracking-widest uppercase">PHASE 03</span>
              <h3 className="text-2xl font-bold text-primary mt-2 mb-3">Agile Sprints & Scale</h3>
              <p className="text-on-surface-variant text-sm leading-relaxed">
                Iterative development using modern stacks like TypeScript, Next.js, and CI/CD pipelines for scalable deployments.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Banner */}
      <section className="bg-primary text-on-primary py-24">
        <div className="max-w-container-max mx-auto px-6 md:px-margin-desktop grid grid-cols-12 gap-8 items-center">
          <div className="col-span-12 lg:col-span-6 space-y-6">
            <h2 className="text-3xl md:text-5xl font-extrabold text-white">Uncompromising Quality.</h2>
            <p className="text-neutral-400 text-lg leading-relaxed">
              We don&apos;t just build software; we architect digital assets that grow your bottom line and define your industry category.
            </p>

            <div className="space-y-4 pt-4">
              <div className="flex gap-4 items-start">
                <span className="material-symbols-outlined text-secondary text-2xl shrink-0">check_circle</span>
                <div>
                  <h4 className="text-white font-bold text-base">Senior Engineering Talent</h4>
                  <p className="text-neutral-400 text-sm">Your project is handled directly by seasoned architects and principal engineers.</p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <span className="material-symbols-outlined text-secondary text-2xl shrink-0">check_circle</span>
                <div>
                  <h4 className="text-white font-bold text-base">Transparent Sprint Reporting</h4>
                  <p className="text-neutral-400 text-sm">Weekly demo cycles, transparent metrics, and open Slack channels for direct communication.</p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <span className="material-symbols-outlined text-secondary text-2xl shrink-0">check_circle</span>
                <div>
                  <h4 className="text-white font-bold text-base">Future-Proof Stacks</h4>
                  <p className="text-neutral-400 text-sm">We build on technologies and frameworks designed to scale reliably over the next decade.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-6">
            <div className="bg-neutral-900 border border-neutral-800 p-8 rounded-card space-y-6">
              <h3 className="text-xl font-bold text-white">Techfolio Engineering Standard</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs text-neutral-400 mb-1">
                    <span>Core Web Vitals Score</span>
                    <span className="text-secondary font-bold">99/100</span>
                  </div>
                  <div className="h-2 bg-neutral-800 rounded-full overflow-hidden">
                    <div className="h-full bg-secondary w-[99%]"></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs text-neutral-400 mb-1">
                    <span>Code Test Coverage</span>
                    <span className="text-emerald-400 font-bold">94%</span>
                  </div>
                  <div className="h-2 bg-neutral-800 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 w-[94%]"></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs text-neutral-400 mb-1">
                    <span>Uptime SLA</span>
                    <span className="text-blue-400 font-bold">99.99%</span>
                  </div>
                  <div className="h-2 bg-neutral-800 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-500 w-[99.99%]"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Selected Case Studies */}
      <section className="py-24 bg-background">
        <div className="max-w-container-max mx-auto px-6 md:px-margin-desktop space-y-12">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
            <div>
              <span className="text-xs font-bold text-secondary uppercase tracking-widest">SELECTED WORK</span>
              <h2 className="text-3xl md:text-5xl font-extrabold text-primary mt-1">Featured Case Studies</h2>
            </div>
            <Link href="/portfolio" className="text-sm font-bold text-secondary hover:underline flex items-center gap-1">
              View all projects <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-surface-container-lowest rounded-card overflow-hidden border border-outline-variant/20 group hover:shadow-xl transition-all">
              <div className="h-56 bg-primary-container p-6 flex flex-col justify-between text-white relative">
                <span className="text-xs font-mono px-3 py-1 bg-white/10 rounded-full w-max">FINTECH</span>
                <div>
                  <h3 className="text-xl font-bold">Pulse Finance Platform</h3>
                  <p className="text-xs text-neutral-300 mt-1">Real-time wealth management & analytics dashboard.</p>
                </div>
              </div>
              <div className="p-6 space-y-4">
                <div className="flex justify-between text-xs text-on-surface-variant">
                  <span>Impact</span>
                  <span className="font-bold text-secondary">+280% User Engagement</span>
                </div>
                <Link href="/portfolio" className="block text-center w-full py-2.5 bg-surface-container hover:bg-secondary hover:text-white rounded-full text-xs font-semibold transition-colors">
                  Explore Case Study
                </Link>
              </div>
            </div>

            <div className="bg-surface-container-lowest rounded-card overflow-hidden border border-outline-variant/20 group hover:shadow-xl transition-all">
              <div className="h-56 bg-neutral-900 p-6 flex flex-col justify-between text-white relative">
                <span className="text-xs font-mono px-3 py-1 bg-white/10 rounded-full w-max">ENTERPRISE SAAS</span>
                <div>
                  <h3 className="text-xl font-bold">Blueprint ERP Suite</h3>
                  <p className="text-xs text-neutral-300 mt-1">Global supply chain management and 3D wireframe tools.</p>
                </div>
              </div>
              <div className="p-6 space-y-4">
                <div className="flex justify-between text-xs text-on-surface-variant">
                  <span>Scale</span>
                  <span className="font-bold text-secondary">50k+ Active Enterprise Seats</span>
                </div>
                <Link href="/portfolio" className="block text-center w-full py-2.5 bg-surface-container hover:bg-secondary hover:text-white rounded-full text-xs font-semibold transition-colors">
                  Explore Case Study
                </Link>
              </div>
            </div>

            <div className="bg-surface-container-lowest rounded-card overflow-hidden border border-outline-variant/20 group hover:shadow-xl transition-all">
              <div className="h-56 bg-secondary p-6 flex flex-col justify-between text-white relative">
                <span className="text-xs font-mono px-3 py-1 bg-white/10 rounded-full w-max">AI & ML</span>
                <div>
                  <h3 className="text-xl font-bold">NeuralPath Logistics</h3>
                  <p className="text-xs text-neutral-100 mt-1">Predictive AI engine for route & inventory optimization.</p>
                </div>
              </div>
              <div className="p-6 space-y-4">
                <div className="flex justify-between text-xs text-on-surface-variant">
                  <span>Efficiency</span>
                  <span className="font-bold text-secondary">-40% Operating Costs</span>
                </div>
                <Link href="/portfolio" className="block text-center w-full py-2.5 bg-surface-container hover:bg-secondary hover:text-white rounded-full text-xs font-semibold transition-colors">
                  Explore Case Study
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-surface-container-low py-24 border-t border-surface-container">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-xs font-bold text-secondary uppercase tracking-widest">INQUIRIES</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-primary mt-2">Frequently Asked Questions</h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-surface-container-lowest rounded-2xl border border-outline-variant/20 overflow-hidden shadow-sm"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full text-left p-6 font-bold text-base md:text-lg text-primary flex justify-between items-center"
                >
                  <span>{faq.question}</span>
                  <span className="material-symbols-outlined text-secondary transition-transform duration-300">
                    {openFaq === index ? "expand_less" : "expand_more"}
                  </span>
                </button>
                {openFaq === index && (
                  <div className="px-6 pb-6 text-on-surface-variant text-sm leading-relaxed border-t border-surface-container pt-4">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section / Consultation */}
      <section id="contact" className="py-24 bg-background">
        <div className="max-w-container-max mx-auto px-6 md:px-margin-desktop">
          <div className="bg-secondary text-white rounded-card p-8 md:p-16 relative overflow-hidden shadow-2xl">
            <div className="max-w-2xl space-y-6 relative z-10">
              <span className="text-xs font-bold uppercase tracking-widest bg-white/20 px-4 py-1.5 rounded-full text-white">
                START A CONVERSATION
              </span>
              <h2 className="text-3xl md:text-5xl font-extrabold leading-tight">Ready to Architect Your Next Digital Masterpiece?</h2>
              <p className="text-white/80 text-base md:text-lg leading-relaxed">
                Connect directly with our senior software architects. We will analyze your project scope and provide a technical blueprint within 48 hours.
              </p>

              {contactSubmitted ? (
                <div className="bg-white text-secondary p-6 rounded-2xl text-center space-y-2">
                  <span className="material-symbols-outlined text-4xl">check_circle</span>
                  <h4 className="text-xl font-bold">Thank You!</h4>
                  <p className="text-sm">Your project details have been received. An architect will reach out shortly.</p>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setContactSubmitted(true);
                  }}
                  className="space-y-4 pt-2"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input
                      type="text"
                      required
                      placeholder="Your Name"
                      className="bg-white/10 border border-white/20 text-white placeholder-white/60 px-5 py-3.5 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-white"
                    />
                    <input
                      type="email"
                      required
                      placeholder="Work Email"
                      className="bg-white/10 border border-white/20 text-white placeholder-white/60 px-5 py-3.5 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-white"
                    />
                  </div>
                  <textarea
                    required
                    rows={3}
                    placeholder="Tell us about your project goals or tech stack requirements..."
                    className="w-full bg-white/10 border border-white/20 text-white placeholder-white/60 px-5 py-3.5 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-white"
                  ></textarea>
                  <button
                    type="submit"
                    className="bg-white text-secondary font-bold text-sm px-8 py-4 rounded-full hover:scale-105 active:scale-95 transition-all shadow-lg"
                  >
                    Submit Project Scope
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
