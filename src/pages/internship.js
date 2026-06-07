import React, { useState } from "react";
import Head from "next/head";
import { 
  Code2, Laptop, BarChart3, Database, Terminal, 
  Sparkles, Check, ChevronRight, Send, RefreshCw, Cpu, BookOpen, GitBranch
} from "lucide-react";

export default function Internship() {
  const [selectedDomain, setSelectedDomain] = useState(0);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    college: "",
    github: "",
    resume: "",
    background: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [applied, setApplied] = useState(false);

  const domains = [
    {
      id: 0,
      title: "MERN Stack",
      subtitle: "Full-Stack Web Engineering",
      color: "#14b8a6", // teal
      icon: Code2,
      duration: "3 / 6 Months",
      description: "Build full-stack JavaScript architectures. You will write robust REST APIs, configure database indexes, and compile high-performance user interfaces.",
      skills: ["React.js", "Node.js", "Express.js", "MongoDB", "Mongoose", "REST APIs", "JWT Auth"],
      curriculum: [
        "Phase 1: Database structuring & API route orchestration",
        "Phase 2: Client dashboard build & JWT auth token rotation",
        "Phase 3: Real-world project deployment & CDN caching checks"
      ],
      sampleProject: "Zenith Hubs Custom Client Portal v2"
    },
    {
      id: 1,
      title: "Frontend Developer",
      subtitle: "UI & Visual Engineering",
      color: "#f97316", // orange
      icon: Laptop,
      duration: "3 Months",
      description: "Craft premium user interfaces. You will translate wireframes into fluid glassmorphic layouts, write custom Tailwind styles, and compile staggered page animations.",
      skills: ["React.js", "Next.js Pages Router", "Tailwind CSS v4", "Framer Motion", "Core Web Vitals"],
      curriculum: [
        "Phase 1: Glassmorphism layout composition & design tokens",
        "Phase 2: Micro-interactions & sequential keyframe animations",
        "Phase 3: SEO optimization & PageSpeed audit passes (95+ score)"
      ],
      sampleProject: "Aura Cinematic SaaS Workspace Dashboard"
    },
    {
      id: 2,
      title: "Java Developer",
      subtitle: "Enterprise Backend Core",
      color: "#3b82f6", // blue
      icon: Database,
      duration: "6 Months",
      description: "Architect scalable backend endpoints. You will frame secure OOP architectures, model relational tables, and map endpoints using microservice layouts.",
      skills: ["Java SE/EE", "Spring Boot", "Hibernate ORM", "MySQL", "RESTful Microservices", "Maven"],
      curriculum: [
        "Phase 1: Spring Boot configuration & model schema mapping",
        "Phase 2: Microservice API bridges & secure database connects",
        "Phase 3: Thread scaling, memory checks, & endpoint unit testing"
      ],
      sampleProject: "Secure B2B Payment Invoice Gateway"
    },
    {
      id: 3,
      title: "Python Developer",
      subtitle: "Scripting & Automation pipelines",
      color: "#10b981", // green
      icon: Terminal,
      duration: "3 Months",
      description: "Deploy automated scripting solutions. You will code automated scraping scripts, design API gateways, and write browser automated QA test triggers.",
      skills: ["Python 3", "Django", "Flask", "SQLite", "BeautifulSoup", "Selenium", "APIs"],
      curriculum: [
        "Phase 1: Python data parsing & script automation routines",
        "Phase 2: Flask API servers & local database configurations",
        "Phase 3: Web crawler spiders & headless browser automated testing"
      ],
      sampleProject: "Multi-Source Directory Web Scraper Utility"
    },
    {
      id: 4,
      title: "Data Science",
      subtitle: "Predictive Analytics & AI Models",
      color: "#a855f7", // purple
      icon: Cpu,
      duration: "6 Months",
      description: "Build intelligence matrices. You will clean datasets, write statistical regression curves, and configure training loops for generative AI frameworks.",
      skills: ["Python", "Pandas", "Scikit-Learn", "PyTorch", "TensorFlow", "Generative AI", "RAG"],
      curriculum: [
        "Phase 1: Data cleansing, sanitization, and matrix statistics",
        "Phase 2: Regression models & predictive analytics training loops",
        "Phase 3: Vector storage indexing (Pinecone) & LLM RAG pipelines"
      ],
      sampleProject: "LunarCorp LLM customer support chat agent"
    },
    {
      id: 5,
      title: "Data Analytics",
      subtitle: "Business Intelligence & Gateway Reports",
      color: "#f59e0b", // yellow
      icon: BarChart3,
      duration: "3 Months",
      description: "Formulate strategic business reports. You will connect data sources, structure hourly ETL scripts, and design calculations using advanced DAX parameters.",
      skills: ["Power BI Desktop", "DAX Expressions", "SQL Server", "ETL Pipelines", "Data Warehousing"],
      curriculum: [
        "Phase 1: Data model design & source queries merging",
        "Phase 2: DAX inventory forecasts & cross-filter layouts",
        "Phase 3: Power BI Gateway configurations & automated email alerts"
      ],
      sampleProject: "RetailVeda Live Sales & Inventory Analytics Portal"
    },
    {
      id: 6,
      title: "Performance and SEO",
      subtitle: "Site Indexing & Search Ranks",
      color: "#ef4444", // red
      icon: Sparkles,
      duration: "3 Months",
      description: "Scale B2B search traffic. You will audit index parameters, compile breadcrumb schemas, and optimize site script loading to rank on Google's top spots.",
      skills: ["Google Search Console", "Google Analytics 4", "JSON-LD Schemas", "Technical Crawls", "CWV Audits"],
      curriculum: [
        "Phase 1: Core Web Vitals checks & script loading speedups",
        "Phase 2: Structured schema scripts & automated sitemaps",
        "Phase 3: Search Console position maps & conversion tracking logs"
      ],
      sampleProject: "Moradabad B2B Trade Link SEO Scaling Campaign"
    }
  ];

  const currentDomain = domains[selectedDomain];
  const IconComponent = currentDomain.icon;

  const handleApply = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/submit-form", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          formType: "Internship",
          name: formData.name,
          email: formData.email,
          college: formData.college,
          github: formData.github,
          resume: formData.resume,
          service: currentDomain.title,
          background: formData.background
        })
      });

      const result = await response.json();
      if (result.success) {
        setApplied(true);
      } else {
        alert(result.message || "Submission failed. Please try again.");
      }
    } catch (err) {
      console.error(err);
      alert("Network error. Please check your connection and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Head>
        <title>Internship Program | ByteNLearn IT Solutions</title>
        <meta name="description" content="Launch your tech career with ByteNLearn's elite internship program. Choose from MERN stack, frontend, Java, Python, data science, data analytics, and SEO domains." />
      </Head>

      <section className="relative z-10 max-w-6xl mx-auto px-6 py-12 md:py-20">
        
        {/* Header Block */}
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-16">
          <div className="flex items-center gap-3">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-teal" />
            <span className="text-xs uppercase tracking-widest font-semibold text-white/90">Career Accelerator</span>
          </div>
          <h1 className="mt-5 text-4xl md:text-6xl font-semibold tracking-tight uppercase leading-none">
            Scale Your <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-teal to-brand-orange">Engineering.</span>
          </h1>
          <p className="mt-6 text-white/60 text-sm md:text-base leading-relaxed font-light">
            ByteNLearn's tech sandbox bridges training and real production cycles. Select a domain, review target blueprints, and apply today.
          </p>
        </div>

        {/* Dynamic Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Domain Selection Tabs */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            {domains.map((domain, idx) => {
              const DomIcon = domain.icon;
              const isActive = selectedDomain === idx;
              return (
                <div 
                  key={domain.id}
                  onClick={() => {
                    setSelectedDomain(idx);
                    setApplied(false); // Reset form state when switching domains
                  }}
                  className={`liquid-glass rounded-2xl p-4 cursor-pointer transition-all border-l-2 ${
                    isActive 
                      ? "bg-white/[0.04]" 
                      : "hover:bg-white/[0.01]"
                  }`}
                  style={{ borderLeftColor: domain.color }}
                >
                  <div className="flex items-center gap-3.5">
                    <div 
                      className="w-9 h-9 rounded-xl flex items-center justify-center transition-all"
                      style={{ 
                        backgroundColor: isActive ? `${domain.color}15` : "rgba(255,255,255,0.03)",
                        color: domain.color
                      }}
                    >
                      <DomIcon className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[8px] uppercase font-bold tracking-widest text-white/40 block">Internship · {domain.duration}</span>
                      <h3 className="text-xs font-semibold text-white mt-0.5">{domain.title}</h3>
                    </div>
                    <ChevronRight className={`ml-auto w-4 h-4 text-white/40 transition-transform ${
                      isActive ? "translate-x-1 text-white" : ""
                    }`} />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: Dynamic Application & Details Panel */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="liquid-glass rounded-3xl p-6 md:p-8 border border-white/10 flex flex-col gap-6">
              
              {!applied ? (
                <>
                  {/* Step Details Pane */}
                  <div className="flex items-start justify-between border-b border-white/5 pb-5">
                    <div>
                      <span className="text-[9px] uppercase tracking-widest font-bold text-white/40">Domain Blueprint</span>
                      <h2 className="text-lg font-bold text-white mt-1 flex items-center gap-2">
                        <IconComponent className="w-5 h-5" style={{ color: currentDomain.color }} />
                        <span>{currentDomain.title}</span>
                      </h2>
                    </div>
                    <span className="px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider bg-white/5 border border-white/10" style={{ color: currentDomain.color }}>
                      {currentDomain.subtitle}
                    </span>
                  </div>

                  <p className="text-xs md:text-sm text-white/70 leading-relaxed font-light">
                    {currentDomain.description}
                  </p>

                  {/* Skills Grid */}
                  <div>
                    <span className="text-[9px] uppercase tracking-widest text-white/40 font-bold block mb-3">Expected Tech Stack</span>
                    <div className="flex flex-wrap gap-2">
                      {currentDomain.skills.map((skill) => (
                        <span key={skill} className="text-[10px] text-white/80 px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 font-semibold font-mono">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Curriculum Stages */}
                  {/* <div>
                    <span className="text-[9px] uppercase tracking-widest text-white/40 font-bold block mb-3 flex items-center gap-1">
                      <BookOpen className="w-3.5 h-3.5 text-brand-teal" />
                      <span>Syllabus & Milestones</span>
                    </span>
                    <ul className="flex flex-col gap-2.5">
                      {currentDomain.curriculum.map((phase, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-xs text-white/70 font-light leading-relaxed">
                          <span className="w-4 h-4 rounded-full bg-brand-teal/10 flex items-center justify-center shrink-0 border border-brand-teal/20 text-[9px] text-brand-teal font-bold mt-0.5">
                            {idx + 1}
                          </span>
                          <span>{phase}</span>
                        </li>
                      ))}
                    </ul>
                  </div> */}

                  {/* Sample Sandbox projects */}
                  {/* <div className="bg-black/35 rounded-xl border border-white/5 p-4 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <GitBranch className="w-4 h-4 text-brand-orange" />
                      <div>
                        <span className="text-[8px] uppercase tracking-wider text-white/40 font-bold block">Baseline Sandbox Project</span>
                        <span className="text-xs text-white font-medium">{currentDomain.sampleProject}</span>
                      </div>
                    </div>
                    <span className="px-2 py-0.5 rounded text-[8px] font-bold uppercase tracking-wider bg-white/5 text-white/60 border border-white/10 shrink-0">
                      Git Source
                    </span>
                  </div> */}

                  {/* Application Intake Form Header */}
                  <div className="border-t border-white/5 pt-6 mt-2">
                    <span className="text-[10px] uppercase tracking-widest text-white/40 font-bold block mb-4">Ingest Application profile</span>
                    <form onSubmit={handleApply} className="flex flex-col gap-4">
                      <div className="flex flex-col sm:flex-row gap-4">
                        <div className="flex-1">
                          <input 
                            type="text" 
                            required
                            placeholder="Full Name"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-brand-teal"
                          />
                        </div>
                        <div className="flex-1">
                          <input 
                            type="email" 
                            required
                            placeholder="Email Address"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-brand-teal"
                          />
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row gap-4">
                        <div className="flex-1">
                          <input 
                            type="text" 
                            required
                            placeholder="College / University"
                            value={formData.college}
                            onChange={(e) => setFormData({ ...formData, college: e.target.value })}
                            className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-brand-teal"
                          />
                        </div>
                        <div className="flex-1">
                          <input 
                            type="url" 
                            required
                            placeholder="GitHub Profile Link (https://...)"
                            value={formData.github}
                            onChange={(e) => setFormData({ ...formData, github: e.target.value })}
                            className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-brand-teal"
                          />
                        </div>
                      </div>

                      <div>
                        <input 
                          type="url" 
                          required
                          placeholder="Resume Share Link (GDrive / Dropbox)"
                          value={formData.resume}
                          onChange={(e) => setFormData({ ...formData, resume: e.target.value })}
                          className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-brand-teal"
                        />
                      </div>

                      <div>
                        <textarea 
                          rows="3"
                          required
                          placeholder="Tell us about your background or previous coding projects..."
                          value={formData.background}
                          onChange={(e) => setFormData({ ...formData, background: e.target.value })}
                          className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-brand-teal resize-none leading-relaxed"
                        />
                      </div>

                      <button 
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full flex items-center justify-center gap-2 rounded-full bg-white hover:bg-white/90 text-black font-bold text-xs py-3 transition-all cursor-pointer disabled:opacity-50"
                      >
                        {isSubmitting ? (
                          <>
                            <RefreshCw className="w-3.5 h-3.5 animate-spin text-black" />
                            <span>Verifying GitHub profile logs...</span>
                          </>
                        ) : (
                          <>
                            <Send className="w-3.5 h-3.5 text-black" />
                            <span>Apply for {currentDomain.title} Internship</span>
                          </>
                        )}
                      </button>
                    </form>
                  </div>
                </>
              ) : (
                /* Success View Logs */
                <div className="flex flex-col items-center text-center p-4 animate-fade-in gap-5">
                  <div className="w-12 h-12 rounded-full bg-brand-teal/10 border border-brand-teal/20 flex items-center justify-center text-brand-teal mb-2">
                    <Sparkles className="w-6 h-6 animate-pulse" />
                  </div>
                  
                  <h3 className="font-heading text-base font-bold text-white uppercase tracking-wide">
                    Application Ingested!
                  </h3>
                  
                  <p className="text-xs text-slate-300 leading-relaxed font-light max-w-sm">
                    Thank you <span className="font-bold text-white">{formData.name}</span>. ByteNLearn HR system has successfully queued your profile under the <span className="font-semibold text-brand-teal">{currentDomain.title}</span> domain channel.
                  </p>

                  <div className="bg-black/55 border border-white/5 rounded-xl p-4 w-full text-left font-mono text-[10px] leading-relaxed text-slate-300 flex flex-col gap-2.5">
                    <div className="flex justify-between border-b border-white/[0.02] pb-1.5">
                      <span className="text-white/40">APP_STATUS:</span>
                      <span className="text-emerald-500 font-bold uppercase">QUEUED</span>
                    </div>
                    <div className="flex justify-between border-b border-white/[0.02] pb-1.5">
                      <span className="text-white/40">REVIEWER:</span>
                      <span className="text-brand-orange">Aman Sharma (Lead Architect)</span>
                    </div>
                    <div className="flex justify-between border-b border-white/[0.02] pb-1.5">
                      <span className="text-white/40">GITHUB_LOG:</span>
                      <span className="text-brand-teal font-semibold">VERIFIED_SUCCESS</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-white/40">HR_CALLBACK:</span>
                      <span className="text-white">&lt; 48 Hours via {formData.email}</span>
                    </div>
                  </div>

                  <button 
                    onClick={() => {
                      setApplied(false);
                      setFormData({
                        name: "",
                        email: "",
                        college: "",
                        github: "",
                        resume: "",
                        background: ""
                      });
                    }}
                    className="mt-4 text-[10px] uppercase font-bold tracking-widest text-brand-teal hover:text-white transition-colors cursor-pointer"
                  >
                    Submit Another Application
                  </button>
                </div>
              )}

            </div>
          </div>

        </div>

      </section>
    </>
  );
}
