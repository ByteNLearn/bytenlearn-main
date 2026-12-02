import { useState } from "react";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import Layout from "@/components/Layout";

const PRODUCTS = [
  {
    id: "crm",
    num: "01",
    category: "Sales & Growth",
    filterKey: "sales",
    name: "ByteNLearn CRM",
    image: "/products/crm.svg",
    tagline: "Turn leads into loyal customers with zero missed follow-ups.",
    summary:
      "A fast, customizable Customer Relationship Management platform built for sales teams to track leads, automate WhatsApp & email follow-ups, and forecast revenue in real time.",
    highlights: [
      "Visual Kanban Deal Pipeline & Lead Scoring",
      "One-Click WhatsApp, Call & Email Activity Logs",
      "Automated Follow-up Reminders & Task Assignment",
      "Sales Team Performance & Conversion Analytics",
    ],
    stack: ["Next.js", "Node.js", "PostgreSQL", "WhatsApp API"],
    badge: "Flagship",
  },
  {
    id: "erp",
    num: "02",
    category: "Operations & Finance",
    filterKey: "operations",
    name: "ByteNLearn ERP",
    image: "/products/erp.svg",
    tagline: "Unify inventory, billing, procurement, and accounts in one place.",
    summary:
      "An end-to-end Enterprise Resource Planning suite designed for growing businesses to control stock across warehouses, generate GST-ready invoices, and track branch-level P&L.",
    highlights: [
      "Multi-Warehouse Inventory & Low-Stock Alerts",
      "GST Invoicing, Purchase Orders & Vendor Ledger",
      "Role-Based Approvals & Multi-Branch Control",
      "Real-Time Financial Reports & Exportable Audits",
    ],
    stack: ["React.js", "TypeScript", "PostgreSQL", "Docker"],
    badge: "Enterprise",
  },
  {
    id: "hrms",
    num: "03",
    category: "People & HR",
    filterKey: "operations",
    name: "PulseHR & Payroll",
    image: "/products/hrms.svg",
    tagline: "Effortless attendance, shift rosters, and one-click monthly payroll.",
    summary:
      "Complete workforce management for hybrid and on-site teams—covering employee onboarding, geo-fenced mobile check-ins, leave approvals, and automated salary slips.",
    highlights: [
      "Geo-Fenced Mobile & Biometric Attendance Sync",
      "Automated Payroll, Payslips, PF & TDS Calculations",
      "Leave, Shift Scheduling & Expense Reimbursements",
      "Employee Self-Service Web & Mobile Portal",
    ],
    stack: ["Next.js", "React Native", "Node.js", "AWS"],
    badge: "Popular",
  },
  {
    id: "lms",
    num: "04",
    category: "EdTech & Training",
    filterKey: "education",
    name: "LearnFlow LMS",
    image: "/products/lms.svg",
    tagline: "Launch branded courses, cohorts, and corporate training portals.",
    summary:
      "A modern Learning Management System for institutes and enterprises to deliver recorded & live classes, conduct online assessments, collect fees, and issue verified certificates.",
    highlights: [
      "Course Builder with Video Hosting & Drip Content",
      "Automated Quizzes, Assignments & Progress Reports",
      "Integrated Fee Checkout (Razorpay / Stripe)",
      "Branded Mobile App & Auto-Generated Certificates",
    ],
    stack: ["Next.js", "React Native", "Python", "MongoDB"],
    badge: "Ready to Deploy",
  },
  {
    id: "ai-desk",
    num: "05",
    category: "AI & Automation",
    filterKey: "ai",
    name: "ByteDesk AI",
    image: "/products/ai-desk.svg",
    tagline: "24/7 intelligent customer support & lead qualification engine.",
    summary:
      "An AI-powered helpdesk and chat assistant trained on your business documents—answering customer queries on web & WhatsApp while syncing qualified leads straight into your CRM.",
    highlights: [
      "Custom Knowledge-Base (RAG) Instant Responses",
      "Smart Ticket Routing & Seamless Human Handoff",
      "Direct CRM Lead Capture on Web & WhatsApp",
      "Resolution Analytics & Multi-Language Support",
    ],
    stack: ["Python", "FastAPI", "AI / RAG", "Redis"],
    badge: "AI Powered",
  },
];

