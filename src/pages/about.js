import React, { useState, useEffect, useCallback } from "react";
import Head from "next/head";
import Link from "next/link";
import { motion } from "motion/react";
import {
  Zap, Database, Sparkles, Users, Check,
  ArrowRight, ShieldCheck, Cpu, Code2, Award,
  ChevronLeft, ChevronRight
} from "lucide-react";

// CTA Button Component matching Header/Index styles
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

// Team Members Data
const teamMembers = [
  {
    name: "Keshav Saini",
    role: "CEO & Founder",
    image: "/img/team/keshav-saini.webp",
    color: "from-brand-teal to-brand-orange/40"
  },
  {
    name: "Shivani Chaudhary",
    role: "Vice President",
    image: "/img/team/shivani-chaudhary.webp",
    color: "from-brand-orange to-brand-teal/40"
  },
  {
    name: "Purnima Chauhan",
    role: "COO",
    image: "/img/team/purnima.webp",
    color: "from-brand-teal to-brand-teal/40"
  },
  {
    name: "Deepanshi Chauhan",
    role: "CIO",
    image: "/img/team/deepanshi.webp",
    color: "from-brand-orange to-brand-orange/40"
  },
  {
    name: "Bhuvnesh Saini",
    role: "CTO",
    image: "/img/team/bhuvnesh.webp",
    color: "from-purple-500 to-purple-500/40"
  },
  // {
  //   name: "Deepak Rawat",
  //   role: "Mobile App Engineer",
  //   image: "/img/team/shivani-chaudhary.webp",
  //   color: "from-emerald-500 to-emerald-500/40"
  // }
];

