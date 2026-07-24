import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Services | Techfolio - End-to-End Digital Engineering & AI Solutions",
  description: "Explore Techfolio's enterprise software capabilities including modern web development, mobile apps, custom cloud architectures, and AI integrations.",
};

export default function ServicesPage() {
  const services = [
    {
      title: "Web Development",
      category: "Frontend & Full-Stack",
      icon: "language",
      badge: "React & Next.js",
      description: "High-performance web applications built with scalable architectures, sub-second load times, and fluid user interactions.",
      features: ["Next.js 16 App Router", "Server-Side Rendering (SSR)", "Headless CMS & Commerce", "Core Web Vitals Optimization"]
    },
    {
      title: "Mobile App Development",
      category: "iOS & Android",
      icon: "smartphone",
      badge: "Native & Cross-Platform",
      description: "Fluid iOS and Android experiences that leverage native hardware capabilities to deliver seamless mobile user journeys.",
      features: ["React Native & Flutter", "Offline-First Sync", "Biometric Authentication", "Push Notifications Engine"]
    },
    {
      title: "Custom Software Engineering",
      category: "Enterprise Backend",
      icon: "terminal",
      badge: "High Concurrency",
      description: "Robust back-end microservices and APIs engineered for peak stability, data integrity, and multi-tenant scalability.",
      features: ["REST & GraphQL APIs", "Distributed Microservices", "PostgreSQL & Redis Caching", "Event-Driven Architecture"]
    },
    {
      title: "UI/UX & Product Design",
      category: "Product-as-Art",
      icon: "layers",
      badge: "Design Systems",
      description: "Intuitive product design that combines spatial harmony, dark/light theme tokens, micro-interactions, and accessibility.",
      features: ["Design System Libraries", "Interactive Prototypes", "User Testing & Analytics", "Figma Token Architecture"]
    },
    {
      title: "Cloud & DevOps Architecture",
      category: "Infrastructure",
      icon: "cloud",
      badge: "AWS / GCP / Azure",
      description: "Elastic, secure infrastructure designed to handle global traffic spikes with automated CI/CD deployment pipelines.",
      features: ["Terraform & Infrastructure-as-Code", "Kubernetes Orchestration", "Auto-Scaling Clusters", "Zero-Downtime Deployments"]
    },
    {
      title: "AI & Machine Learning",
      category: "Intelligent Systems",
      icon: "psychology",
      badge: "LLM & Vector DBs",
      description: "Embedding custom generative AI workflows, RAG pipelines, and predictive machine learning models into enterprise software.",
      features: ["OpenAI & Anthropic API Pipelines", "Vector Databases (Pinecone /pgvector)", "Predictive Analytics", "Custom Fine-Tuning"]
    }
  ];

  const engagementModels = [
    {
      title: "Dedicated Engineering Team",
      subtitle: "Full squad embedded into your organization",
      description: "A complete cross-functional team (Architects, Frontend, Backend, QA) working exclusively on your product backlog.",
      features: ["Flexible monthly commitment", "Direct Slack & Jira integration", "Scalable team size"]
    },
    {
      title: "Fixed Scope Project",
      subtitle: "Defined deliverables & firm timeline",
      description: "Ideal for well-defined MVPs or specific module builds with guaranteed budget predictability and sprint milestones.",
      features: ["Clear milestone breakdown", "Fixed price guarantee", "Strict quality assurance"]
    },
    {
      title: "Architecture Advisory",
      subtitle: "Principal architect strategic review",
      description: "High-level code reviews, cloud cost optimizations, security audits, and technology stack modernization strategies.",
      features: ["Codebase security audit", "Cloud cost reduction plan", "CTO advisory retainer"]
    }
  ];

  return (
    <div className="space-y-0 pb-20">
      {/* Hero Section */}
      <header className="relative pt-16 pb-24 md:pt-24 md:pb-32 bg-gradient-to-b from-surface via-background to-background text-center overflow-hidden">
        <div className="max-w-container-max mx-auto px-6 md:px-margin-desktop">
          <div className="max-w-4xl mx-auto space-y-6">
            <span className="text-xs font-bold text-secondary uppercase tracking-widest bg-surface-container-high px-4 py-1.5 rounded-full inline-block">
              ARCHITECTED CAPABILITIES
            </span>
            <h1 className="text-4xl md:text-6xl font-extrabold text-primary leading-tight">
              Transforming Ideas into <span className="text-secondary italic">Digital Reality.</span>
            </h1>
            <p className="text-lg md:text-xl text-on-surface-variant max-w-2xl mx-auto leading-relaxed">
              We craft precision-engineered software solutions for enterprise leaders and high-growth startups who demand digital craftsmanship.
            </p>
          </div>
        </div>
      </header>

      {/* Services Grid */}
      <section className="py-16 bg-background">
        <div className="max-w-container-max mx-auto px-6 md:px-margin-desktop space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((srv, idx) => (
              <div key={idx} className="bg-surface-container-lowest p-8 rounded-card border border-outline-variant/20 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex justify-between items-start">
                    <div className="w-14 h-14 rounded-2xl bg-secondary/10 text-secondary flex items-center justify-center">
                      <span className="material-symbols-outlined text-3xl">{srv.icon}</span>
                    </div>
                    <span className="text-[10px] font-bold text-secondary bg-surface-container px-3 py-1 rounded-full uppercase">
                      {srv.badge}
                    </span>
                  </div>

                  <div>
                    <span className="text-xs text-on-surface-variant font-semibold uppercase">{srv.category}</span>
                    <h3 className="text-2xl font-bold text-primary mt-1">{srv.title}</h3>
                  </div>

                  <p className="text-xs text-on-surface-variant leading-relaxed">{srv.description}</p>
                </div>

                <div className="space-y-3 pt-4 border-t border-surface-container">
                  <span className="text-xs font-bold text-primary uppercase">Core Deliverables:</span>
                  <ul className="space-y-1.5">
                    {srv.features.map((feat, fIdx) => (
                      <li key={fIdx} className="text-xs text-on-surface-variant flex items-center gap-2">
                        <span className="material-symbols-outlined text-secondary text-sm">check</span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Alternating Highlights */}
      <section className="py-24 bg-surface-container-low border-y border-surface-container">
        <div className="max-w-container-max mx-auto px-6 md:px-margin-desktop space-y-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <span className="text-xs font-bold text-secondary uppercase tracking-widest">ENGINEERING EXCELLENCE</span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-primary">Built for Maximum Performance & Concurrency</h2>
              <p className="text-on-surface-variant text-base leading-relaxed">
                Our architectural priority is sub-second load times and high throughput. We optimize database queries, edge caching, and bundle assets to ensure your application performs effortlessly.
              </p>
              <div className="space-y-3 pt-2">
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-secondary text-white flex items-center justify-center text-xs">✓</div>
                  <span className="text-sm font-semibold text-primary">99.9% Core Web Vitals SLA Compliance</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-secondary text-white flex items-center justify-center text-xs">✓</div>
                  <span className="text-sm font-semibold text-primary">Edge-First Serverless & CDN Routing</span>
                </div>
              </div>
            </div>

            <div className="bg-primary text-white p-8 md:p-10 rounded-card space-y-4 shadow-xl">
              <span className="text-xs font-mono text-secondary-fixed">LIVE BENCHMARK METRICS</span>
              <div className="space-y-4">
                <div className="flex justify-between items-center text-sm">
                  <span>First Contentful Paint (FCP)</span>
                  <span className="text-emerald-400 font-bold font-mono">0.3s</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span>Time to Interactive (TTI)</span>
                  <span className="text-emerald-400 font-bold font-mono">0.7s</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span>Lighthouse Performance Score</span>
                  <span className="text-emerald-400 font-bold font-mono">100/100</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Engagement Models */}
      <section className="py-24 bg-background">
        <div className="max-w-container-max mx-auto px-6 md:px-margin-desktop space-y-16">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-bold text-secondary uppercase tracking-widest">ENGAGEMENT MODELS</span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-primary">Flexible Collaboration Frameworks</h2>
            <p className="text-on-surface-variant text-sm md:text-base">
              Choose the model that best fits your project stage, timeline, and internal resource requirements.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {engagementModels.map((model, idx) => (
              <div key={idx} className="bg-surface-container-lowest p-8 rounded-card border border-outline-variant/30 space-y-6 flex flex-col justify-between">
                <div className="space-y-4">
                  <h3 className="text-2xl font-bold text-primary">{model.title}</h3>
                  <p className="text-xs font-semibold text-secondary">{model.subtitle}</p>
                  <p className="text-xs text-on-surface-variant leading-relaxed">{model.description}</p>
                </div>

                <div className="space-y-2 pt-4 border-t border-surface-container">
                  {model.features.map((feat, fIdx) => (
                    <div key={fIdx} className="text-xs text-on-surface-variant flex items-center gap-2">
                      <span className="material-symbols-outlined text-secondary text-sm">check</span>
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="pt-10">
        <div className="max-w-container-max mx-auto px-6 md:px-margin-desktop">
          <div className="bg-secondary text-white p-10 md:p-16 rounded-card text-center space-y-6 shadow-2xl">
            <h2 className="text-3xl md:text-5xl font-extrabold">Ready to Elevate Your Digital Ecosystem?</h2>
            <p className="text-white/80 text-base md:text-lg max-w-xl mx-auto">
              Schedule a technical discovery call with our principal architects today.
            </p>
            <div>
              <Link
                href="/#contact"
                className="bg-white text-secondary font-bold text-sm px-8 py-4 rounded-full hover:scale-105 active:scale-95 transition-all inline-block shadow-lg"
              >
                Schedule Technical Discovery
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