const FILTERS = [
  { id: "all", label: "All Products" },
  { id: "sales", label: "CRM & Sales" },
  { id: "operations", label: "ERP & HR" },
  { id: "education", label: "EdTech & LMS" },
  { id: "ai", label: "AI & Automation" },
];

export default function ProductsPage() {
  const [filter, setFilter] = useState("all");

  const filteredProducts =
    filter === "all" ? PRODUCTS : PRODUCTS.filter((p) => p.filterKey === filter);

  return (
    <Layout>
      <Head>
        <title>Products — ByteNLearn | CRM, ERP, HRMS, LMS & AI Solutions</title>
        <meta
          name="description"
          content="Explore ByteNLearn's ready-to-customize software products: CRM, ERP, HRMS & Payroll, LMS, and AI Support Desk."
        />
      </Head>

      {/* Page Hero Header */}
      <section className="products-hero">
        <div className="products-hero-copy">
          <p className="eyebrow">
            <span className="eyebrow-line"></span>02 / Software Products
          </p>
          <h1 className="page-title">
            Ready-to-scale business <br />
            <span className="highlight">products.</span>
          </h1>
          <p className="page-sub">
            Battle-tested platforms—from CRM and ERP to HRMS, LMS, and AI automation—customizable to
            your workflows, branding, and infrastructure.
          </p>

          {/* Filter Tabs */}
          <div className="work-filter-bar">
            {FILTERS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`filter-tab-btn ${filter === tab.id ? "active" : ""}`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="products-hero-visual">
          <Image
            src="/products/products-hero.jpg"
            alt="ByteNLearn Business Software Suite"
            fill
            sizes="(max-width: 900px) 100vw, 390px"
            className="products-hero-img"
            priority
          />
        </div>
      </section>

      {/* Products Grid */}
      <section className="section" style={{ paddingTop: "24px" }}>
        <div className="products-grid">
          {filteredProducts.map((product) => (
            <article key={product.id} className="detailed-service-card product-card">
              <div className="product-card-visual">
                <img
                  src={product.image}
                  alt={`${product.name} interface preview`}
                  className="product-preview-img"
                />
              </div>

              <div className="product-card-body">
                <div>
                  <div className="card-top-bar">
                    <span className="service-big-num">
                      {product.num} · {product.category}
                    </span>
                    <span className="service-category-badge">{product.badge}</span>
                  </div>

                  <h2 className="service-card-title">{product.name}</h2>
                  <p className="service-card-desc">{product.summary}</p>

                  <div className="service-features-wrap">
                    <span className="features-heading">Key Modules</span>
                    <ul className="capabilities-list">
                      {product.highlights.slice(0, 3).map((item) => (
                        <li key={item}>
                          <span className="check-bullet">✓</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="card-tech-footer">
                  <div className="tech-tags-list">
                    {product.stack.slice(0, 3).map((tech) => (
                      <span key={tech} className="tech-tag-pill">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <Link className="card-cta-link" href="/contact">
                    Book demo <span>↗</span>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Deployment & Ownership Highlights */}
      <section
        className="section"
        style={{ background: "rgba(0, 96, 250, 0.03)", borderTop: "1px solid var(--line)" }}
      >
        <div className="section-head">
          <div>
            <p className="eyebrow">Built Around Your Business</p>
            <h2>Deploy fast, customize freely.</h2>
          </div>
          <p className="section-intro">
            Start with our proven core modules and tailor permissions, workflows, and integrations
            without starting from scratch.
          </p>
        </div>

        <div className="standards-grid">
          <div className="standard-box page-card">
            <h3>White-Label Ready</h3>
            <p>
              Run under your own domain, brand identity, custom roles, and tailored business rules.
            </p>
          </div>
          <div className="standard-box page-card">
            <h3>Cloud or On-Premise</h3>
            <p>
              Deploy on AWS, Vercel, or your private servers with automated backups and strict RBAC.
            </p>
          </div>
          <div className="standard-box page-card">
            <h3>API & WhatsApp Native</h3>
            <p>
              Connect seamlessly with WhatsApp Business, payment gateways, GST APIs, and existing tools.
            </p>
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="cta-banner">
        <h2>Want a live walkthrough of any product?</h2>
        <p>Tell us which system fits your team—we’ll set up a tailored demo and rollout plan.</p>
        <Link className="button dark" href="/contact">
          Request a product demo <span>↗</span>
        </Link>
      </section>
    </Layout>
  );
}