// Team Slider Component
const TeamSlider = () => {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [visibleCount, setVisibleCount] = useState(3);

  // Responsive: 3 on desktop, 2 on tablet, 1 on mobile
  useEffect(() => {
    const updateCount = () => {
      if (window.innerWidth >= 1024) setVisibleCount(3);
      else if (window.innerWidth >= 640) setVisibleCount(2);
      else setVisibleCount(1);
    };
    updateCount();
    window.addEventListener("resize", updateCount);
    return () => window.removeEventListener("resize", updateCount);
  }, []);

  const totalSlides = Math.ceil(teamMembers.length / visibleCount);

  // Reset current if it exceeds new totalSlides after resize
  useEffect(() => {
    if (current >= totalSlides) setCurrent(0);
  }, [totalSlides, current]);

  const goTo = useCallback((idx) => {
    setCurrent(((idx % totalSlides) + totalSlides) % totalSlides);
  }, [totalSlides]);

  const next = useCallback(() => goTo(current + 1), [current, goTo]);
  const prev = useCallback(() => goTo(current - 1), [current, goTo]);

  // Auto-slide every 4 seconds
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(next, 4000);
    return () => clearInterval(timer);
  }, [next, isPaused]);

  // Build pages of members
  const pages = [];
  for (let i = 0; i < totalSlides; i++) {
    pages.push(teamMembers.slice(i * visibleCount, i * visibleCount + visibleCount));
  }

  return (
    <div
      className="overflow-x-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Slider Track + Arrows wrapper */}
      <div className="relative overflow-hidden rounded-3xl">
        <div
          className="flex transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]"
          style={{ transform: `translateX(-${current * 100}%)` }}
        >
          {pages.map((page, pageIdx) => (
            <div
              key={pageIdx}
              className="w-full flex-shrink-0 px-2"
            >
              <div className={`grid gap-5 ${visibleCount === 3 ? "grid-cols-3" :
                visibleCount === 2 ? "grid-cols-2" : "grid-cols-1"
                }`}>
                {page.map((member, idx) => (
                  <div
                    key={idx}
                    className="group liquid-glass rounded-3xl p-6 border border-white/5 hover:border-white/15 transition-all duration-300 flex flex-col items-center text-center gap-4"
                  >
                    {member.image ? (
                      <div className="w-[240px] h-[300px] rounded-2xl overflow-hidden shrink-0 border border-white/10 relative bg-black/40">
                        <img
                          src={member.image}
                          alt={member.name}
                          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                    ) : (
                      <div className={`w-28 h-28 rounded-2xl flex items-center justify-center font-bold text-3xl text-white bg-gradient-to-br ${member.color}`}>
                        {member.initials}
                      </div>
                    )}
                    <div>
                      <h4 className="text-sm font-bold text-white tracking-wide">{member.name}</h4>
                      <span className="inline-block mt-2 text-[10px] uppercase tracking-widest text-white/80 font-medium px-3 py-1 rounded-full bg-rgba(255, 255, 255, 1) border border-white/10">{member.role}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Arrow Navigation - inside overflow container */}
        {totalSlides > 1 && (
          <>
            <button
              onClick={prev}
              className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/60 backdrop-blur-md border border-white/10 hover:border-white/30 flex items-center justify-center text-white/70 hover:text-white transition-all duration-300 hover:scale-110"
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={next}
              className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/60 backdrop-blur-md border border-white/10 hover:border-white/30 flex items-center justify-center text-white/70 hover:text-white transition-all duration-300 hover:scale-110"
              aria-label="Next slide"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </>
        )}
      </div>

      {/* Dot Indicators - cleanly below */}
      <div className="flex items-center justify-center gap-2.5 mt-8">
        {pages.map((_, idx) => (
          <button
            key={idx}
            onClick={() => goTo(idx)}
            aria-label={`Go to slide ${idx + 1}`}
            className={`rounded-full transition-all duration-500 ${idx === current
              ? "w-8 h-2.5 bg-gradient-to-r from-brand-teal to-brand-orange"
              : "w-2.5 h-2.5 bg-white/20 hover:bg-white/40"
              }`}
          />
        ))}
      </div>
    </div>
  );
};

export default function About() {
  return (
    <>
      <Head>
        <title>About Us | ByteNLearn IT Solutions</title>
        <meta name="description" content="Learn about ByteNLearn, a premium digital engineering studio. We bypass agency bloat to deliver high-performance code, databases, and dashboards." />
      </Head>

      {/* HERO SECTION */}
      <section className="relative z-10 max-w-4xl mx-auto px-6 pt-12 md:pt-16 pb-12 text-center flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-3"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-brand-teal" />
          <span className="text-xs uppercase tracking-widest font-semibold text-white/90">Our Studio</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5 text-4xl md:text-6xl font-semibold tracking-tight leading-none uppercase"
        >
          Direct Tech.<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-teal via-brand-orange to-brand-teal bg-[size:200%_auto] animate-shiny inline-block pb-2">
            No Overhead.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-6 text-white/60 max-w-lg text-sm md:text-base leading-relaxed font-light"
        >
          ByteNLearn was built to bridge the gap between business visions and raw, high-performance execution. We are a direct-to-developer studio that eliminates account managers, scoping delays, and outsourced templates.
        </motion.p>
      </section>

      {/* CORE PHILOSOPHY */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 py-12 md:py-16 border-t border-white/5">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div>
            <span className="text-[10px] uppercase tracking-widest font-bold text-brand-teal">The Manifesto</span>
            <h2 className="text-2xl md:text-4xl font-semibold uppercase tracking-tight text-white mt-3 leading-tight">
              Bypassing the legacy <br />
              agency models.
            </h2>
            <p className="text-xs md:text-sm text-white/60 font-light mt-5 leading-relaxed">
              Traditional IT agencies prioritize billing hours, monthly retainers, and bloated administrative layers. Information gets routed through account managers, requirements get lost in translation, and the final codebase is often outsourced or built on bloated templates.
            </p>
            <p className="text-xs md:text-sm text-white/60 font-light mt-4 leading-relaxed">
              At ByteNLearn, we prioritize code. You collaborate directly with the senior software engineers, database architects, and BI modelers writing your software. Our workflow operates in rapid, clear sprints, producing working builds and transparent repositories every week.
            </p>
          </div>

          <div className="flex flex-col gap-5">
            {[
              {
                title: "Zero-Trust Engineering",
                desc: "We write strict, type-safe code using Next.js/React frameworks, ensuring zero-trust security headers and database indexing for high performance.",
                icon: ShieldCheck,
                color: "text-brand-teal"
              },
              {
                title: "Agile Daily Commits",
                desc: "Get real-time feedback. Your code repositories are active daily, and staging servers compile automatically on push events.",
                icon: Zap,
                color: "text-brand-orange"
              },
              {
                title: "Clear, Scope-Locked Pricing",
                desc: "We don't markup hosting costs or hide change-order fees. You pay for clearly defined, high-quality deliverables.",
                icon: Award,
                color: "text-purple-400"
              }
            ].map((p, idx) => (
              <div key={idx} className="liquid-glass rounded-2xl p-5 border border-white/5 flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/[0.03] border border-white/5 flex items-center justify-center shrink-0">
                  <p.icon className={`w-5 h-5 ${p.color}`} />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white uppercase tracking-wide">{p.title}</h4>
                  <p className="text-[11px] text-white/55 font-light leading-relaxed mt-1.5">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* METRICS & STANDARDS */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 py-12 md:py-16 border-t border-white/5">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-[9px] uppercase tracking-widest font-bold text-white/40">Our Benchmarks</span>
          <h2 className="text-xl md:text-3xl font-bold uppercase text-white mt-1.5">Built For Performance</h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { metric: "98%+", label: "Lighthouse Speed Score", desc: "Perfect core web vitals and fast content rendering." },
            { metric: "<15ms", label: "DB Query Latency", desc: "Optimized Composite indexes and cached datasets." },
            { metric: "100%", label: "Direct-to-Dev Access", desc: "Sync directly with lead engineers via Slack or GitHub." },
            { metric: "15+", label: "Sprints Completed", desc: "Bespoke SaaS builds, mobile packages, and BI dashboards." }
          ].map((stat, idx) => (
            <div key={idx} className="liquid-glass rounded-2xl p-5 border border-white/5 text-center flex flex-col items-center gap-2">
              <span className="text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-white to-white/60">{stat.metric}</span>
              <span className="text-[9px] uppercase tracking-widest font-bold text-brand-orange leading-none">{stat.label}</span>
              <p className="text-[10px] text-white/45 font-light leading-relaxed mt-1">{stat.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* OUR CORE TEAM */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 py-12 md:py-16 border-t border-white/5">
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-12">
          <div className="flex items-center gap-3">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-teal" />
            <span className="text-xs uppercase tracking-widest font-semibold text-white/90">Our Leadership</span>
          </div>
          <h2 className="mt-4 text-2xl md:text-4xl font-semibold uppercase tracking-tight text-white leading-tight">
            Meet The Leadership & Builders
          </h2>
          <p className="text-xs md:text-sm text-white/60 font-light mt-3 leading-relaxed">
            We operate in an agile, direct-to-developer model. Meet the founder and the core engineers writing your code.
          </p>
        </div>

        {/* Team Slider */}
        <TeamSlider />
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
