import React, { useState } from "react";
import Head from "next/head";
import { 
  Code2, Laptop, BarChart3, Database, Terminal, 
  Sparkles, Check, ChevronRight, X, ArrowUpRight, Award, Zap
} from "lucide-react";

export default function Portfolio() {
  const [selectedFilter, setSelectedFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);

  const filters = ["All", "Web", "Mobile", "Data", "SEO"];

  const projects = [
    {
      id: "zenith",
      category: "Web",
      client: "Zenith Hubs",
      title: "React Web & Custom Client Portal",
      preview: "High-performance dashboard scaling internal administration workflow operations.",
      techStack: ["Next.js", "React Server Components", "Tailwind CSS", "Node.js", "PostgreSQL"],
      metrics: [
        { label: "Lighthouse Score", value: "98/100" },
        { label: "Page Load Time", value: "0.8s" },
        { label: "Admin Speedup", value: "4.2x" }
      ],
      description: "Zenith Hubs requested a custom client administration portal to manage user data, file storage, and order tracking. We engineered a robust Next.js application leveraging SSR and custom database queries.",
      strategy: "We configured PostgreSQL queries with index matching, resulting in latency reductions. Added secure OAuth login flows with automatic JWT expiration cycles, and styled using custom glassy tailwind components.",
      outcome: "The platform scaled seamlessly to handle concurrent admin accounts, dropping page load latency from 4.8s to 0.8s, scoring 98 on PageSpeed audits."
    },
    {
      id: "retailveda",
      category: "Data",
      client: "RetailVeda",
      title: "Real-Time Sales Power BI Dashboard",
      preview: "Dynamic business intelligence reporting and warehouse database sync pipelines.",
      techStack: ["Power BI", "SQL Server", "DAX Metrics", "ETL Pipelines", "Shopify API"],
      metrics: [
        { label: "ETL Refreshes", value: "Hourly" },
        { label: "Custom Metrics", value: "24+" },
        { label: "Inventory Error", value: "0%" }
      ],
      description: "RetailVeda had inventory sheets scattered across Shopify, spreadsheets, and SQL databases, causing stock reporting errors and delayed updates.",
      strategy: "We built an automated data pipeline using Python ETL scripts. The scripts extract inventory statistics every hour, cleanse the logs, and store them in a secure SQL server. Integrated custom DAX measures for real-time reporting.",
      outcome: "Managers can now toggle weekly inventories instantly. Database update lag dropped from 48 hours to less than 60 minutes, removing stock reporting discrepancies completely."
    },
    {
      id: "edunation",
      category: "Mobile",
      client: "EduNation",
      title: "Cross-Platform Exam Application",
      preview: "React Native application featuring secure offline caching and push networks.",
      techStack: ["React Native", "SQLite", "Firebase Cloud Messages", "Express API"],
      metrics: [
        { label: "Exam Caching", value: "SQLite" },
        { label: "Push Delivery", value: "<1.2s" },
        { label: "Server Load Reduction", value: "35%" }
      ],
      description: "EduNation needed a mobile app that allows students to download exam worksheets and complete them offline during poor network conditions.",
      strategy: "We built a React Native app utilizing SQLite local storage. The system downloads active worksheets when online, locks the workspace during testing, caches answers locally, and syncs responses securely once connection returns.",
      outcome: "Launched successfully on Google Play and Apple App Store, handling 50k+ active student sessions and reducing concurrent database server load spike overhead by 35%."
    },
    {
      id: "lunarcorp",
      category: "Data",
      client: "LunarCorp Support AI",
      title: "LangChain Support Assistant",
      preview: "AI assistant leveraging vector semantic search for documentation queries.",
      techStack: ["Python", "LangChain", "OpenAI API", "Pinecone Vector DB"],
      metrics: [
        { label: "Query Resolution", value: "92%" },
        { label: "Response Latency", value: "<400ms" },
        { label: "Daily Queries", value: "5,000+" }
      ],
      description: "LunarCorp faced support backlogs with customer queries regarding custom software blueprints.",
      strategy: "We configured a custom support agent pipeline. The documentation database was vectorized and loaded into Pinecone. A LangChain orchestrator retrieves matching semantic data and prompts OpenAI for responses.",
      outcome: "The RAG support system successfully resolved 92% of incoming baseline questions without manual support intervention, responding to queries in under 400ms."
    },
    {
      id: "tradelink",
      category: "SEO",
      client: "Moradabad Trade Link",
      title: "Technical SEO & Keyword Ranking",
      preview: "Local business directory citation engineering and site speed ranking audit.",
      techStack: ["Google Search Console", "JSON-LD Schemas", "Technical Audit", "Core Web Vitals"],
      metrics: [
        { label: "Organic Clicks", value: "+240%" },
        { label: "GMB Interactions", value: "+45%" },
        { label: "Index Latency", value: "24h Sync" }
      ],
      description: "Moradabad Trade Link's regional B2B directory suffered from index penalties due to slow scripts and missing structured schemas.",
      strategy: "We performed a complete technical audit, stripping bloated legacy scripts and writing clean JSON-LD structured schemas for local search index. Configured automatic sitemap generation for Search Console.",
      outcome: "Search impressions saw a massive rise, leading to a 240% month-over-month spike in organic traffic. Target search phrases now rank in Google's Top 3 spots."
    }
  ];

  const filteredProjects = selectedFilter === "All"
    ? projects
    : projects.filter(p => p.category === selectedFilter);

  return (
    <>
      <Head>
        <title>Portfolio | ByteNLearn IT Solutions</title>
        <meta name="description" content="Explore ByteNLearn's case studies and successful IT sprints including React web portals, Power BI dashboards, and AI tools." />
      </Head>

      <section className="relative z-10 max-w-6xl mx-auto px-6 py-12 md:py-20">
        
        {/* Header Block */}
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-12">
          <div className="flex items-center gap-3">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-orange" />
            <span className="text-xs uppercase tracking-widest font-semibold text-white/90">Our Work</span>
          </div>
          <h1 className="mt-5 text-4xl md:text-6xl font-semibold tracking-tight uppercase leading-none">
            Featured <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-teal to-brand-orange">Sprints.</span>
          </h1>
          <p className="mt-6 text-white/60 text-sm md:text-base leading-relaxed font-light">
            Review the real-world products engineered by our studio. We deliver speed, structured analytics, and automated growth.
          </p>
        </div>

        {/* Filter Bar */}
        <div className="flex justify-center gap-2 md:gap-3 flex-wrap mb-12">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setSelectedFilter(filter)}
              className={`px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all border cursor-pointer ${
                selectedFilter === filter 
                  ? "bg-white text-black border-white" 
                  : "bg-white/5 text-white/70 border-white/10 hover:bg-white/15"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <div 
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="liquid-glass rounded-3xl p-6 border border-white/10 hover:border-brand-teal/40 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between min-h-[300px] cursor-pointer group"
            >
              <div>
                <div className="flex justify-between items-center pb-4 border-b border-white/5 mb-5">
                  <span className="text-[9px] uppercase font-bold tracking-widest text-brand-teal">{project.client}</span>
                  <span className="px-2 py-0.5 rounded text-[8px] font-bold uppercase tracking-wider bg-white/5 border border-white/10 text-white/60">
                    {project.category}
                  </span>
                </div>
                <h3 className="text-base font-bold text-white group-hover:text-brand-teal transition-colors leading-snug">
                  {project.title}
                </h3>
                <p className="text-xs text-white/50 leading-relaxed font-light mt-3">
                  {project.preview}
                </p>
              </div>

              {/* Mini Metrics display */}
              <div className="mt-6 pt-5 border-t border-white/5 flex justify-between items-center">
                <div className="flex gap-4">
                  {project.metrics.slice(0, 2).map((m, idx) => (
                    <div key={idx}>
                      <div className="text-xs font-bold text-white leading-none">{m.value}</div>
                      <div className="text-[8px] uppercase tracking-wider text-white/40 mt-1 font-semibold">{m.label}</div>
                    </div>
                  ))}
                </div>
                <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-white/60 group-hover:bg-brand-teal group-hover:text-black transition-colors shrink-0">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Detailed Case Study Modal */}
        {selectedProject && (
          <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
            <div className="w-full max-w-2xl bg-[#0e1014]/95 border border-white/15 rounded-3xl p-6 md:p-8 shadow-2xl relative my-8 max-h-[90vh] overflow-y-auto">
              
              {/* Close Button */}
              <button 
                onClick={() => setSelectedProject(null)}
                className="absolute top-5 right-5 text-white/40 hover:text-white cursor-pointer w-8 h-8 rounded-full bg-white/5 flex items-center justify-center transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Client & Title Header */}
              <div className="pb-5 border-b border-white/5 mb-6 pr-8">
                <span className="text-[10px] uppercase font-bold tracking-widest text-brand-teal">{selectedProject.client}</span>
                <h2 className="text-xl md:text-2xl font-bold text-white mt-1.5 leading-snug">
                  {selectedProject.title}
                </h2>
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {selectedProject.techStack.map((tech) => (
                    <span key={tech} className="text-[9px] uppercase tracking-widest font-mono text-white/65 px-2 py-0.5 rounded bg-white/5 border border-white/10">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Metrics Highlights Cards */}
              <div className="grid grid-cols-3 gap-4 mb-8">
                {selectedProject.metrics.map((m, idx) => (
                  <div key={idx} className="liquid-glass rounded-xl p-3 border border-white/5 flex flex-col items-center text-center">
                    <span className="text-sm md:text-base font-bold text-brand-orange leading-none">{m.value}</span>
                    <span className="text-[8px] uppercase tracking-wider text-white/40 mt-1.5 font-bold">{m.label}</span>
                  </div>
                ))}
              </div>

              {/* Case Study Details Text */}
              <div className="flex flex-col gap-6 text-xs md:text-sm text-white/70 leading-relaxed font-light">
                <div>
                  <h4 className="text-[10px] uppercase tracking-widest text-white/40 font-bold mb-2 flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5 text-brand-teal" />
                    <span>The Challenge</span>
                  </h4>
                  <p>{selectedProject.description}</p>
                </div>

                <div>
                  <h4 className="text-[10px] uppercase tracking-widest text-white/40 font-bold mb-2 flex items-center gap-1.5">
                    <Code2 className="w-3.5 h-3.5 text-brand-teal" />
                    <span>ByteNLearn Strategy</span>
                  </h4>
                  <p>{selectedProject.strategy}</p>
                </div>

                <div className="pb-2">
                  <h4 className="text-[10px] uppercase tracking-widest text-white/40 font-bold mb-2 flex items-center gap-1.5">
                    <Award className="w-3.5 h-3.5 text-brand-orange" />
                    <span>Business Outcome</span>
                  </h4>
                  <p className="text-white/90 font-medium">{selectedProject.outcome}</p>
                </div>
              </div>

              {/* CTA button inside Modal */}
              <div className="mt-8 pt-6 border-t border-white/5 flex justify-end gap-3">
                <button 
                  onClick={() => setSelectedProject(null)}
                  className="px-5 py-2.5 rounded-full text-xs font-semibold bg-white/5 border border-white/10 hover:bg-white/10 text-white transition-colors cursor-pointer"
                >
                  Close Blueprint
                </button>
                <a 
                  href="/contact"
                  className="px-5 py-2.5 rounded-full text-xs font-bold bg-white hover:bg-white/90 text-black transition-colors flex items-center gap-1"
                >
                  <span>Build Similar Product</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>

            </div>
          </div>
        )}

      </section>
    </>
  );
}
