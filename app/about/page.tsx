import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | Techfolio - The Story Behind Architected Innovation",
  description: "Learn about Techfolio's mission, values, engineering culture, and the leadership team architecting high-scale digital solutions.",
};

export default function AboutPage() {
  const leadership = [
    {
      name: "Marcus Vane",
      role: "Chief Architect",
      bio: "15+ years architecting high-concurrency cloud systems and distributed enterprise platforms.",
      icon: "architecture"
    },
    {
      name: "Elena Rossi",
      role: "Head of Product Design",
      bio: "Former lead design strategist focusing on Product-as-Art design philosophy and micro-interactions.",
      icon: "palette"
    },
    {
      name: "Julian Thorne",
      role: "Director of Engineering",
      bio: "Specialist in machine learning integration, web performance optimization, and scalable DevOps.",
      icon: "memory"
    }
  ];

  const milestones = [
    {
      year: "2018",
      title: "The Blueprint",
      description: "Techfolio was founded in a small industrial loft with a focus on high-end software craftsmanship and UI precision."
    },
    {
      year: "2020",
      title: "Global Expansion",
      description: "Scaled to 50+ senior architects and engineers, opening our second engineering hub in London."
    },
    {
      year: "2022",
      title: "Enterprise Scale",
      description: "Delivered cloud architectures powering over 10M+ daily active end users across fintech and healthcare."
    },
    {
      year: "2024+",
      title: "AI Integration Era",
      description: "Pioneered the fusion of LLMs and generative AI with high-precision enterprise software design."
    }
  ];

  return (
    <div className="space-y-0 pb-20">
      {/* Hero Section */}
      <header className="relative pt-16 pb-24 md:pt-24 md:pb-32 bg-gradient-to-b from-surface via-background to-background overflow-hidden">
        <div className="max-w-container-max mx-auto px-6 md:px-margin-desktop">
          <div className="max-w-3xl space-y-6">
            <span className="text-xs font-bold text-secondary uppercase tracking-widest bg-surface-container-high px-4 py-1.5 rounded-full inline-block">
              OUR STORY & PHILOSOPHY
            </span>
            <h1 className="text-4xl md:text-6xl font-extrabold text-primary leading-tight">
              The Narrative Behind Our <span className="text-secondary italic">Innovation.</span>
            </h1>
            <p className="text-lg md:text-xl text-on-surface-variant leading-relaxed">
              We don&apos;t just build software. We architect digital legacies. Discover the story of Techfolio, where precision engineering meets high-end craftsmanship.
            </p>
          </div>
        </div>
      </header>

      {/* Mission & Vision Cards */}
      <section className="py-16 bg-background">
        <div className="max-w-container-max mx-auto px-6 md:px-margin-desktop grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-surface-container-lowest p-8 md:p-12 rounded-card border border-outline-variant/20 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-14 h-14 rounded-2xl bg-secondary/10 text-secondary flex items-center justify-center mb-6">
              <span className="material-symbols-outlined text-3xl">rocket_launch</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-primary mb-4">Our Mission</h2>
            <p className="text-on-surface-variant text-base leading-relaxed">
              To empower enterprise leaders and visionaries by translating complex technical challenges into seamless, premium digital experiences that define their industry&apos;s future.
            </p>
          </div>

          <div className="bg-primary text-on-primary p-8 md:p-12 rounded-card shadow-xl">
            <div className="w-14 h-14 rounded-2xl bg-white/10 text-secondary-fixed flex items-center justify-center mb-6">
              <span className="material-symbols-outlined text-3xl">visibility</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Our Vision</h2>
            <p className="text-neutral-300 text-base leading-relaxed">
              Setting the global benchmark for &quot;Architected Innovation,&quot; where every line of code is written with structural integrity, and every product is engineered for peak scalability.
            </p>
          </div>
        </div>
      </section>

      {/* Company Story & Legacy */}
      <section className="py-24 bg-surface-container-low border-y border-surface-container">
        <div className="max-w-container-max mx-auto px-6 md:px-margin-desktop grid grid-cols-12 gap-8 items-center">
          <div className="col-span-12 lg:col-span-6 space-y-6">
            <div className="w-12 h-1 bg-secondary"></div>
            <h2 className="text-3xl md:text-5xl font-extrabold text-primary">A Legacy Built on Precision</h2>
            <p className="text-on-surface-variant text-base md:text-lg leading-relaxed">
              Founded in 2018, Techfolio emerged from a simple observation: the digital world was growing crowded, but often lacked true engineering craftsmanship. We sought to bring the principles of classical architecture to the fast-paced world of software development.
            </p>
            <p className="text-on-surface-variant text-base leading-relaxed">
              From our first studio to our current multi-hub global presence, we maintain an obsessive focus on structural integrity within our codebases and spatial harmony within our user interfaces.
            </p>
          </div>

          <div className="col-span-12 lg:col-span-6">
            <div className="bg-surface-container-lowest p-8 rounded-card border border-outline-variant/30 shadow-lg space-y-6">
              <h3 className="text-xl font-bold text-primary">Techfolio Core Values</h3>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <span className="w-8 h-8 rounded-full bg-secondary/10 text-secondary font-bold flex items-center justify-center shrink-0">1</span>
                  <div>
                    <h4 className="font-bold text-primary text-base">Uncompromising Integrity</h4>
                    <p className="text-xs text-on-surface-variant">Clean, maintainable code without hidden tech debt or shortcuts.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <span className="w-8 h-8 rounded-full bg-secondary/10 text-secondary font-bold flex items-center justify-center shrink-0">2</span>
                  <div>
                    <h4 className="font-bold text-primary text-base">Product-as-Art Ethos</h4>
                    <p className="text-xs text-on-surface-variant">Interfaces designed with intent, spatial balance, and fluid interactions.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <span className="w-8 h-8 rounded-full bg-secondary/10 text-secondary font-bold flex items-center justify-center shrink-0">3</span>
                  <div>
                    <h4 className="font-bold text-primary text-base">Client-Centric Transparency</h4>
                    <p className="text-xs text-on-surface-variant">Direct communication, continuous delivery, and full code ownership.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Evolution Timeline */}
      {/* <section className="py-24 bg-background">
        <div className="max-w-container-max mx-auto px-6 md:px-margin-desktop space-y-16">
          <div className="text-center space-y-3">
            <span className="text-xs font-bold text-secondary uppercase tracking-widest">MILESTONES</span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-primary">Evolution Timeline</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {milestones.map((item, index) => (
              <div key={index} className="bg-surface-container-low p-8 rounded-card border border-surface-container relative space-y-4">
                <span className="text-3xl font-black text-secondary">{item.year}</span>
                <h3 className="text-xl font-bold text-primary">{item.title}</h3>
                <p className="text-xs text-on-surface-variant leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section> */}

      {/* Leadership Showcase */}
      <section className="py-24 bg-surface-container-low border-t border-surface-container">
        <div className="max-w-container-max mx-auto px-6 md:px-margin-desktop space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-bold text-secondary uppercase tracking-widest">LEADERSHIP</span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-primary">The Minds Shaping Innovation</h2>
            <p className="text-on-surface-variant text-sm md:text-base">
              Our engineering leaders bring decades of hands-on experience from high-growth tech companies and enterprise software labs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {leadership.map((member, idx) => (
              <div key={idx} className="bg-surface-container-lowest p-8 rounded-card border border-outline-variant/20 space-y-4 shadow-sm hover:shadow-md transition-shadow">
                <div className="w-16 h-16 rounded-2xl bg-secondary/10 text-secondary flex items-center justify-center">
                  <span className="material-symbols-outlined text-3xl">{member.icon}</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-primary">{member.name}</h3>
                  <span className="text-xs font-bold text-secondary uppercase tracking-wider">{member.role}</span>
                </div>
                <p className="text-xs text-on-surface-variant leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="pt-20">
        <div className="max-w-container-max mx-auto px-6 md:px-margin-desktop">
          <div className="bg-primary text-white p-10 md:p-16 rounded-card text-center space-y-6">
            <h2 className="text-3xl md:text-5xl font-extrabold">Ready to Collaborate with Techfolio?</h2>
            <p className="text-neutral-400 text-base md:text-lg max-w-xl mx-auto">
              Whether you need to launch a new product or scale existing enterprise architecture, our team is ready.
            </p>
            <div className="pt-2">
              <Link
                href="/#contact"
                className="bg-secondary hover:bg-blue-600 text-white font-bold text-sm px-8 py-4 rounded-full transition-all inline-block shadow-lg"
              >
                Contact Our Engineering Team
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
