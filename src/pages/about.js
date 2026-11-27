import Head from "next/head";
import Link from "next/link";
import Layout from "@/components/Layout";

const PRINCIPLES = [
  {
    num: "01",
    title: "Design with Intent",
    desc: "We don't build features just to fill space. Every button, interaction, and visual element serves a clear purpose for your users and your business.",
  },
  {
    num: "02",
    title: "Engineering Integrity",
    desc: "Clean architecture, modular components, strict typing, and comprehensive testing. We build systems that your team can maintain and extend for years.",
  },
  {
    num: "03",
    title: "Radical Transparency",
    desc: "No technical jargon hiding missed deadlines. You receive direct access to our Git repositories, milestone trackers, and staging builds every sprint.",
  },
  {
    num: "04",
    title: "100% Client IP Ownership",
    desc: "You own every single line of code, database schema, and design asset. No vendor lock-in, no proprietary hostage libraries.",
  },
];

const STEPS = [
  {
    step: "01",
    name: "Listen & Diagnose",
    text: "We deep-dive into your business goals, user bottlenecks, and technical constraints before recommending any framework.",
  },
  {
    step: "02",
    name: "Architect & Shape",
    text: "We deliver an architectural blueprint, database schema, and milestone schedule with fixed deliverables and timelines.",
  },
  {
    step: "03",
    name: "Iterative Engineering",
    text: "Continuous 2-week agile sprints. You test live features on private staging URLs with bi-weekly walkthroughs.",
  },
  {
    step: "04",
    name: "Launch & Support",
    text: "Production deployment, automated CI/CD pipelines, App Store submissions, and post-launch stability support.",
  },
];

export default function AboutPage() {
  return (
    <Layout>
      <Head>
        <title>About Studio — ByteNLearn | Independent Digital Studio</title>
        <meta
          name="description"
          content="Learn about ByteNLearn: an independent software and digital technology studio creating thoughtful web platforms and mobile apps."
        />
      </Head>

      {/* Header */}
      <section className="page-header">
        <p className="eyebrow">
          <span className="eyebrow-line"></span>03 / A Little About Us
        </p>
        <h1 className="page-title">
          Technology should <br />
          make things <span className="highlight">better,</span> <br />
          not just busier.
        </h1>
        <p className="page-sub">
          ByteNLearn is an independent digital studio founded in India, partnering with visionary founders
          and companies worldwide to build high-performance web products and mobile applications.
        </p>
      </section>

      {/* Studio Story Section */}
      <section className="section" style={{ paddingTop: "20px" }}>
        <div className="about-story-grid">
          <div className="story-lead">
            <span className="story-eyebrow">Our Philosophy</span>
            <h2>We believe the best software feels effortless.</h2>
          </div>
          <div className="story-body">
            <p>
              In a world flooded with bloated templates, generic AI wrappers, and complicated tech stacks,
              ByteNLearn was built on a simple premise: <strong>clarity over clutter</strong>.
            </p>
            <p>
              We treat software development as an engineering craft. Whether architecting a real-time SaaS
              dashboard handling thousands of requests per second, or designing a mobile app with fluid
              60fps touch gestures, we focus on what moves your business forward.
            </p>
            <div className="story-stats-strip">
              <div>
                <b>100%</b>
                <small>Bespoke Code</small>
              </div>
              <div>
                <b>&lt;24h</b>
                <small>Inquiry Response</small>
              </div>
              <div>
                <b>Global</b>
                <small>India & Worldwide</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Engineering Principles */}
      <section className="section" style={{ background: "rgba(0, 96, 250, 0.03)", borderTop: "1px solid var(--line)" }}>
        <div className="section-head">
          <div>
            <p className="eyebrow">Core Values</p>
            <h2>How we build things that last.</h2>
          </div>
          <p className="section-intro">
            Principles that guide every architecture decision, code commit, and client interaction.
          </p>
        </div>

        <div className="principles-grid">
          {PRINCIPLES.map((p) => (
            <div key={p.num} className="principle-card page-card">
              <span className="principle-num">{p.num}</span>
              <h3 className="principle-title">{p.title}</h3>
              <p className="principle-desc">{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How We Work */}
      <section className="section" style={{ borderTop: "1px solid var(--line)" }}>
        <div className="section-head">
          <div>
            <p className="eyebrow">Our Process</p>
            <h2>Good work comes from good process.</h2>
          </div>
          <p className="section-intro">
            A clear path from initial conversation to launch day—and beyond.
          </p>
        </div>

        <div className="process-grid">
          {STEPS.map((s) => (
            <div key={s.step} className="process-step page-card">
              <span>{s.step}</span>
              <h3>{s.name}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="cta-banner">
        <h2>Ready to build something meaningful?</h2>
        <p>Let's collaborate on your next digital product.</p>
        <Link className="button dark" href="/contact">
          Get in touch <span>↗</span>
        </Link>
      </section>
    </Layout>
  );
}
