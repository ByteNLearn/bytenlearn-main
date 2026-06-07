import React, { useState, Suspense } from "react";
import Head from "next/head";
import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import { 
  Search, Sparkles, ChevronRight, Inbox, Star, Send, 
  FileText, Archive, Trash2, Label, Paperclip, MoreHorizontal,
  Reply, CornerUpRight, Trash, Mail, Menu, X, Check, Laptop, 
  BarChart3, Settings, Code2, Database, Terminal, Zap, Users, Award, Play
} from "lucide-react";

// PRIMITIVES

const CTAButton = ({ label = "Contact Us", href = "/contact" }) => (
  <Link 
    href={href} 
    className="group relative inline-flex items-center justify-center gap-2 rounded-full text-black font-medium text-sm px-6 py-3 overflow-hidden transition-all duration-300 active:scale-[0.98] pointer-events-auto"
  >
    {/* White background by default */}
    <span className="absolute inset-0 w-full h-full bg-white group-hover:opacity-0 transition-opacity duration-300" />
    
    {/* Dynamic shifting gradient background overlay */}
    <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-brand-teal via-brand-orange to-brand-teal bg-[size:200%_auto] opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-out group-hover:animate-shiny" />
    
    <span className="relative z-10 flex items-center justify-center gap-2 text-black group-hover:text-white transition-colors duration-300">
      <Sparkles className="w-4 h-4 fill-current" />
      <span>{label}</span>
      <ChevronRight className="w-4 h-4 transition-all duration-300 group-hover:translate-x-[2px]" />
    </span>
  </Link>
);

const SectionEyebrow = ({ label, tag }) => (
  <div className="flex items-center gap-3">
    <span className="w-1.5 h-1.5 rounded-full bg-brand-teal" />
    <span className="text-xs uppercase tracking-widest font-semibold text-white/90">{label}</span>
    {tag && (
      <span className="px-2.5 py-0.5 text-[10px] rounded-full border border-brand-teal/20 text-brand-teal bg-brand-teal/5">
        {tag}
      </span>
    )}
  </div>
);

