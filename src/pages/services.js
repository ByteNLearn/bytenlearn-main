import Head from "next/head";
import Link from "next/link";
import Layout from "@/components/Layout";

const DETAILED_SERVICES = [
  {
    num: "01",
    tag: "Web Platforms",
    title: "Websites & Digital Experiences",
    summary:
      "Modern, ultra-fast web applications and high-converting marketing websites built on Next.js, React, and Tailwind CSS. We optimize for Core Web Vitals, SEO, and sub-second page transitions.",
    capabilities: [
      "Full-stack Web Applications & SaaS Portals",
      "Next.js Architecture & Server-Side Rendering (SSR)",
      "Headless CMS, Contentful & Strapi Integrations",
      "Core Web Vitals, Speed Optimization & Technical SEO",
      "Interactive 3D, Micro-interactions & Canvas Graphics",
    ],
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL"],
  },
  {
    num: "02",
    tag: "Mobile Engineering",
    title: "Apps & Custom Mobile Software",
    summary:
      "Native and cross-platform mobile apps for iOS and Android. Designed with fluid touch interactions, offline data persistence, instant push notifications, and App Store readiness.",
    capabilities: [
      "Cross-Platform Apps (React Native & Flutter)",
      "Native iOS (Swift) & Android (Kotlin) Development",
      "Offline-first Sync & SQLite/Realm Storage",
      "App Store Connect & Google Play Console Submissions",
      "Biometric Auth, Camera & In-App Payment Workflows",
    ],
    tech: ["React Native", "Flutter", "Swift", "Kotlin", "Supabase", "Firebase"],
  },
  {
    num: "03",
    tag: "Intelligent Systems",
    title: "AI, Workflows & Automation",
    summary:
      "Custom AI integrations, LLM workflows, and automated microservices that eliminate repetitive manual labor without adding unnecessary complexity.",
    capabilities: [
      "Custom OpenAI, Anthropic & Gemini API Integrations",
      "Document Parsing, OCR & Intelligent Data Extraction",
      "Internal Automated Workflows & Webhook Pipelines",
      "Vector Search & Retrieval-Augmented Generation (RAG)",
      "Customer Support Bots & Automated Lead Qualified Systems",
    ],
    tech: ["Python", "FastAPI", "LangChain", "OpenAI API", "Redis", "Docker"],
  },
  {
    num: "04",
    tag: "Cloud & APIs",
    title: "Backend, APIs & Cloud Infrastructure",
    summary:
      "Robust backend architectures, microservices, and secure databases engineered to effortlessly scale under traffic spikes with 99.9% uptime reliability.",
    capabilities: [
      "RESTful & GraphQL API Design & Documentation",
      "PostgreSQL, MongoDB & Redis Caching Systems",
      "Cloud Infrastructure on AWS, Vercel & Supabase",
      "CI/CD Deployment Pipelines & Docker Containers",
      "Enterprise RBAC, JWT Auth & Security Hardening",
    ],
    tech: ["Node.js", "PostgreSQL", "AWS", "Docker", "Prisma ORM", "GraphQL"],
  },
];

export default function ServicesPage() {
  return (
    <Layout>
      <Head>
        <title>Services — ByteNLearn | Web, Mobile & Software Studio</title>
        <meta
          name="description"
          content="Explore ByteNLearn's specialized services: Web development, iOS/Android mobile apps, AI automation, and cloud backend architecture."
        />
      </Head>

      {/* Page Hero Header */}
      <section className="page-header">
        <p className="eyebrow">
          <span className="eyebrow-line"></span>01 / Capabilities & Solutions
        </p>
        <h1 className="page-title">
          Engineering digital products <br />
          built to <span className="highlight">scale.</span>
        </h1>
        <p className="page-sub">
          We combine thoughtful product design with rock-solid engineering to build web applications,
          mobile products, and intelligent digital systems for ambitious brands worldwide.
        </p>
      </section>

      {/* Detailed Services Breakdown */}
      <section className="section" style={{ paddingTop: "40px" }}>
        <div className="detailed-services-grid">
          {DETAILED_SERVICES.map((srv) => (
            <div key={srv.num} className="detailed-service-card page-card">
              <div className="card-top-bar">
                <span className="service-big-num">{srv.num}</span>
                <span className="service-category-badge">{srv.tag}</span>
              </div>

              <h2 className="service-card-title">{srv.title}</h2>
              <p className="service-card-desc">{srv.summary}</p>

              <div className="service-features-wrap">
                <span className="features-heading">Core Deliverables</span>
                <ul className="capabilities-list">
                  {srv.capabilities.map((cap, i) => (
                    <li key={i}>
                      <span className="check-bullet">✓</span>
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="card-tech-footer">
                <div className="tech-tags-list">
                  {srv.tech.map((t) => (
                    <span key={t} className="tech-tag-pill">
                      {t}
                    </span>
                  ))}
                </div>
                <Link className="card-cta-link" href="/contact">
                  Start with this <span>↗</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Process / How We Work Preview */}
      <section className="section" style={{ background: "rgba(0, 96, 250, 0.03)", borderTop: "1px solid var(--line)" }}>
        <div className="section-head">
          <div>
            <p className="eyebrow">Production Standards</p>
            <h2>How we deliver your product.</h2>
          </div>
          <p className="section-intro">
            From Day 1 discovery to production release, our agile sprints keep you updated with live staging demos every 2 weeks.
          </p>
        </div>

        <div className="standards-grid">
          <div className="standard-box page-card">
            <h3>Sprint-Based Delivery</h3>
            <p>2-week transparent milestones with direct access to staging builds and progress logs.</p>
          </div>
          <div className="standard-box page-card">
            <h3>Clean Architecture</h3>
            <p>Strict TypeScript types, modular architecture, and zero technical debt guaranteed.</p>
          </div>
          <div className="standard-box page-card">
            <h3>100% IP Ownership</h3>
            <p>All source code, design assets, and cloud credentials belong 100% to your company.</p>
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="cta-banner">
        <h2>Have a specific project in mind?</h2>
        <p>Let’s discuss your technical requirements and outline a feasibility roadmap.</p>
        <Link className="button dark" href="/contact">
          Schedule an intro <span>↗</span>
        </Link>
      </section>
    </Layout>
  );
}
