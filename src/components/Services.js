import Link from "next/link";

export default function Services() {
  return (
    <section className="services section" id="services">
      <div className="section-head">
        <div>
          <p className="eyebrow">01 / What we do</p>
          <h2>
            Thoughtful digital.
            <br />
            <span>Real-world impact.</span>
          </h2>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "12px", alignItems: "flex-start" }}>
          <p className="section-intro">
            We connect creative thinking with practical technology to solve problems, make work easier,
            and help businesses grow.
          </p>
          <Link href="/services" className="text-link" style={{ color: "var(--primary-blue)" }}>
            Explore full capabilities <span>&rarr;</span>
          </Link>
        </div>
      </div>

      <div className="service-list">
        <Link className="service-row" href="/services">
          <span className="service-num">01</span>
          <div className="service-title">
            <h3>Websites & digital experiences</h3>
            <p>Beautiful, fast, responsive websites that turn your brand into your best first impression.</p>
          </div>
          <span className="service-tags">Web design · Development · SEO</span>
          <span className="row-arrow">↗</span>
        </Link>

        <Link className="service-row" href="/services">
          <span className="service-num">02</span>
          <div className="service-title">
            <h3>Apps & custom software</h3>
            <p>Purpose-built platforms and applications that fit the way your team and customers work.</p>
          </div>
          <span className="service-tags">Web apps · Mobile · SaaS</span>
          <span className="row-arrow">↗</span>
        </Link>

        <Link className="service-row" href="/services">
          <span className="service-num">03</span>
          <div className="service-title">
            <h3>AI & automation</h3>
            <p>Useful AI integrations and smarter workflows—without adding complexity for its own sake.</p>
          </div>
          <span className="service-tags">AI · Integrations · Workflow</span>
          <span className="row-arrow">↗</span>
        </Link>

        <Link className="service-row" href="/services">
          <span className="service-num">04</span>
          <div className="service-title">
            <h3>Digital growth</h3>
            <p>Improve discoverability, performance and the experience that keeps customers moving.</p>
          </div>
          <span className="service-tags">SEO · Optimization · Strategy</span>
          <span className="row-arrow">↗</span>
        </Link>
      </div>
    </section>
  );
}