// Gradient text style for "Revitalized" using ByteNLearn Teal & Orange colors
const gradientStyle = {
  backgroundImage: 'linear-gradient(to right, #091020 0%, #0d9488 20%, #14b8a6 40%, #f97316 60%, #ea580c 80%, #091020 100%)',
  backgroundSize: '200% auto',
  WebkitBackgroundClip: 'text',
  backgroundClip: 'text',
  color: 'transparent',
  WebkitTextFillColor: 'transparent',
  filter: 'url(#c3-noise)',
};

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isYearly, setIsYearly] = useState(false);

  // New State variables for Interactive Mockup Sidebar & Sprint Creation
  const [activeCategory, setActiveCategory] = useState("Projects");
  const [activeTaskIndex, setActiveTaskIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const [formData, setFormData] = useState({
    client: "",
    subject: "",
    preview: "",
    category: "Projects",
    techName: "Next.js",
    techColor: "#14b8a6"
  });

  const [tasks, setTasks] = useState([
    // PROJECTS
    {
      id: "proj-1",
      category: "Projects",
      client: "Zenith Hubs",
      subject: "Next.js Custom SaaS Build",
      preview: "Next.js codebase initiated, responsive grid layout completed...",
      time: "9:41 AM",
      active: true,
      techColor: "#14b8a6", // teal
      techName: "Next.js",
      aiSummary: "Next.js 14 server components deployed. Staging environment is live and passes all Lighthouse audits with 98+ scores. Integrated responsive animations.",
      messageBody: [
        "Hi Aditya,",
        "The new corporate landing page and client portal are deployed on staging. We optimized image compression pipelines and enabled Tailwind v4 compilation.",
        "Let us know your feedback on the navigation flow."
      ],
      attachment: "nextjs-architecture-blueprint.pdf",
      author: "Aman Sharma",
      authorInitials: "AS"
    },
    {
      id: "proj-2",
      category: "Projects",
      client: "EduNation",
      subject: "React Native Student App",
      preview: "iOS and Android builds compiled. Testing push notifications...",
      time: "Yesterday",
      active: true,
      techColor: "#10b981", // green
      techName: "Mobile App",
      aiSummary: "iOS and Android builds compiled. Integrated push notifications, secure student login, and offline database caching for offline course access.",
      messageBody: [
        "Hi Rajesh,",
        "We pushed the latest build to TestFlight and Google Play Console. Caching is fully operational, reducing backend server loads by 35% during concurrent exams.",
        "We are ready for internal team testing."
      ],
      attachment: "mobile-app-release-notes.pdf",
      author: "Deepak Rawat",
      authorInitials: "DR"
    },
    {
      id: "proj-3",
      category: "Projects",
      client: "SimpleSaaS",
      subject: "Next-Auth JWT integration",
      preview: "Configured secure token refresh cycle, user database migration complete...",
      time: "2 days ago",
      active: false,
      techColor: "#14b8a6",
      techName: "Next.js",
      aiSummary: "Next-Auth JWT integration completed. Secured API routes with middleware role checks. Verified JWT expiration and automatic token rotation.",
      messageBody: [
        "Hi Team,",
        "JWT authorization flow has been fully configured and tested. Token refresh cycles rotate tokens every 15 minutes to guarantee security.",
        "Let us know if you encounter any authentication timeouts during testing."
      ],
      attachment: "auth-flow-diagram.png",
      author: "Aman Sharma",
      authorInitials: "AS"
    },

    // DASHBOARDS
    {
      id: "dash-1",
      category: "Dashboards",
      client: "RetailVeda",
      subject: "Power BI Sales Dashboard",
      preview: "API connectors integrated, real-time sales reporting live...",
      time: "8:12 AM",
      active: true,
      techColor: "#f97316", // orange
      techName: "Power BI",
      aiSummary: "Connected PostgreSQL warehouse and Shopify APIs. Data ETL scheduler configured for real-time sales reporting updates. DAX queries optimized.",
      messageBody: [
        "Hi Kavita,",
        "The retail inventory and sales dashboard is fully integrated. You can now toggle between weekly sales cycles and forecast models.",
        "The ETL pipeline runs every hour automatically."
      ],
      attachment: "retailveda-analytics-spec.xlsx",
      author: "Rohan Gupta",
      authorInitials: "RG"
    },
    {
      id: "dash-2",
      category: "Dashboards",
      client: "Kumaon Organics",
      subject: "Supply Chain Power BI Portal",
      preview: "Logistics tracking system live. Connected tracking API and custom maps...",
      time: "3 days ago",
      active: false,
      techColor: "#f59e0b", // yellow
      techName: "Power BI",
      aiSummary: "Power BI report connects to logistics API. Visualized shipping delays, vendor performance, and regional delivery times on interactive maps.",
      messageBody: [
        "Hi Amit,",
        "The supply chain report is live. You can now track transit times and delays by carrier in real-time. We also set up automated email alerts for shipments delayed over 48 hours."
      ],
      attachment: "supply-chain-metrics.pdf",
      author: "Rohan Gupta",
      authorInitials: "RG"
    },

    // DEPLOYMENTS
    {
      id: "dep-1",
      category: "Deployments",
      client: "coreModule",
      subject: "PR #248 Deploy: Production Release",
      preview: "Merged staging build to production main. CDN caches cleared successfully...",
      time: "Mon",
      active: false,
      techColor: "#a3a3a3",
      techName: "DevOps",
      aiSummary: "Production build succeeded. Health checks pass. Traffic routed 100% to new containers. Performance monitor shows 50ms average latency.",
      messageBody: [
        "Hi DevOps Team,",
        "PR #248 has been successfully merged into main and deployed to production. Docker images were rebuilt, and CDN cache was purged.",
        "All automated smoke tests are passing on production."
      ],
      attachment: "deployment-log-v248.txt",
      author: "Aman Sharma",
      authorInitials: "AS"
    },
    {
      id: "dep-2",
      category: "Deployments",
      client: "Zenith Hubs",
      subject: "Staging V2.4 container launch",
      preview: "Kubernetes pod scaled, memory limits adjusted, environment variables updated...",
      time: "Yesterday",
      active: true,
      techColor: "#a3a3a3",
      techName: "DevOps",
      aiSummary: "Scaled staging pods to 3 replicas. Memory overhead reduced by 15% after garbage collection tuning.",
      messageBody: [
        "Hi Aditya,",
        "We have updated the staging environment with the latest container build. Adjusted resource allocations to ensure stability under load testing."
      ],
      attachment: "k8s-deployment-manifest.yaml",
      author: "Deepak Rawat",
      authorInitials: "DR"
    },

    // ANALYTICS
    {
      id: "ana-1",
      category: "Analytics",
      client: "LunarCorp",
      subject: "LLM Pipeline & Data Modeling",
      preview: "Fine-tuned models deployed, data latency reduced by 40%...",
      time: "10:30 AM",
      active: true,
      techColor: "#a855f7", // purple
      techName: "Python / AI",
      aiSummary: "Configured custom LLM agent pipelines using LangChain and OpenAI. RAG system accesses internal documentation with semantic search. Response time: <400ms.",
      messageBody: [
        "Hi team,",
        "The customer support AI assistant prototype is live in the sandbox environment. The system accurately answers 92% of queries using the vector database.",
        "We are working on refining response guidelines."
      ],
      attachment: "llm-rag-documentation.pdf",
      author: "Pooja Sen",
      authorInitials: "PS"
    },
    {
      id: "ana-2",
      category: "Analytics",
      client: "SimpleSaaS",
      subject: "PostgreSQL DB Optimization",
      preview: "Index query latency reduced by 40% on analytics tables...",
      time: "2 days ago",
      active: false,
      techColor: "#14b8a6", // teal
      techName: "Database",
      aiSummary: "Executed EXPLAIN ANALYZE on slow queries. Created composite indices and partitioned table by month. Database response time dropped from 850ms to 45ms.",
      messageBody: [
        "Hi Team,",
        "Analytics database performance has been resolved. We added index scopes on timestamped query variables and optimized execution plans."
      ],
      attachment: "db-optimization-stats.pdf",
      author: "Pooja Sen",
      authorInitials: "PS"
    },

    // ARCHIVE
    {
      id: "arch-1",
      category: "Archive",
      client: "Moradabad Trade Link",
      subject: "Technical SEO & GMB Rank",
      preview: "Keywords rank indexing updated. GMB interactions increased by 45%...",
      time: "Mon",
      active: false,
      techColor: "#ef4444", // red
      techName: "SEO / Ads",
      aiSummary: "Organic traffic increased by 45% month-over-month. Keywords indexing updated. Optimized Google My Business listings and high-intent local citation networks.",
      messageBody: [
        "Hi Team,",
        "Our technical SEO changes have started bearing fruit. Your website is now ranking in the top 3 spots for target local search queries.",
        "GMB interactions have seen a significant spike this week."
      ],
      attachment: "seo-ranking-report-may.pdf",
      author: "Sanjay Kumar",
      authorInitials: "SK"
    }
  ]);

  const navLinks = ['Services', 'Projects', 'Process', 'Team', 'Contacts'];
  
  const sidebarTabs = [
    { name: "Projects", icon: Code2, colorClass: "text-brand-teal" },
    { name: "Dashboards", icon: BarChart3, colorClass: "text-brand-orange" },
    { name: "Deployments", icon: Send, colorClass: "text-[#a3a3a3]" },
    { name: "Analytics", icon: Terminal, colorClass: "text-brand-teal" },
    { name: "Archive", icon: Archive, colorClass: "text-[#a855f7]" }
  ];

  const getTabCount = (tabName) => {
    return tasks.filter(t => t.category === tabName).length;
  };

  const handleCreateSprint = (e) => {
    e.preventDefault();
    const newTask = {
      id: `custom-${Date.now()}`,
      category: formData.category,
      client: formData.client || "Custom Client",
      subject: formData.subject || "Custom Sprint Task",
      preview: formData.preview || "Custom configuration in progress...",
      time: "Just Now",
      active: true,
      techColor: formData.techColor,
      techName: formData.techName,
      aiSummary: `ByteNLearn AI completed automatic orchestration for this new sprint. Staging configurations are generated for ${formData.techName}. Live preview is compiling.`,
      messageBody: [
        `Hi ${formData.client || "Client"},`,
        `We have successfully initiated your custom "${formData.subject}" sprint using ${formData.techName}. Our automated pipelines have initialized the baseline repository and configured environment variables.`,
        "Let us know if you want to sync up for a review."
      ],
      attachment: "sprint-setup-logs.txt",
      author: "ByteNLearn Dev",
      authorInitials: "BL"
    };

    setTasks([newTask, ...tasks]);
    setActiveCategory(formData.category);
    setActiveTaskIndex(0);
    setIsModalOpen(false);
    
    // Reset form
    setFormData({
      client: "",
      subject: "",
      preview: "",
      category: "Projects",
      techName: "Next.js",
      techColor: "#14b8a6"
    });
  };

  const filteredTasks = tasks.filter(t => t.category === activeCategory);
  const currentTask = filteredTasks[activeTaskIndex] || filteredTasks[0] || null;

  return (
    <>
      <Head>
        <title>ByteNLearn | Premium Custom Software, Web Development & Data Solutions</title>
        <meta name="description" content="ByteNLearn is a premium digital product studio. We build custom websites, mobile apps, database systems, Power BI analytics, and digital marketing." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/logo-circle.png" />
      </Head>

      {/* SECTION 2: HERO */}
        <section className="relative z-10 pt-12 md:pt-16 pb-12 text-center flex flex-col items-center max-w-4xl mx-auto px-6">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl md:text-7.5xl font-semibold tracking-tight leading-[0.95] uppercase"
          >
            Start.<br />
            <span className="animate-shiny inline-block pb-2" style={gradientStyle}>
              Amazing
            </span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="mt-8 text-white/60 max-w-lg text-sm md:text-base leading-[1.6] font-light"
          >
            Build Something That Lasts. We design and develop websites and mobile apps that grow with your business — on time, on budget, and built the right way.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="mt-8 flex flex-col items-center gap-3"
          >
            <CTAButton label="Contact Us" />
            <span className="text-[10px] text-white/40 uppercase tracking-wider mt-1">Partner with ByteNLearn / Moradabad / Worldwide</span>
          </motion.div>
        </section>

        {false && (
          <>
            {/* SECTION 3: MACOS MENU BAR STRIP */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          className="relative z-10 w-full h-10 bg-black/40 backdrop-blur-md border-t border-b border-white/10"
        >
          <div className="max-w-6xl mx-auto px-6 h-full flex items-center justify-between text-[11px] text-white/70">
            <div className="flex items-center gap-5">
              <svg className="w-3 h-3 text-white" viewBox="0 0 384 512" fill="currentColor">
                <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" />
              </svg>
              <span className="font-bold text-white tracking-wide">ByteNLearn</span>
              <span className="hidden sm:inline hover:text-white cursor-pointer transition-colors">File</span>
              <span className="hidden sm:inline hover:text-white cursor-pointer transition-colors">Edit</span>
              <span className="hidden sm:inline hover:text-white cursor-pointer transition-colors">View</span>
              <span className="hidden md:inline hover:text-white cursor-pointer transition-colors">Go</span>
              <span className="hidden md:inline hover:text-white cursor-pointer transition-colors">Window</span>
              <span className="hidden md:inline hover:text-white cursor-pointer transition-colors">Help</span>
            </div>
            <div className="flex items-center gap-4 font-mono">
              <Search className="w-3.5 h-3.5 hover:text-white cursor-pointer transition-colors" />
              <span>Wed May 6 1:09 PM</span>
            </div>
          </div>
        </motion.div>

        {/* SECTION 4: MOCKUP (IDE / Workspace Dashboard) */}
        <section id="projects" className="relative z-10 max-w-6xl mx-auto px-6 py-16 md:py-24">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.8, ease: "easeOut" }}
            className="relative rounded-2xl overflow-hidden border border-white/10 bg-[#0e1014]/90 backdrop-blur-2xl shadow-2xl"
          >
            {/* Title Bar */}
            <div className="h-10 bg-black/25 flex items-center justify-between px-4 border-b border-white/5">
              <div className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
              </div>
              <span className="text-[10px] text-white/40 tracking-widest font-mono">ByteNLearn — Workspace / IDE</span>
              <div className="w-12" /> {/* Spacer */}
            </div>

            {/* Mockup Workspace Grid */}
            <div className="grid grid-cols-12 h-[560px] overflow-hidden relative">
              
              {/* Mockup Sidebar */}
              <div className="col-span-3 border-r border-white/5 bg-black/20 p-4 flex flex-col gap-6 h-full">
                <button 
                  onClick={() => setIsModalOpen(true)}
                  className="w-full flex items-center justify-center gap-2 rounded-lg bg-white text-black text-xs font-bold py-2.5 hover:bg-slate-100 transition-colors pointer-events-auto active:scale-[0.98] cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5 text-black" />
                  <span>Start Project Sprint</span>
                </button>

                {/* Navigation Items */}
                <div className="flex flex-col gap-1 pointer-events-auto">
                  {sidebarTabs.map((tab) => {
                    const Icon = tab.icon;
                    const isActive = activeCategory === tab.name;
                    const count = getTabCount(tab.name);
                    return (
                      <div 
                        key={tab.name}
                        onClick={() => {
                          setActiveCategory(tab.name);
                          setActiveTaskIndex(0);
                        }}
                        className={`flex items-center justify-between text-xs font-medium px-3 py-2 rounded-md cursor-pointer transition-all ${
                          isActive 
                            ? "bg-white/10 text-white" 
                            : "text-white/60 hover:bg-white/5 hover:text-white"
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <Icon className={`w-4 h-4 ${isActive ? tab.colorClass : "text-white/40"}`} />
                          <span>{tab.name}</span>
                        </div>
                        {count > 0 && (
                          <span className={`text-[10px] px-1.5 py-0.5 rounded font-mono ${
                            isActive ? "bg-white/10 text-white/90" : "bg-white/5 text-white/40"
                          }`}>
                            {count}
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Technologies Header */}
                <div className="mt-auto">
                  <div className="text-[10px] uppercase font-bold tracking-widest text-white/35 px-3 mb-3">Technologies</div>
                  <div className="flex flex-col gap-2 px-3">
                    <div className="flex items-center gap-2.5 text-xs text-white/60">
                      <span className="w-2 h-2 rounded-full bg-[#14b8a6]" />
                      <span>React / Next.js</span>
                    </div>
                    <div className="flex items-center gap-2.5 text-xs text-white/60">
                      <span className="w-2 h-2 rounded-full bg-[#f97316]" />
                      <span>Python / Data</span>
                    </div>
                    <div className="flex items-center gap-2.5 text-xs text-white/60">
                      <span className="w-2 h-2 rounded-full bg-[#f59e0b]" />
                      <span>Power BI</span>
                    </div>
                    <div className="flex items-center gap-2.5 text-xs text-white/60">
                      <span className="w-2 h-2 rounded-full bg-[#10b981]" />
                      <span>SEO / Ads</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Mockup Sprints/Tasks list */}
              <div className="col-span-4 border-r border-white/5 bg-black/5 flex flex-col h-full overflow-hidden">
                <div className="p-3 border-b border-white/5 flex items-center gap-2 bg-black/10">
                  <Search className="w-3.5 h-3.5 text-white/40" />
                  <input 
                    type="text" 
                    readOnly
                    placeholder="Search sprints/tasks" 
                    className="bg-transparent border-none text-xs text-white placeholder-white/30 focus:outline-none w-full"
                  />
                </div>
                
                <div className="flex-1 overflow-y-auto divide-y divide-white/5 pointer-events-auto">
                  {filteredTasks.length === 0 ? (
                    <div className="p-8 text-center text-xs text-white/40">
                      No sprints active in this category
                    </div>
                  ) : (
                    filteredTasks.map((task, idx) => (
                      <div 
                        key={task.id}
                        onClick={() => setActiveTaskIndex(idx)}
                        className={`p-3.5 cursor-pointer transition-all ${
                          activeTaskIndex === idx 
                            ? "bg-white/[0.06] border-l-2 border-brand-teal" 
                            : "hover:bg-white/[0.02]"
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className={`text-xs font-semibold ${task.active ? "text-white" : "text-white/70"}`}>
                            {task.client}
                          </span>
                          <span className="text-[9px] text-white/40">{task.time}</span>
                        </div>
                        <div className={`text-xs truncate ${task.active ? "text-white/90 font-medium" : "text-white/65"}`}>
                          {task.subject}
                        </div>
                        <div className="text-[10px] text-white/40 truncate mt-1">
                          {task.preview}
                        </div>
                        <div className="flex items-center gap-1.5 mt-2">
                          <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: task.techColor }} />
                          <span className="text-[8px] uppercase tracking-wider text-white/50">{task.techName}</span>
                          {task.active && (
                            <span className="ml-auto w-1.5 h-1.5 rounded-full bg-brand-teal animate-pulse" />
                          )}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Mockup Reader Pane */}
              <div className="col-span-5 flex flex-col h-full bg-black/10 overflow-y-auto">
                {/* Reader Toolbar */}
                <div className="p-3 border-b border-white/5 flex items-center justify-between bg-black/10">
                  <div className="flex items-center gap-1">
                    <button className="w-7 h-7 rounded-md hover:bg-white/5 flex items-center justify-center text-white/60 hover:text-white transition-colors">
                      <Code2 className="w-3.5 h-3.5" />
                    </button>
                    <button className="w-7 h-7 rounded-md hover:bg-white/5 flex items-center justify-center text-white/60 hover:text-white transition-colors">
                      <Database className="w-3.5 h-3.5" />
                    </button>
                    <button className="w-7 h-7 rounded-md hover:bg-white/5 flex items-center justify-center text-white/60 hover:text-white transition-colors">
                      <Terminal className="w-3.5 h-3.5" />
                    </button>
                    <button className="w-7 h-7 rounded-md hover:bg-white/5 flex items-center justify-center text-white/60 hover:text-white transition-colors">
                      <Play className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <button className="w-7 h-7 rounded-md hover:bg-white/5 flex items-center justify-center text-white/60 hover:text-white">
                    <MoreHorizontal className="w-4 h-4" />
                  </button>
                </div>

                {/* Reader Content */}
                {currentTask ? (
                  <div className="p-5 flex-1 flex flex-col gap-6">
                    {/* Subject */}
                    <div>
                      <h2 className="text-base font-semibold text-white">
                        {currentTask.subject}
                      </h2>
                      <div className="flex items-center justify-between mt-3">
                        <div className="flex items-center gap-3">
                          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-brand-teal to-brand-orange flex items-center justify-center font-bold text-[10px] text-white">
                            {currentTask.client.substring(0, 1)}
                          </div>
                          <div>
                            <div className="text-xs font-semibold text-white">
                              {currentTask.client}
                            </div>
                            <div className="text-[10px] text-white/50">{currentTask.author || "Lead Engineer"}</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="px-2 py-0.5 rounded-full text-[8px] uppercase font-bold bg-[#14b8a6]/10 text-brand-teal border border-brand-teal/20">
                            {currentTask.techName}
                          </span>
                          <span className="text-[10px] text-white/40">{currentTask.time}</span>
                        </div>
                      </div>
                    </div>

                    {/* Sparks Summary Card */}
                    <div className="liquid-glass rounded-xl p-4 flex flex-col gap-2">
                      <div className="flex items-center gap-2 text-brand-teal">
                        <Sparkles className="w-4 h-4 animate-pulse" />
                        <span className="text-[10px] font-bold uppercase tracking-wider">Summary by ByteNLearn AI</span>
                      </div>
                      <p className="text-xs text-white/80 leading-relaxed font-light">
                        {currentTask.aiSummary}
                      </p>
                    </div>

                    {/* Message Body */}
                    <div className="text-xs text-white/80 leading-relaxed flex flex-col gap-4 font-light">
                      {currentTask.messageBody.map((paragraph, index) => (
                        <p key={index}>{paragraph}</p>
                      ))}
                      <p className="text-white/50">— The ByteNLearn Dev Team</p>
                    </div>

                    {/* Attachment Pill */}
                    {currentTask.attachment && (
                      <div className="mt-auto pt-4 border-t border-white/5">
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs text-white/70 hover:text-white cursor-pointer transition-colors w-fit pointer-events-auto">
                          <Paperclip className="w-3.5 h-3.5 text-white/40" />
                          <span>{currentTask.attachment}</span>
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="flex-1 flex flex-col items-center justify-center p-8 text-center text-white/40">
                    <Code2 className="w-8 h-8 mb-2 text-white/25" />
                    <span className="text-xs">Select a sprint to view details</span>
                  </div>
                )}

              </div>

              {/* Sprint Creator Modal Overlay */}
              {isModalOpen && (
                <div className="absolute inset-0 z-30 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
                  <div className="w-full max-w-md bg-[#0e1014]/95 border border-white/15 rounded-2xl p-6 shadow-2xl relative pointer-events-auto">
                    <div className="flex justify-between items-center mb-5 border-b border-white/5 pb-3">
                      <div className="flex items-center gap-2 text-brand-teal">
                        <Sparkles className="w-4 h-4" />
                        <span className="text-sm font-semibold uppercase tracking-wider">Start Project Sprint</span>
                      </div>
                      <button 
                        onClick={() => setIsModalOpen(false)}
                        className="text-white/40 hover:text-white cursor-pointer"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>

                    <form onSubmit={handleCreateSprint} className="flex flex-col gap-4">
                      <div>
                        <label className="block text-[10px] uppercase tracking-widest text-white/50 mb-1.5 font-bold">Client Name</label>
                        <input 
                          type="text" 
                          required
                          placeholder="e.g. Zenith Hubs, RetailVeda"
                          value={formData.client}
                          onChange={(e) => setFormData({ ...formData, client: e.target.value })}
                          className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-brand-teal transition-colors"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] uppercase tracking-widest text-white/50 mb-1.5 font-bold">Sprint Task Subject</label>
                        <input 
                          type="text" 
                          required
                          placeholder="e.g. Next.js Web Portal Build"
                          value={formData.subject}
                          onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                          className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-brand-teal transition-colors"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] uppercase tracking-widest text-white/50 mb-1.5 font-bold">Short Progress Status</label>
                        <input 
                          type="text" 
                          required
                          placeholder="e.g. Codebase initiated, database scaling active..."
                          value={formData.preview}
                          onChange={(e) => setFormData({ ...formData, preview: e.target.value })}
                          className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-brand-teal transition-colors"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[10px] uppercase tracking-widest text-white/50 mb-1.5 font-bold">Category</label>
                          <select 
                            value={formData.category}
                            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                            className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-brand-teal transition-colors"
                          >
                            <option value="Projects" className="bg-[#0e1014]">Projects</option>
                            <option value="Dashboards" className="bg-[#0e1014]">Dashboards</option>
                            <option value="Deployments" className="bg-[#0e1014]">Deployments</option>
                            <option value="Analytics" className="bg-[#0e1014]">Analytics</option>
                            <option value="Archive" className="bg-[#0e1014]">Archive</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-[10px] uppercase tracking-widest text-white/50 mb-1.5 font-bold">Tech Stack Name</label>
                          <input 
                            type="text" 
                            required
                            placeholder="e.g. Next.js, Power BI"
                            value={formData.techName}
                            onChange={(e) => setFormData({ ...formData, techName: e.target.value })}
                            className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-brand-teal transition-colors"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] uppercase tracking-widest text-white/50 mb-1.5 font-bold">Accent Color</label>
                        <div className="flex gap-3">
                          {[
                            { color: "#14b8a6", label: "Teal" },
                            { color: "#f97316", label: "Orange" },
                            { color: "#10b981", label: "Green" },
                            { color: "#a855f7", label: "Purple" },
                            { color: "#ef4444", label: "Red" }
                          ].map((c) => (
                            <button
                              key={c.color}
                              type="button"
                              onClick={() => setFormData({ ...formData, techColor: c.color })}
                              className={`w-6 h-6 rounded-full border transition-all cursor-pointer ${
                                formData.techColor === c.color ? "border-white scale-110" : "border-transparent"
                              }`}
                              style={{ backgroundColor: c.color }}
                              title={c.label}
                            />
                          ))}
                        </div>
                      </div>

                      <div className="flex gap-3 mt-4">
                        <button 
                          type="button"
                          onClick={() => setIsModalOpen(false)}
                          className="flex-1 bg-white/5 hover:bg-white/10 text-white rounded-lg py-2.5 text-xs font-semibold border border-white/10 transition-colors cursor-pointer"
                        >
                          Cancel
                        </button>
                        <button 
                          type="submit"
                          className="flex-1 bg-white hover:bg-white/90 text-black rounded-lg py-2.5 text-xs font-bold transition-all cursor-pointer"
                        >
                          Create Sprint
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              )}

            </div>
          </motion.div>
        </section>
          </>
        )}

        {/* SECTION 4: ABOUT US */}
        <section id="about" className="relative z-10 max-w-6xl mx-auto px-6 py-10 md:py-16 border-b border-white/5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Column: Heading and Story */}
            <div className="lg:col-span-6 flex flex-col items-start text-left">
              <div className="flex items-center gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-teal" />
                <span className="text-xs uppercase tracking-widest font-semibold text-white/90">About Us</span>
              </div>
              
              <h2 className="mt-5 text-3xl md:text-5.5xl font-semibold tracking-tight leading-[1.02] uppercase">
                We Build Tech <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-teal to-brand-orange">That Scales.</span>
              </h2>
              
              <p className="mt-6 text-white/60 text-sm md:text-base leading-relaxed font-light">
                ByteNLearn is a premium digital product and engineering studio. We partner with fast-growing startups and established local enterprises to design, develop, and optimize high-end software solutions.
              </p>
              
              <p className="mt-4 text-white/60 text-sm md:text-base leading-relaxed font-light">
                Our philosophy is simple: write clean, zero-trust code, optimize database indexes for sub-15ms queries, and construct stunning glassmorphic interfaces that users love. We don't use generic templates — everything we build is tailored to your business metrics.
              </p>

              <div className="mt-8">
                <CTAButton label="Work With Us" href="/contact" />
              </div>
            </div>

            {/* Right Column: Key Pillars Grid */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="liquid-glass rounded-2xl p-5 border border-white/5 flex flex-col gap-3">
                <div className="w-8 h-8 rounded-lg bg-brand-teal/10 border border-brand-teal/20 flex items-center justify-center text-brand-teal">
                  <Zap className="w-4.5 h-4.5" />
                </div>
                <h3 className="text-sm font-semibold text-white">Performance First</h3>
                <p className="text-[11px] text-white/50 leading-relaxed font-light">We optimize page loads for perfect Lighthouse scores, reducing visitor bounce rates and hosting costs.</p>
              </div>

              <div className="liquid-glass rounded-2xl p-5 border border-white/5 flex flex-col gap-3">
                <div className="w-8 h-8 rounded-lg bg-brand-orange/10 border border-brand-orange/20 flex items-center justify-center text-brand-orange">
                  <Database className="w-4.5 h-4.5" />
                </div>
                <h3 className="text-sm font-semibold text-white">Sub-15ms Latency</h3>
                <p className="text-[11px] text-white/50 leading-relaxed font-light">Relational indexing and custom edge caching strategies ensure real-time analytics load instantly.</p>
              </div>

              <div className="liquid-glass rounded-2xl p-5 border border-white/5 flex flex-col gap-3">
                <div className="w-8 h-8 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
                  <Sparkles className="w-4.5 h-4.5" />
                </div>
                <h3 className="text-sm font-semibold text-white">Aesthetic Excellence</h3>
                <p className="text-[11px] text-white/50 leading-relaxed font-light">Vibrant HSL gradients, glassmorphism, and micro-interactions make your brand stand out from competitors.</p>
              </div>

              <div className="liquid-glass rounded-2xl p-5 border border-white/5 flex flex-col gap-3">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                  <Users className="w-4.5 h-4.5" />
                </div>
                <h3 className="text-sm font-semibold text-white">Experienced Team</h3>
                <p className="text-[11px] text-white/50 leading-relaxed font-light">Work directly with senior web architects, data scientists, and growth hackers — no middle management layers.</p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 5: SERVICES TRIAGE */}
        <section id="services" className="relative z-10 max-w-6xl mx-auto px-6 py-12 md:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-start">
            
            {/* Left Column Description */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="flex flex-col items-start"
            >
              <SectionEyebrow label="Expertise" tag="IT Solutions" />
              <h2 className="mt-5 text-3xl md:text-5.5xl font-semibold tracking-tight leading-[1.02] uppercase">
                Engineered to scale <br />
                with zero-trust.
              </h2>
              <p className="mt-6 text-white/60 text-sm md:text-base leading-[1.6] max-w-md font-light">
                ByteNLearn architects custom software, web platforms, and data pipelines. We build digital products that focus on performance, scalability, and business outreach.
              </p>

              {/* Tag Chips */}
              <div className="flex flex-wrap gap-2 mt-8 max-w-md">
                {["Next.js Dev", "React Native", "Power BI Dashboards", "SEO & Ads campaigns"].map((chip) => (
                  <span 
                    key={chip}
                    className="text-[10px] text-white/80 px-3 py-1.5 rounded-full border border-white/10 bg-white/[0.03] uppercase tracking-wider font-medium"
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Right Column: Triage Card list using liquid-glass */}
            <div className="w-full">
              <div className="liquid-glass rounded-2xl p-5 flex flex-col gap-4">
                <div className="flex items-center justify-between pb-3 border-b border-white/5">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-white/60">Our Core Capabilities</span>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[9px] uppercase tracking-wider text-brand-teal font-semibold">Active Pipeline</span>
                    <div className="w-2.5 h-2.5 rounded-full bg-brand-teal animate-pulse" />
                  </div>
                </div>

                {/* Sub-cards */}
                <div className="flex flex-col gap-3">
                  <div className="liquid-glass rounded-lg p-3.5 flex flex-col gap-1 border-l-2 border-brand-teal hover:bg-white/[0.02] transition-colors">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-white">Web Development (Next.js & React)</span>
                      <span className="text-[9px] text-brand-teal font-bold uppercase tracking-wider font-semibold">Fast & Secure</span>
                    </div>
                    <p className="text-[10px] text-white/40 mt-1">Custom corporate websites, modern web portals, headless Shopify, and Tailwind v4 speed optimizations.</p>
                  </div>

                  <div className="liquid-glass rounded-lg p-3.5 flex flex-col gap-1 border-l-2 border-brand-orange hover:bg-white/[0.02] transition-colors">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-white">App Development (iOS & Android)</span>
                      <span className="text-[9px] text-brand-orange font-bold uppercase tracking-wider font-semibold">Cross-Platform</span>
                    </div>
                    <p className="text-[10px] text-white/40 mt-1">React Native & Flutter native compilers, offline storage caching, push notifications, and app store submissions.</p>
                  </div>

                  <div className="liquid-glass rounded-lg p-3.5 flex flex-col gap-1 border-l-2 border-purple-500 hover:bg-white/[0.02] transition-colors">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-white">Data Science & AI Integration</span>
                      <span className="text-[9px] text-purple-400 font-bold uppercase tracking-wider font-semibold">Generative AI</span>
                    </div>
                    <p className="text-[10px] text-white/40 mt-1">LangChain agents, private LLM RAG pipelines, prediction modeling, and automated text/image analysis scripts.</p>
                  </div>

                  <div className="liquid-glass rounded-lg p-3.5 flex flex-col gap-1 border-l-2 border-yellow-500 hover:bg-white/[0.02] transition-colors">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-white">Power BI & Business Analytics</span>
                      <span className="text-[9px] text-yellow-400 font-bold uppercase tracking-wider font-semibold">Live Reporting</span>
                    </div>
                    <p className="text-[10px] text-white/40 mt-1">Real-time sales & inventory dashboards, customized DAX metrics, automatic SQL ETL scheduling, and PDF reports.</p>
                  </div>

                  <div className="liquid-glass rounded-lg p-3.5 flex flex-col gap-1 border-l-2 border-red-500 hover:bg-white/[0.02] transition-colors">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-white">SEO & Performance Marketing</span>
                      <span className="text-[9px] text-red-400 font-bold uppercase tracking-wider font-semibold">Growth Engine</span>
                    </div>
                    <p className="text-[10px] text-white/40 mt-1">Technical schema audit, local SEO optimization, Google Search Console index scaling, and ROI-driven ad management.</p>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </section>

        {/* SECTION 6: LOGOCLOUD */}
        {/* <section id="projects-cloud" className="relative z-10 max-w-6xl mx-auto px-6 py-16 md:py-20 border-t border-b border-white/5">
          <div className="text-center">
            <span className="text-[10px] uppercase tracking-widest text-white/40 font-bold">
              Trusted by thoughtful local & global teams
            </span>
          </div>

          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-6 justify-items-center items-center">
            {['Zenith', 'RetailVeda', 'EduNation', 'SimpleSaaS', 'TechMoradabad', 'LunarCorp', 'Cohere', 'Mercury'].map((name, idx) => (
              <motion.span
                key={name}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05, duration: 0.5 }}
                className="text-sm font-semibold tracking-tight text-white/50 hover:text-white cursor-pointer transition-all duration-300 hover:scale-105"
              >
                {name}
              </motion.span>
            ))}
          </div>
        </section> */}

        {/* SECTION 7: TESTIMONIALS */}
        <section id="team" className="relative z-10 max-w-6xl mx-auto px-6 py-12 md:py-16">
          {/* Header Block */}
          <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-16">
            <div className="flex items-center gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-orange" />
              <span className="text-xs uppercase tracking-widest font-semibold text-white/90">Client Reviews</span>
            </div>
            <h2 className="mt-5 text-3xl md:text-5xl font-semibold tracking-tight uppercase leading-none">
              What Our Clients <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-teal to-brand-orange">Say About Us.</span>
            </h2>
            <p className="mt-6 text-white/60 text-xs md:text-sm leading-relaxed font-light">
              We focus on building high-performance solutions and long-term partnerships. Here is the feedback from our client sprints.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                quote: "ByteNLearn developed our official digital portal and corporate portal. The design was completely custom and loaded extremely fast. Their team is highly professional and proactive.",
                author: "Aditya Sharma",
                role: "Founder",
                company: "ZENITH HUBS"
              },
              {
                quote: "Working with Bytenlearn was smooth, professional, and highly productive for our organization.",
                author: "Kavita Verma",
                role: "Marketing Director",
                company: "RETAILVEDA"
              },
              {
                quote: "Best technical partners for startups. They didn't just build our app; they helped us select the right database architecture and supported us post-launch.",
                author: "Rajesh Kumar",
                role: "CTO",
                company: "EDUNATION"
              }
            ].map((t, idx) => (
              <figure 
                key={idx}
                className="liquid-glass rounded-2xl p-6 flex flex-col justify-between min-h-[220px]"
              >
                <blockquote className="text-xs sm:text-sm text-white/80 leading-[1.6] font-light">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-6 pt-5 border-t border-white/5 flex items-center justify-between">
                  <div>
                    <div className="text-xs font-semibold text-white">{t.author}</div>
                    <div className="text-[10px] text-white/50 font-light mt-0.5">{t.role}</div>
                  </div>
                  <span className="text-[10px] text-white font-bold tracking-widest uppercase">{t.company}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* SECTION 8: PRICING (DEVELOPMENT SPRINT CONTRACTS) */}
        <section id="pricing" className="c3-pricing-section border-t border-white/5">
          {/* Pricing Noise Filter SVG */}
          <svg className="absolute w-0 h-0 pointer-events-none" aria-hidden="true">
            <defs>
              <filter id="c3-noise">
                <feTurbulence type="fractalNoise" baseFrequency="0.5" numOctaves="2" stitchTiles="stitch" />
                <feComponentTransfer><feFuncA type="linear" slope="0.075" /></feComponentTransfer>
                <feComposite in2="SourceGraphic" operator="in" result="noise" />
                <feBlend in="SourceGraphic" in2="noise" mode="overlay" />
              </filter>
            </defs>
          </svg>

          {/* Watermark container */}
          <div className="c3-watermark-container">
            <div className="c3-watermark-main select-none uppercase pointer-events-none">
              <span className="c3-watermark-line-1">Your Tech.</span>
              <span className="c3-watermark-line-2">Partner</span>
            </div>
          </div>

          {/* Pricing Toggle Wrap */}
          {/* <div className="c3-toggle-wrap">
            <span className="text-xs text-white/60 font-semibold uppercase tracking-wider">Yearly Contract Discount</span>
            <button 
              onClick={() => setIsYearly(!isYearly)}
              className={`c3-toggle ${isYearly ? "active" : ""}`}
            >
              <div className="c3-toggle-knob" />
            </button>
          </div> */}

          {/* Pricing Card Grid */}
          {/* <div className="c3-grid">
         
            <div className="c3-card">
              <span className="c3-tier-small uppercase tracking-widest">Starter</span>
              <span className="c3-tier-large">Starter</span>
              <p className="c3-desc">
                For startups and local businesses beginning their digital journey.
              </p>
              
              <ul className="c3-list flex-grow">
                <li>
                  <span className="c3-check"><Check className="w-3.5 h-3.5 text-white" /></span>
                  <span>Custom 3-Page Website build</span>
                </li>
                <li>
                  <span className="c3-check"><Check className="w-3.5 h-3.5 text-white" /></span>
                  <span>Responsive mobile layout styling</span>
                </li>
                <li>
                  <span className="c3-check"><Check className="w-3.5 h-3.5 text-white" /></span>
                  <span>Basic search engine configuration</span>
                </li>
                <li>
                  <span className="c3-check"><Check className="w-3.5 h-3.5 text-white" /></span>
                  <span>1 Month dedication post-launch support</span>
                </li>
              </ul>
              
              <button className="c3-btn w-full">Choose Plan</button>
            </div>

     
            <div className="c3-card">
              <span className="c3-tier-small uppercase tracking-widest text-brand-teal font-semibold">Growth</span>
              <span className="c3-tier-large">
                {isYearly ? "$4,999/y" : "$499/m"}
              </span>
              <p className="c3-desc">
                For growing businesses needing active web builds and analytics solutions.
              </p>
              
              <ul className="c3-list flex-grow">
                <li>
                  <span className="c3-check"><Check className="w-3.5 h-3.5 text-white" /></span>
                  <span>Full Web App (React / Next.js)</span>
                </li>
                <li>
                  <span className="c3-check"><Check className="w-3.5 h-3.5 text-white" /></span>
                  <span>Power BI Dashboard integration</span>
                </li>
                <li>
                  <span className="c3-check"><Check className="w-3.5 h-3.5 text-white" /></span>
                  <span>Advanced organic SEO setup</span>
                </li>
                <li>
                  <span className="c3-check"><Check className="w-3.5 h-3.5 text-white" /></span>
                  <span>3 Months dedicated engineering support</span>
                </li>
              </ul>
              
              <button className="c3-btn w-full">Choose Plan</button>
            </div>

     
            <div className="c3-card c3-card-pro border-brand-teal/40">
              <span className="c3-tier-small uppercase tracking-widest text-brand-orange font-semibold">Elite</span>
              <span className="c3-tier-large">
                {isYearly ? "$9,999/y" : "$999/m"}
              </span>
              <p className="c3-desc">
                For enterprises requiring custom software, continuous scaling, and dedicated engineers.
              </p>
              
              <ul className="c3-list flex-grow">
                <li>
                  <span className="c3-check bg-brand-teal/30"><Check className="w-3.5 h-3.5 text-brand-teal" /></span>
                  <span>Custom Web App + Native Mobile App</span>
                </li>
                <li>
                  <span className="c3-check bg-brand-teal/30"><Check className="w-3.5 h-3.5 text-brand-teal" /></span>
                  <span>Unlimited database & dashboard portals</span>
                </li>
                <li>
                  <span className="c3-check bg-brand-teal/30"><Check className="w-3.5 h-3.5 text-brand-teal" /></span>
                  <span>AI-powered automation scripts</span>
                </li>
                <li>
                  <span className="c3-check bg-brand-teal/30"><Check className="w-3.5 h-3.5 text-brand-teal" /></span>
                  <span>Dedicated Project Manager & 24/7 Support</span>
                </li>
              </ul>
              
              <button className="c3-btn w-full !bg-brand-teal !text-slate-950 hover:!bg-brand-teal-dark hover:shadow-lg hover:shadow-teal-500/10">Choose Plan</button>
            </div>
          </div> */}
        </section>

        {/* SECTION 8.5: COMPARISON CHART */}
        <section className="relative z-10 max-w-6xl mx-auto px-6 py-12 md:py-16 border-t border-white/5">
          {/* Header */}
          <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-16">
            <div className="flex items-center gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-teal" />
              <span className="text-xs uppercase tracking-widest font-semibold text-white/90">The Advantage</span>
            </div>
            <h2 className="mt-5 text-3xl md:text-5xl font-semibold tracking-tight uppercase leading-none">
              ByteNLearn vs <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-teal to-brand-orange">Traditional Agencies.</span>
            </h2>
            <p className="mt-6 text-white/60 text-xs md:text-sm leading-relaxed font-light">
              We built our studio to bypass the overheads, scoping delays, and outsourced code quality of legacy agency models. Here is the breakdown.
            </p>
          </div>

          {/* Comparison Grid (Desktop Table / Mobile Cards) */}
          <div className="hidden md:block w-full">
            {/* Table Head */}
            <div className="grid grid-cols-12 gap-4 pb-6 border-b border-white/10 text-center font-bold tracking-widest text-xs uppercase">
              <div className="col-span-4 text-left text-white/40">Parameter</div>
              <div className="col-span-4 text-brand-teal relative">
                ByteNLearn Sprints
                {/* Glowing active indicator under text */}
                <span className="absolute -bottom-6 left-1/4 right-1/4 h-[2px] bg-brand-teal" />
              </div>
              <div className="col-span-4 text-white/40">Traditional Agency</div>
            </div>

            {/* Table Body */}
            <div className="divide-y divide-white/5">
              {[
                {
                  param: "Velocity & Launch",
                  blTitle: "1 - 2 Weeks Turnaround",
                  blDesc: "Continuous daily code deployments, zero-bloat agile sprints, and fast feedback loops.",
                  blIcon: Zap,
                  blColor: "text-brand-teal",
                  agTitle: "3 - 6 Months Scoping",
                  agDesc: "Endless meetings, bloated spec files, and delayed releases due to communication bottlenecks.",
                  agIcon: X,
                  agColor: "text-white/30"
                },
                {
                  param: "Engineering Quality",
                  blTitle: "Senior Architects Only",
                  blDesc: "No junior developer handoffs. All projects pass 95+ PageSpeed audit scores and sub-15ms query index tests.",
                  blIcon: Check,
                  blColor: "text-brand-teal",
                  agTitle: "Outsourced Juniors",
                  agDesc: "Bloated template builders, unoptimized database configurations, and slow page loading speeds.",
                  agIcon: X,
                  agColor: "text-white/30"
                },
                {
                  param: "Client Communication",
                  blTitle: "Direct Slack & GitHub",
                  blDesc: "Real-time, zero-friction sync access directly with the lead engineers writing your code.",
                  blIcon: Check,
                  blColor: "text-brand-teal",
                  agTitle: "Account Managers",
                  agDesc: "Multiple management layers routing messages back and forth, resulting in 48-hour response delays.",
                  agIcon: X,
                  agColor: "text-white/30"
                },
                {
                  param: "Budget Transparency",
                  blTitle: "Defined Contract Rates",
                  blDesc: "Scope-locked pricing parameters. You pay for actual deliverables, with no surprise costs or markup retainers.",
                  blIcon: Check,
                  blColor: "text-brand-teal",
                  agTitle: "Hidden Markups",
                  agDesc: "Markup hosting fees, surprise change-order costs, and expensive monthly maintenance retainers.",
                  agIcon: X,
                  agColor: "text-white/30"
                }
              ].map((row, idx) => (
                <div key={idx} className="grid grid-cols-12 gap-4 py-8 items-center hover:bg-white/[0.01] transition-colors rounded-xl px-4 -mx-4">
                  {/* Parameter Column */}
                  <div className="col-span-4 pr-4">
                    <span className="text-xs uppercase tracking-wider font-bold text-white/90">{row.param}</span>
                  </div>

                  {/* ByteNLearn Column */}
                  <div className="col-span-4 px-6 py-4 rounded-2xl bg-brand-teal/5 border border-brand-teal/20 relative shadow-[0_0_20px_rgba(20,184,166,0.02)]">
                    <div className="flex items-center gap-2 mb-1.5">
                      <row.blIcon className={`w-4 h-4 shrink-0 ${row.blColor}`} />
                      <h4 className="text-xs font-bold text-white uppercase tracking-wide">{row.blTitle}</h4>
                    </div>
                    <p className="text-[11px] text-white/60 leading-relaxed font-light">{row.blDesc}</p>
                  </div>

                  {/* Agency Column */}
                  <div className="col-span-4 px-6 py-4 rounded-2xl bg-white/[0.01] border border-white/5 opacity-80">
                    <div className="flex items-center gap-2 mb-1.5">
                      <row.agIcon className={`w-4 h-4 shrink-0 ${row.agColor}`} />
                      <h4 className="text-xs font-bold text-white/90 uppercase tracking-wide">{row.agTitle}</h4>
                    </div>
                    <p className="text-[11px] text-white/60 leading-relaxed font-light">{row.agDesc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Responsive Cards for Mobile View */}
          <div className="md:hidden flex flex-col gap-8 w-full">
            {[
              {
                param: "Velocity & Launch",
                blTitle: "1 - 2 Weeks Sprints",
                blDesc: "Continuous daily code deployments, zero-bloat agile sprints, and fast feedback loops.",
                agTitle: "3 - 6 Months",
                agDesc: "Endless meetings, bloated spec files, and delayed releases due to communication bottlenecks."
              },
              {
                param: "Engineering Quality",
                blTitle: "Senior Architects Only",
                blDesc: "All projects pass 95+ PageSpeed audit scores and sub-15ms query index tests.",
                agTitle: "Outsourced Juniors",
                agDesc: "Bloated template builders, unoptimized database configurations, and slow page loading speeds."
              },
              {
                param: "Client Communication",
                blTitle: "Direct Slack & GitHub",
                blDesc: "Real-time, zero-friction sync access directly with the lead engineers writing your code.",
                agTitle: "Account Managers",
                agDesc: "Multiple management layers routing messages back and forth, resulting in 48-hour response delays."
              },
              {
                param: "Budget Transparency",
                blTitle: "Defined Contract Rates",
                blDesc: "Scope-locked pricing parameters. You pay for actual deliverables, with no surprise costs.",
                agTitle: "Hidden Markups",
                agDesc: "Markup hosting fees, surprise change-order costs, and expensive monthly maintenance retainers."
              }
            ].map((item, idx) => (
              <div key={idx} className="liquid-glass rounded-2xl p-5 border border-white/5 flex flex-col gap-4">
                {/* Header parameter name */}
                <span className="text-[10px] uppercase font-bold tracking-widest text-brand-orange border-b border-white/5 pb-2.5">{item.param}</span>
                
                {/* ByteNLearn details */}
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2 text-brand-teal">
                    <Check className="w-4 h-4 shrink-0" />
                    <span className="text-xs font-bold uppercase tracking-wide">ByteNLearn: {item.blTitle}</span>
                  </div>
                  <p className="text-[10px] text-white/60 leading-relaxed font-light pl-6">{item.blDesc}</p>
                </div>

                {/* Traditional Agency details */}
                <div className="flex flex-col gap-1 opacity-80">
                  <div className="flex items-center gap-2 text-white/60">
                    <X className="w-4 h-4 shrink-0 text-white/45" />
                    <span className="text-xs font-bold uppercase tracking-wide">Agency: {item.agTitle}</span>
                  </div>
                  <p className="text-[10px] text-white/50 leading-relaxed font-light pl-6">{item.agDesc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 9: FINALCTA */}
        <section id="contacts" className="relative z-10 max-w-6xl mx-auto px-6 py-12 md:py-20">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="liquid-glass relative overflow-hidden rounded-3xl px-8 py-16 md:py-24 text-center border border-white/10"
          >
            {/* Glow overlay */}
            <div 
              className="absolute inset-0 pointer-events-none opacity-30" 
              style={{
                backgroundImage: "radial-gradient(600px circle at 50% 0%, rgba(20, 184, 166, 0.15), transparent 70%)"
              }}
            />

            <h2 className="font-heading text-4xl md:text-6xl font-semibold tracking-tight leading-[1.02] uppercase">
              Close the search. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-teal to-brand-orange">Scale your business.</span>
            </h2>

            <p className="mt-6 text-white/60 max-w-md mx-auto text-xs md:text-sm leading-[1.6] font-light">
              Join businesses, founders, and local startups who trust ByteNLearn to engineer their digital growth.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <CTAButton label="Contact Us" />
              {/* <Link href="#pricing" className="rounded-full border border-white/15 text-white text-sm font-medium px-5 py-3 hover:bg-white/5 transition-all flex items-center justify-center gap-1.5 pointer-events-auto">
                <span>View packages</span>
                <ChevronRight className="w-4 h-4" />
              </Link> */}
            </div>
          </motion.div>
        </section>
    </>
  );
}
