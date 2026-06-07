import React, { useState } from "react";
import Head from "next/head";
import Link from "next/link";
import { 
  Code2, Laptop, BarChart3, Database, Terminal, 
  Sparkles, Check, ChevronRight, Server, Cpu, RefreshCw, Layers
} from "lucide-react";
import { motion } from "motion/react";

const CTAButton = ({ label = "Contact Us", href = "/contact" }) => (
  <Link 
    href={href} 
    className="group relative inline-flex items-center justify-center gap-2 rounded-full text-black font-semibold text-xs px-6 py-3 overflow-hidden transition-all duration-300 active:scale-[0.98] pointer-events-auto"
  >
    <span className="absolute inset-0 w-full h-full bg-white group-hover:opacity-0 transition-opacity duration-300" />
    <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-brand-teal via-brand-orange to-brand-teal bg-[size:200%_auto] opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-out group-hover:animate-shiny" />
    <span className="relative z-10 flex items-center justify-center gap-2 text-black group-hover:text-white transition-colors duration-300">
      <Sparkles className="w-4 h-4 fill-current" />
      <span>{label}</span>
      <ChevronRight className="w-4 h-4 transition-all duration-300 group-hover:translate-x-[2px]" />
    </span>
  </Link>
);

export default function Services() {
  const [selectedService, setSelectedService] = useState(0);

  const services = [
    {
      id: 0,
      title: "Web Development",
      eyebrow: "Next.js & React Core",
      color: "#14b8a6", // teal
      icon: Code2,
      tagline: "High-performance web portals and corporate platforms designed for modern scale.",
      techStack: ["Next.js 14/15", "React", "Tailwind CSS v4", "Node.js", "GraphQL", "PostgreSQL"],
      features: [
        "Server-Side Rendering (SSR) & Static Site Generation (SSG) for instant loads",
        "Headless CMS integration (Sanity, Strapi, Contentful)",
        "Premium fluid framer-motion micro-interactions",
        "Headless E-commerce workflows (Shopify custom checkouts)",
        "Zero-trust security headers & database security indexing"
      ],
      architectureTitle: "Next.js Edge Deployment Blueprint",
      architectureData: {
        nodes: [
          { name: "Client Request", status: "200 OK", desc: "User triggers route navigation" },
          { name: "Edge Middleware", status: "Active", desc: "Auth token checks & GEO routing" },
          { name: "React Server Components", status: "Rendering", desc: "Prefetch data directly from DB" },
          { name: "Redis Cache Layer", status: "Hit (92%)", desc: "Ultra-fast document retrieval" },
          { name: "PostgreSQL Database", status: "Healthy", desc: "Relational query execution (<15ms)" }
        ]
      }
    },
    {
      id: 1,
      title: "App Development",
      eyebrow: "iOS & Android Solutions",
      color: "#f97316", // orange
      icon: Laptop,
      tagline: "Cross-platform mobile applications that feel native, responsive, and lightweight.",
      techStack: ["React Native", "Flutter", "Swift & Swift UI", "Kotlin", "SQLite", "Firebase"],
      features: [
        "Single-codebase cross-platform deployment for iOS & Android",
        "Offline-first local SQL database synchronization",
        "APNS and Firebase Cloud Messaging (FCM) push notification setups",
        "Native bridge integrations (Biometrics, Camera, Bluetooth)",
        "App Store & Google Play Console release management"
      ],
      architectureTitle: "Mobile Sync & Offline Architecture",
      architectureData: {
        nodes: [
          { name: "Mobile View Layer", status: "Rendered", desc: "React Native UI thread at 60 FPS" },
          { name: "Local SQLite DB", status: "Synced", desc: "Local cache repository for offline access" },
          { name: "Sync Manager Pipeline", status: "Idle", desc: "Triggers sync when connection returns" },
          { name: "REST/GraphQL Gate", status: "Active", desc: "API payload encryption & authorization" },
          { name: "Backend DB Store", status: "Updated", desc: "Centralized cloud database sync" }
        ]
      }
    },
    {
      id: 2,
      title: "Data Science & AI",
      eyebrow: "Machine Learning & LLMs",
      color: "#a855f7", // purple
      icon: Cpu,
      tagline: "Custom generative AI agents and predictive analytics pipelines embedded into your apps.",
      techStack: ["Python", "PyTorch", "LangChain", "OpenAI API", "Pinecone Vector DB", "Pandas"],
      features: [
        "Retrieval-Augmented Generation (RAG) for internal company documentation",
        "Custom LangChain AI agent workflows for customer support automation",
        "Predictive statistical forecasting models (Sales, Inventory, Pricing)",
        "ETL automated scraping and database structuring script tools",
        "Natural Language Processing (NLP) text classifying engines"
      ],
      architectureTitle: "LLM RAG Vector Pipeline",
      architectureData: {
        nodes: [
          { name: "User Input Query", status: "Ingested", desc: "Natural language query received" },
          { name: "Embedding Pipeline", status: "Vectorized", desc: "Text converted to 1536-dim embedding" },
          { name: "Pinecone DB Query", status: "Match Found", desc: "Semantic retrieval of reference docs" },
          { name: "LLM Context Ingest", status: "Constructed", desc: "Combines prompt with fetched documentation" },
          { name: "AI Agent Output", status: "Resolved", desc: "Response streamed back in <400ms" }
        ]
      }
    },
    {
      id: 3,
      title: "Power BI & Analytics",
      eyebrow: "Enterprise Dashboards",
      color: "#f59e0b", // yellow
      icon: BarChart3,
      tagline: "Turn complex spreadsheet datasets into live, interactive business intelligence.",
      techStack: ["Power BI Desktop", "DAX Formulas", "SQL Server", "ETL Pipelines", "Excel", "REST APIs"],
      features: [
        "Interactive cross-filtering dashboards for inventory, sales, and finances",
        "Optimized DAX query expressions for automated calculated columns",
        "Incremental automated dataset refreshes via Power BI Gateway",
        "Multi-source data pipelines (Excel + CRM + ERP + SQL database)",
        "Automated scheduled email reports & PDF statistics delivery"
      ],
      architectureTitle: "Data ETL Warehouse Sync",
      architectureData: {
        nodes: [
          { name: "Source Connectors", status: "Connected", desc: "Shopify API, PostgreSQL & ERP logs" },
          { name: "Python ETL Scripts", status: "Executed", desc: "Data cleaning, deduplication & formatting" },
          { name: "SQL Data Warehouse", status: "Refreshed", desc: "Structured tables compiled by hour" },
          { name: "Power BI Gateway", status: "Gateway Open", desc: "Pushes structured tables to cloud workspace" },
          { name: "Interactive Report", status: "Live", desc: "DAX visuals load in executive workspace" }
        ]
      }
    },
    {
      id: 4,
      title: "SEO & Growth",
      eyebrow: "Search Index Scaling",
      color: "#ef4444", // red
      icon: Terminal,
      tagline: "Engineering growth engines to scale organic search impressions and ranking.",
      techStack: ["Google Search Console", "Google Analytics 4", "Schema markup", "Sitemap generator", "SEO auditing"],
      features: [
        "JSON-LD structured schema script implementation for search results",
        "PageSpeed optimizations to pass Core Web Vitals audits",
        "Google Business Profile citation networks & Local SEO directory listings",
        "Keyword research tracking and content structure layouts",
        "Technical crawls to find and resolve broken links and 404 indexing errors"
      ],
      architectureTitle: "Search Ranking Pipeline",
      architectureData: {
        nodes: [
          { name: "Technical SEO Audit", status: "Completed", desc: "Page layout, scripts & schemas checked" },
          { name: "JSON-LD Scripts", status: "Indexed", desc: "Structured breadcrumbs & product schemas live" },
          { name: "XML Sitemap Scaler", status: "Regenerated", desc: "Instant sitemap updates sent to Googlebot" },
          { name: "Rankings Crawler", status: "Active Monitor", desc: "Daily monitoring of key target searches" },
          { name: "Traffic GA4 Logs", status: "Spiking (+45%)", desc: "Visitor clicks, session duration & conversion metrics" }
        ]
      }
    }
  ];

  const currentService = services[selectedService];
  const IconComponent = currentService.icon;

  return (
    <>
      <Head>
        <title>Our Services | ByteNLearn IT Solutions</title>
        <meta name="description" content="Explore the deep technical services offered by ByteNLearn: Web Development, App Development, Data Science, Power BI dashboards, and growth SEO." />
      </Head>

      <section className="relative z-10 max-w-6xl mx-auto px-6 py-12 md:py-20">
        
        {/* Header Block */}
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-16">
          <div className="flex items-center gap-3">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-teal" />
            <span className="text-xs uppercase tracking-widest font-semibold text-white/90">Our Capabilities</span>
          </div>
          <h1 className="mt-5 text-4xl md:text-6xl font-semibold tracking-tight uppercase leading-none">
            Deep Technical <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-teal to-brand-orange">Expertise.</span>
          </h1>
          <p className="mt-6 text-white/60 text-sm md:text-base leading-relaxed font-light">
            ByteNLearn builds bespoke IT architectures. We merge robust engineering, statistical modeling, and growth engines to elevate businesses.
          </p>
        </div>

        {/* Dynamic Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Service Selection Tabs */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            {services.map((service, idx) => {
              const ServiceIcon = service.icon;
              const isActive = selectedService === idx;
              return (
                <div 
                  key={service.id}
                  onClick={() => setSelectedService(idx)}
                  className={`liquid-glass rounded-2xl p-5 cursor-pointer transition-all border-l-2 ${
                    isActive 
                      ? "bg-white/[0.04]" 
                      : "hover:bg-white/[0.01]"
                  }`}
                  style={{ borderLeftColor: service.color }}
                >
                  <div className="flex items-center gap-4">
                    <div 
                      className="w-10 h-10 rounded-xl flex items-center justify-center transition-all"
                      style={{ 
                        backgroundColor: isActive ? `${service.color}15` : "rgba(255,255,255,0.03)",
                        color: service.color
                      }}
                    >
                      <ServiceIcon className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-bold tracking-widest text-white/50">{service.eyebrow}</span>
                      <h3 className="text-sm font-semibold text-white mt-0.5">{service.title}</h3>
                    </div>
                    <ChevronRight className={`ml-auto w-4 h-4 text-white/40 transition-transform ${
                      isActive ? "translate-x-1 text-white" : ""
                    }`} />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: Dynamic Technical Sandbox */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="liquid-glass rounded-3xl p-6 md:p-8 border border-white/10 flex flex-col gap-6">
              
              {/* Header Title inside panel */}
              <div className="flex items-start justify-between border-b border-white/5 pb-5">
                <div>
                  <span className="text-[9px] uppercase tracking-widest font-bold text-white/40">Capability Detail</span>
                  <h2 className="text-xl font-bold text-white mt-1 flex items-center gap-2">
                    <IconComponent className="w-5 h-5" style={{ color: currentService.color }} />
                    <span>{currentService.title}</span>
                  </h2>
                </div>
                <span className="px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider bg-white/5 border border-white/10" style={{ color: currentService.color }}>
                  {currentService.eyebrow}
                </span>
              </div>

              {/* Tagline */}
              <p className="text-sm text-white/80 leading-relaxed font-light">
                {currentService.tagline}
              </p>

              {/* Stack Section */}
              <div>
                <span className="text-[10px] uppercase tracking-widest text-white/40 font-bold block mb-3">Target Tech Stack</span>
                <div className="flex flex-wrap gap-2">
                  {currentService.techStack.map((tech) => (
                    <span key={tech} className="text-xs text-white/80 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 font-semibold font-mono">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Core Features list */}
              <div>
                <span className="text-[10px] uppercase tracking-widest text-white/40 font-bold block mb-3">Feature Checklist</span>
                <ul className="flex flex-col gap-2.5">
                  {currentService.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-xs text-white/70 leading-relaxed">
                      <span className="w-4 h-4 rounded-full bg-brand-teal/10 flex items-center justify-center shrink-0 mt-0.5 border border-brand-teal/20">
                        <Check className="w-2.5 h-2.5 text-brand-teal" />
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

             

            </div>
          </div>

        </div>

      </section>

      {/* CALL TO ACTION */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 py-16 md:py-24 border-t border-white/5">
        <div className="liquid-glass relative overflow-hidden rounded-3xl px-8 py-16 text-center border border-white/10">
          <div 
            className="absolute inset-0 pointer-events-none opacity-25" 
            style={{
              backgroundImage: "radial-gradient(500px circle at 50% 0%, rgba(20, 184, 166, 0.15), transparent 70%)"
            }}
          />

          <h2 className="font-heading text-3xl md:text-5xl font-semibold tracking-tight uppercase">
            Let's start your <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-teal to-brand-orange">custom sprint.</span>
          </h2>

          <p className="mt-6 text-white/60 max-w-sm mx-auto text-xs md:text-sm leading-relaxed font-light">
            Skip the legacy agency scoping loops. Tell us what you want to build and let's configure a live staging build.
          </p>

          <div className="mt-8">
            <CTAButton label="Book a Blueprint Call" href="/contact" />
          </div>
        </div>
      </section>
    </>
  );
}
