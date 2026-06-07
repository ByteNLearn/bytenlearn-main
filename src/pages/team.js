import React, { useState } from "react";
import Head from "next/head";
import { 
  Code2, Laptop, BarChart3, Database, Terminal, 
  Sparkles, Check, ChevronRight, Github, Mail, Linkedin, GitCommit
} from "lucide-react";

export default function Team() {
  const [selectedMember, setSelectedMember] = useState(null);

  const team = [
    {
      id: "aman",
      name: "Aman Sharma",
      role: "Co-Founder & Web Architect",
      initials: "AS",
      color: "#14b8a6", // teal
      bio: "Aman orchestrates high-performance Next.js systems and database caching schemas. He designs clean glassmorphic CSS layouts and optimizes SSR speeds.",
      stack: ["Next.js", "React", "Tailwind CSS", "Node.js", "PostgreSQL", "JWT Auth"],
      gitCommits: [
        { date: "May 28", message: "Refactor API routes, optimized query lookup latency", additions: "+182", deletions: "-45" },
        { date: "May 29", message: "Integrate Tailwind v4 and clean liquid-glass styling", additions: "+324", deletions: "-12" },
        { date: "Jun 02", message: "Enable secure role authentication middleware check", additions: "+92", deletions: "-4" }
      ]
    },
    {
      id: "rohan",
      name: "Rohan Gupta",
      role: "Lead Analytics & Power BI Dev",
      initials: "RG",
      color: "#f97316", // orange
      bio: "Rohan specializes in data ETL processes and calculating business metrics. He configures database pipelines to feed clean records into Power BI gates.",
      stack: ["Power BI", "DAX Formulas", "SQL Server", "Python ETL", "Excel", "Materialized Views"],
      gitCommits: [
        { date: "May 25", message: "Write custom DAX columns for automated inventory forecast", additions: "+84", deletions: "-2" },
        { date: "May 26", message: "Connect Shopify inventory webhook API pipelines", additions: "+118", deletions: "-23" },
        { date: "Jun 01", message: "Tune SQL materialized views to speedup visual loads", additions: "+42", deletions: "-8" }
      ]
    },
    {
      id: "pooja",
      name: "Pooja Sen",
      role: "Data Science & AI Engineer",
      initials: "PS",
      color: "#a855f7", // purple
      bio: "Pooja implements Generative AI support tools and LangChain orchestrations. She structures document vector storage and refines semantic data.",
      stack: ["Python", "LangChain", "OpenAI APIs", "Pinecone Vector DB", "PyTorch", "Pandas"],
      gitCommits: [
        { date: "May 24", message: "Vectorize engineering blueprints data for Pinecone store", additions: "+210", deletions: "-18" },
        { date: "May 27", message: "Configure RAG custom context prompt boundaries", additions: "+73", deletions: "-9" },
        { date: "Jun 03", message: "Tune semantic search agent response speed (<380ms)", additions: "+54", deletions: "-1" }
      ]
    },
    {
      id: "deepak",
      name: "Deepak Rawat",
      role: "Mobile App Engineer",
      initials: "DR",
      color: "#10b981", // green
      bio: "Deepak compiles robust iOS and Android packages. He designs offline caching managers and bridges custom device APIs for mobile apps.",
      stack: ["React Native", "SQLite Store", "Firebase FCM", "Swift", "Kotlin", "Gradle Sync"],
      gitCommits: [
        { date: "May 23", message: "Setup local SQLite database cache for offline test runs", additions: "+156", deletions: "-32" },
        { date: "May 30", message: "Configure Firebase iOS/Android push notification listeners", additions: "+94", deletions: "-14" },
        { date: "Jun 02", message: "Build production APK and scale iOS compilation bundle", additions: "+68", deletions: "-5" }
      ]
    },
    {
      id: "sanjay",
      name: "Sanjay Kumar",
      role: "SEO Lead & Growth Architect",
      initials: "SK",
      color: "#ef4444", // red
      bio: "Sanjay optimizes page indexing scores and runs local SEO citation loops. He audits metadata schemas to secure top placement slots in searches.",
      stack: ["Search Console", "Google Analytics 4", "JSON-LD Schemas", "SEO Crawling", "AdWords"],
      gitCommits: [
        { date: "May 21", message: "Generate JSON-LD local organization structured schemas", additions: "+87", deletions: "-0" },
        { date: "May 22", message: "Configure sitemaps automatic compiler trigger routines", additions: "+43", deletions: "-12" },
        { date: "Jun 01", message: " strips legacy scripts to increase core Web Vitals speeds", additions: "+129", deletions: "-310" }
      ]
    }
  ];

  return (
    <>
      <Head>
        <title>Our Team | ByteNLearn IT Solutions</title>
        <meta name="description" content="Meet the specialized engineers at ByteNLearn who build custom Next.js websites, mobile apps, database systems, AI tools, and Power BI dashboards." />
      </Head>

      <section className="relative z-10 max-w-6xl mx-auto px-6 py-12 md:py-20">
        
        {/* Header Block */}
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-16">
          <div className="flex items-center gap-3">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-teal" />
            <span className="text-xs uppercase tracking-widest font-semibold text-white/90">Our Studio Members</span>
          </div>
          <h1 className="mt-5 text-4xl md:text-6xl font-semibold tracking-tight uppercase leading-none">
            Meet the <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-teal to-brand-orange">Engineers.</span>
          </h1>
          <p className="mt-6 text-white/60 text-sm md:text-base leading-relaxed font-light">
            We are builders. Our development team has direct, hands-on experience scaling databases, deploying AI agents, and indexing SEO.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {team.map((member) => (
            <div 
              key={member.id}
              onClick={() => setSelectedMember(selectedMember?.id === member.id ? null : member)}
              className={`liquid-glass rounded-3xl p-6 border transition-all duration-300 flex flex-col justify-between min-h-[320px] cursor-pointer group ${
                selectedMember?.id === member.id 
                  ? "border-brand-teal bg-white/[0.04]" 
                  : "border-white/10 hover:border-brand-teal/40 hover:-translate-y-1"
              }`}
            >
              <div>
                {/* Header Avatar row */}
                <div className="flex items-center gap-4 pb-4 border-b border-white/5 mb-5">
                  <div 
                    className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs text-white"
                    style={{ 
                      backgroundImage: `linear-gradient(135deg, ${member.color}, ${member.color}88)`
                    }}
                  >
                    {member.initials}
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-white">{member.name}</h3>
                    <span className="text-[9px] uppercase tracking-widest text-white/40 block mt-0.5">{member.role}</span>
                  </div>
                </div>

                <p className="text-xs text-white/60 leading-relaxed font-light">
                  {member.bio}
                </p>

                {/* Tech Stack Chips */}
                <div className="flex flex-wrap gap-1.5 mt-5">
                  {member.stack.slice(0, 4).map((tech) => (
                    <span key={tech} className="text-[9px] uppercase font-mono tracking-wider text-white/70 px-2 py-0.5 rounded bg-white/5 border border-white/5">
                      {tech}
                    </span>
                  ))}
                  {member.stack.length > 4 && (
                    <span className="text-[9px] font-mono text-brand-teal px-1 py-0.5">+{member.stack.length - 4} more</span>
                  )}
                </div>
              </div>

              {/* Action arrow details */}
              <div className="mt-6 pt-4 border-t border-white/5 flex justify-between items-center text-[10px] text-white/40 group-hover:text-white transition-colors">
                <span className="flex items-center gap-1.5">
                  <GitCommit className="w-3.5 h-3.5 text-brand-teal animate-pulse" />
                  <span>Click to view Git activity</span>
                </span>
                <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </div>
            </div>
          ))}
        </div>

        {/* Dynamic Git Commit History Sandbox */}
        {selectedMember && (
          <div className="liquid-glass rounded-3xl p-6 md:p-8 border border-white/15 animate-fade-in">
            <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-5">
              <div>
                <span className="text-[9px] uppercase tracking-widest font-bold text-brand-teal">Activity Logs</span>
                <h3 className="text-base font-bold text-white mt-1">
                  git log --author="{selectedMember.name}"
                </h3>
              </div>
              <button 
                onClick={() => setSelectedMember(null)}
                className="text-white/40 hover:text-white cursor-pointer px-3 py-1 rounded bg-white/5 border border-white/10 text-[10px] uppercase font-bold"
              >
                Clear Log
              </button>
            </div>

            {/* Simulated Git Commits */}
            <div className="flex flex-col gap-4 font-mono text-[10px] md:text-xs">
              {selectedMember.gitCommits.map((commit, idx) => (
                <div key={idx} className="bg-black/45 border border-white/5 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                  <div className="flex items-start gap-2.5">
                    <span className="text-brand-teal shrink-0">commit {Math.random().toString(16).substring(2, 9)}</span>
                    <div>
                      <span className="text-white font-medium">{commit.message}</span>
                      <span className="text-white/35 block text-[9px] mt-1">Author: {selectedMember.name} &lt;{selectedMember.id}@bytenlearn.com&gt; on {commit.date}</span>
                    </div>
                  </div>
                  <div className="flex gap-2 text-[9px] shrink-0 font-bold">
                    <span className="text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/15">{commit.additions}</span>
                    <span className="text-rose-500 bg-rose-500/10 px-2 py-0.5 rounded border border-rose-500/15">{commit.deletions}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </section>
    </>
  );
}
