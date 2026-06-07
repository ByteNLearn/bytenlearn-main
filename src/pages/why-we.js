import React from "react";
import Head from "next/head";
import Link from "next/link";
import { motion } from "motion/react";
import { 
  Users, Zap, ShieldCheck, Award, Sparkles, ArrowRight,
  Check, X, Cpu, Gauge, Code2, Database
} from "lucide-react";

// Reusable CTA Button matching standard design system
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
      <ArrowRight className="w-4 h-4 transition-all duration-300 group-hover:translate-x-[2px]" />
    </span>
  </Link>
);

export default function WhyWe() {
  const coreAdvantages = [
    {
      title: "Direct Senior Developer Access",
      desc: "Collaborate directly with the engineers, database architects, and BI modelers writing your software. We have completely bypassed account managers and scoping administrators to avoid translation delays.",
      icon: Users,
      color: "text-brand-teal",
      bg: "bg-brand-teal/5"
    },
    {
      title: "Weekly Compiled Staging Builds",
      desc: "Experience real-time progress. We commit code daily and push to active staging URLs every week. You click, test, and approve features as they compile, avoiding month-end surprises.",
      icon: Zap,
      color: "text-brand-orange",
      bg: "bg-brand-orange/5"
    },
    {
      title: "Zero-Bloat Tech Stack",
      desc: "We write clean, lightweight Next.js server actions, React components, and optimized SQL databases. No bulky page builders, slow WordPress dependencies, or unmaintainable templates.",
      icon: ShieldCheck,
      color: "text-purple-400",
      bg: "bg-purple-500/5"
    },
    {
      title: "Scope-Locked Sprints",
      desc: "Our sprints operate on clear, milestone-locked pricing with no monthly markup or hidden change-order fees. You pay for clean, optimized, and working deliverables.",
      icon: Award,
      color: "text-yellow-400",
      bg: "bg-yellow-500/5"
    }
  ];

  const benchmarks = [
    {
      value: "99%",
      label: "Lighthouse Speed Score",
      desc: "Fast rendering, clean SEO headers, and quick mobile content loads.",
      icon: Gauge,
      color: "text-brand-teal"
    },
    {
      value: "<15ms",
      label: "DB Query Latency",
      desc: "Indexed Postgres relations and structured query cache layouts.",
      icon: Database,
      color: "text-brand-orange"
    },
    {
      value: "100%",
      label: "Direct Dev Access",
      desc: "Discuss sprint items directly with your lead engineer via Slack/GitHub.",
      icon: Users,
      color: "text-purple-400"
    },
    {
      value: "10x",
      label: "Velocity Standard",
      desc: "Rapid deployment cycles that deliver working builds within days, not months.",
      icon: Cpu,
      color: "text-yellow-400"
    }
  ];

  const comparisonRows = [
    {
      feature: "Developer Communication",
      bytenlearn: "Direct sync with lead engineer",
      agency: "Filtered through Account Manager",
      freelancer: "Variable / Unresponsive"
    },
    {
      feature: "Code Quality",
      bytenlearn: "Strict type-safe Next.js/SQL",
      agency: "Outsourced / Bloated templates",
      freelancer: "Unstructured / Outdated plugins"
    },
    {
      feature: "Sprint Feedback Loop",
      bytenlearn: "Weekly staging URLs",
      agency: "Monthly review calls",
      freelancer: "Irregular commits"
    },
    {
      feature: "Pricing Transparency",
      bytenlearn: "Fixed, scope-locked pricing",
      agency: "Hidden markup & management fees",
      freelancer: "Hourly tracking disputes"
    },
    {
      feature: "Repository Ownership",
      bytenlearn: "100% full GitHub transfer",
      agency: "Proprietary locks / Shared servers",
      freelancer: "Host accounts scattered"
    }
  ];

  return (
    <>
      <Head>
        <title>Why We | ByteNLearn IT Solutions</title>
        <meta name="description" content="Discover why ByteNLearn is the premier partner for startups and businesses: direct developer access, lightweight React/SQL tech, and transparent sprint cycles." />
      </Head>

      {/* HERO SECTION */}
      <section className="relative z-10 max-w-4xl mx-auto px-6 pt-16 pb-12 text-center flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-3"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-brand-teal" />
          <span className="text-xs uppercase tracking-widest font-semibold text-white/90">Our Philosophy</span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5 text-4xl md:text-6xl font-semibold tracking-tight leading-none uppercase"
        >
          Want to Know.<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-teal via-brand-orange to-brand-teal bg-[size:200%_auto] animate-shiny inline-block pb-2">
            Why ByteNLearn
          </span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-6 text-white/60 max-w-xl text-sm md:text-base leading-relaxed font-light"
        >
          We set out to remove the administration layers, slow feedback loops, and cookie-cutter templates of the traditional IT agency model. At ByteNLearn, we prioritize raw code performance and absolute project transparency.
        </motion.p>
      </section>

      {/* CORE ADVANTAGES GRID */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 py-12 md:py-16 border-t border-white/5">
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-16">
          <span className="text-[10px] uppercase tracking-widest font-bold text-brand-orange">The Manifesto</span>
          <h2 className="text-2xl md:text-4xl font-semibold uppercase tracking-tight text-white mt-3">
            Bypassing The Legacy Agency Model
          </h2>
          <p className="text-xs md:text-sm text-white/55 font-light mt-4 leading-relaxed">
            By collaborating directly with developers and utilizing automated deployment sprints, we launch performant applications in a fraction of the time.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {coreAdvantages.map((adv, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              className="group liquid-glass rounded-3xl p-6 md:p-8 border border-white/5 hover:border-white/15 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className={`w-12 h-12 rounded-2xl ${adv.bg} border border-white/10 flex items-center justify-center mb-6 transition-all duration-300 group-hover:scale-110`}>
                  <adv.icon className={`w-6 h-6 ${adv.color}`} />
                </div>
                <h3 className="text-lg font-semibold text-white uppercase tracking-wide">{adv.title}</h3>
                <p className="text-xs md:text-sm text-white/50 font-light leading-relaxed mt-3">{adv.desc}</p>
              </div>

              <div className="flex items-center gap-2 mt-8 text-[10px] uppercase font-bold tracking-widest text-white/40 group-hover:text-white transition-colors duration-300">
                <span>Standard Protocol</span>
                <Check className={`w-4 h-4 ${adv.color}`} />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* PROVEN BENCHMARKS SECTION */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 py-12 md:py-16 border-t border-white/5">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[9px] uppercase tracking-widest font-bold text-white/40">Our Benchmarks</span>
          <h2 className="text-xl md:text-3xl font-bold uppercase text-white mt-1.5">Engineered For Performance</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {benchmarks.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="liquid-glass rounded-2xl p-6 border border-white/5 text-center flex flex-col items-center gap-3"
            >
              <div className="w-10 h-10 rounded-xl bg-white/[0.02] border border-white/5 flex items-center justify-center">
                <stat.icon className={`w-5 h-5 ${stat.color}`} />
              </div>
              <span className="text-3xl font-extrabold text-white leading-none mt-2">{stat.value}</span>
              <span className={`text-[10px] uppercase tracking-widest font-bold ${stat.color}`}>{stat.label}</span>
              <p className="text-[11px] text-white/45 font-light leading-relaxed mt-1">{stat.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* DETAILED COMPARISON TABLE */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 py-12 md:py-16 border-t border-white/5">
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-16">
          <span className="text-[10px] uppercase tracking-widest font-bold text-brand-teal">Direct Comparison</span>
          <h2 className="text-2xl md:text-4xl font-semibold uppercase tracking-tight text-white mt-3">
            How We Compare
          </h2>
          <p className="text-xs md:text-sm text-white/55 font-light mt-4 leading-relaxed">
            A transparent look at the core differences in engineering quality, speed, and communication across the industry.
          </p>
        </div>

        <div className="liquid-glass rounded-3xl border border-white/10 overflow-hidden shadow-2xl">
          {/* Table Header - Desktop */}
          <div className="hidden md:grid grid-cols-4 bg-white/[0.02] border-b border-white/10 px-6 py-5 text-[10px] uppercase font-bold tracking-widest text-white/60">
            <div>Parameter</div>
            <div className="text-brand-teal text-xs">ByteNLearn</div>
            <div>Traditional Agency</div>
            <div>Freelance Developers</div>
          </div>

          {/* Table Rows */}
          <div className="divide-y divide-white/5">
            {comparisonRows.map((row, idx) => (
              <div key={idx} className="p-6 md:px-6 md:py-5 grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-0 items-center">
                {/* Parameter */}
                <div className="text-xs font-bold text-white uppercase tracking-wider md:normal-case md:font-semibold md:text-white/80">
                  {row.feature}
                </div>

                {/* ByteNLearn column */}
                <div className="flex items-center gap-2 text-xs text-white font-medium pl-4 md:pl-0 border-l-2 border-brand-teal md:border-0">
                  <span className="md:hidden text-[9px] uppercase font-bold tracking-widest text-brand-teal block">ByteNLearn: </span>
                  <Check className="w-3.5 h-3.5 text-brand-teal shrink-0" />
                  <span>{row.bytenlearn}</span>
                </div>

                {/* Agency column */}
                <div className="flex items-center gap-2 text-xs text-white/45 pl-4 md:pl-0 border-l-2 border-white/10 md:border-0">
                  <span className="md:hidden text-[9px] uppercase font-bold tracking-widest text-white/40 block">Agency: </span>
                  <X className="w-3.5 h-3.5 text-red-500/50 shrink-0" />
                  <span>{row.agency}</span>
                </div>

                {/* Freelancer column */}
                <div className="flex items-center gap-2 text-xs text-white/45 pl-4 md:pl-0 border-l-2 border-white/10 md:border-0">
                  <span className="md:hidden text-[9px] uppercase font-bold tracking-widest text-white/40 block">Freelancer: </span>
                  <X className="w-3.5 h-3.5 text-red-500/50 shrink-0" />
                  <span>{row.freelancer}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 pb-20 md:pb-28">
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="liquid-glass relative overflow-hidden rounded-3xl px-8 py-16 text-center border border-white/10"
        >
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
        </motion.div>
      </section>
    </>
  );
}
