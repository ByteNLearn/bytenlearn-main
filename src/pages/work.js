import { useState } from "react";
import Head from "next/head";
import Link from "next/link";
import Layout from "@/components/Layout";

const PROJECTS = [
  {
    id: 1,
    title: "Commerce, with character",
    category: "E-commerce",
    client: "Novus Lifestyle Store",
    summary:
      "A high-speed headless digital storefront with sub-second checkout, animated editorial product layouts, and multi-currency payment workflows.",
    metrics: [
      { label: "Page Load", val: "0.6s" },
      { label: "Conversion Lift", val: "+28%" },
      { label: "Platform", val: "Next.js" },
    ],
    tech: ["Next.js", "Tailwind CSS", "Stripe API", "Node.js"],
    type: "ecommerce",
    isLarge: true,
  },
  {
    id: 2,
    title: "Clarity at a glance",
    category: "Web Application",
    client: "Flow Analytics Workspace",
    summary:
      "Enterprise management dashboard providing real-time team telemetry, automated pipeline tracking, and interactive data visualization.",
    metrics: [
      { label: "Active Nodes", val: "50k+" },
      { label: "Latency", val: "<85ms" },
      { label: "Uptime", val: "99.98%" },
    ],
    tech: ["React", "TypeScript", "PostgreSQL", "WebSockets"],
    type: "webapp",
    isLarge: false,
  },
  {
    id: 3,
    title: "PulseHealth Telemedicine",
    category: "Mobile App",
    client: "Pulse Healthcare Inc",
    summary:
      "Cross-platform mobile application allowing patients to book video consultations, connect BLE health trackers, and manage encrypted medical records.",
    metrics: [
      { label: "App Store", val: "4.9 ★" },
      { label: "Consults", val: "120k+" },
      { label: "HIPAA", val: "100%" },
    ],
    tech: ["React Native", "WebRTC", "Supabase", "Tailwind"],
    type: "mobile",
    isLarge: false,
  },
  {
    id: 4,
    title: "Intelligent Dispatch Engine",
    category: "AI & Automation",
    client: "Apex Fleet Logistics",
    summary:
      "Automated logistics route optimization engine using AI algorithms to reduce vehicle idle time and automate multi-stop dispatching.",
    metrics: [
      { label: "Route Speed", val: "+34%" },
      { label: "Fuel Saved", val: "22%" },
      { label: "Automation", val: "94%" },
    ],
    tech: ["Python", "FastAPI", "Google Maps API", "Docker"],
    type: "ai",
    isLarge: true,
  },
];

export default function WorkPage() {
  const [filter, setFilter] = useState("all");

  const filteredProjects =
    filter === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.type === filter);

  return (
    <Layout>
      <Head>
        <title>Selected Work — ByteNLearn | Case Studies & Projects</title>
        <meta
          name="description"
          content="Explore ByteNLearn's selected digital projects, web platforms, mobile apps, and case studies."
        />
      </Head>

      {/* Header */}
      <section className="page-header">
        <p className="eyebrow">
          <span className="eyebrow-line"></span>02 / Selected Work
        </p>
        <h1 className="page-title">
          Made to move <br />
          business <span className="highlight">forward.</span>
        </h1>
        <p className="page-sub">
          A showcase of custom digital experiences, production-ready web applications, and iOS/Android
          software engineered for performance and real users.
        </p>

        {/* Filter Tabs */}
        <div className="work-filter-bar">
          {[
            { id: "all", label: "All Projects" },
            { id: "webapp", label: "Web Apps" },
            { id: "mobile", label: "Mobile Apps" },
            { id: "ecommerce", label: "E-Commerce" },
            { id: "ai", label: "AI & Systems" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id)}
              className={`filter-tab-btn ${filter === tab.id ? "active" : ""}`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </section>

      {/* Case Studies Grid */}
      <section className="section" style={{ paddingTop: "20px" }}>
        <div className="work-showcase-grid">
          {filteredProjects.map((item) => (
            <article key={item.id} className="case-study-card page-card">
              {/* Visual Mockup Header */}
              <div className="case-study-visual">
                <div className="mock-visual-wrapper">
                  <div className="mini-browser-bar">
                    <span className="dot-red"></span>
                    <span className="dot-yellow"></span>
                    <span className="dot-green"></span>
                    <span className="mock-url">{item.client.toLowerCase().replace(/\s+/g, '')}.com</span>
                  </div>
                  <div className="mock-inner-content">
                    <span className="mock-eyebrow">{item.category}</span>
                    <h3 className="mock-hero-text">{item.title}</h3>
                    <div className="mock-mini-metrics">
                      {item.metrics.map((m, idx) => (
                        <div key={idx} className="metric-pill">
                          <b>{m.val}</b>
                          <small>{m.label}</small>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <span className="concept-tag">CASE STUDY</span>
              </div>

              {/* Information */}
              <div className="case-study-info">
                <div>
                  <span className="case-study-cat">{item.category} · {item.client}</span>
                  <h2 className="case-study-title">{item.title}</h2>
                  <p className="case-study-desc">{item.summary}</p>
                </div>

                <div className="case-study-meta">
                  <div className="case-study-tags">
                    {item.tech.map((t) => (
                      <span key={t} className="tech-tag-pill">
                        {t}
                      </span>
                    ))}
                  </div>
                  <Link className="project-arrow" href="/contact">
                    ↗
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        <p className="portfolio-note" style={{ marginTop: "40px", textAlign: "center" }}>
          Ready to build your next custom web or mobile platform?{" "}
          <Link href="/contact" style={{ color: "var(--primary-blue)", fontWeight: 600 }}>
            Start a project inquiry &rarr;
          </Link>
        </p>
      </section>

      {/* CTA */}
      <section className="cta-banner">
        <h2>Want results like these for your business?</h2>
        <p>Tell us what you want to achieve, and we’ll propose the right technical stack.</p>
        <Link className="button dark" href="/contact">
          Start a project <span>↗</span>
        </Link>
      </section>
    </Layout>
  );
}
