import Link from "next/link";

export default function Work() {
  return (
    <section className="work section" id="work">
      {/* Section Head */}
      <div className="section-head work-head">
        <div>
          <p className="eyebrow">02 / Selected work</p>
          <h2>
            Made to move
            <br />
            <span>business forward.</span>
          </h2>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "12px", alignItems: "flex-start" }}>
          <p className="section-intro">
            A few directions we can showcase. Demo concepts are clearly marked until replaced with verified
            client work.
          </p>
          <Link href="/work" className="text-link" style={{ color: "var(--primary-blue)" }}>
            View all projects & case studies <span>&rarr;</span>
          </Link>
        </div>
      </div>

      {/* 4 Attractive Bespoke UI Mockups Grid */}
      <div className="work-grid">
        
        {/* ================= UI 1: E-Commerce Storefront ================= */}
        <article className="project project-large">
          <div className="project-visual visual-commerce">
            <div className="mock-browser">
              <div className="browser-bar">
                <i></i>
                <i></i>
                <i></i>
                <span>brandstore.co</span>
              </div>
              <div className="store-layout">
                <div className="store-copy">
                  <small>New collection / 2026</small>
                  <b>
                    Everyday,
                    <br />
                    reimagined.
                  </b>
                  <Link href="/work">
                    <button type="button">Discover the edit ↗</button>
                  </Link>
                </div>
                <div className="product-blob"></div>
                <div className="product-shelf">
                  <div className="bottle"></div>
                  <div className="jar"></div>
                  <div className="box"></div>
                </div>
              </div>
            </div>
            <span className="concept-tag">DEMO CONCEPT</span>
          </div>
          <div className="project-info">
            <div>
              <h3>Commerce, with character</h3>
              <p>Digital storefront concept · E-commerce</p>
            </div>
            <Link href="/work" className="project-arrow">
              ↗
            </Link>
          </div>
        </article>

        {/* ================= UI 2: SaaS Analytics Dashboard ================= */}
        <article className="project project-small">
          <div className="project-visual visual-dashboard">
            <div className="dash-top">
              <span>Flow / workspace</span>
              <span>•••</span>
            </div>
            <div className="dash-title">
              Your business,
              <br />
              in one view.
            </div>
            <div className="dash-metrics">
              <div>
                <small>Active projects</small>
                <b>08</b>
              </div>
              <div>
                <small>Tasks completed</small>
                <b>72%</b>
              </div>
            </div>
            <div className="dash-chart">
              <span style={{ height: "28%" }}></span>
              <span style={{ height: "45%" }}></span>
              <span style={{ height: "38%" }}></span>
              <span style={{ height: "68%" }}></span>
              <span style={{ height: "51%" }}></span>
              <span style={{ height: "82%" }}></span>
              <span style={{ height: "60%" }}></span>
              <span style={{ height: "95%" }}></span>
            </div>
            <span className="concept-tag">DEMO CONCEPT</span>
          </div>
          <div className="project-info">
            <div>
              <h3>Clarity at a glance</h3>
              <p>Dashboard concept · Web application</p>
            </div>
            <Link href="/work" className="project-arrow">
              ↗
            </Link>
          </div>
        </article>

        {/* ================= UI 3: Native Mobile App ================= */}
        <article className="project project-small">
          <div className="project-visual visual-mobile">
            <div className="mock-phone">
              <div className="phone-island"></div>
              <div className="phone-screen">
                <div className="phone-nav-bar">
                  <span>PulseHealth</span>
                  <span style={{ color: "var(--accent-mint)" }}>● Live Sync</span>
                </div>
                <div className="phone-card-hero">
                  <small>Upcoming Consultation</small>
                  <b>Dr. Elena Vance, MD</b>
                  <Link href="/work">
                    <button type="button">Join Video Call 📹</button>
                  </Link>
                </div>
                <div className="phone-vitals-row">
                  <div className="phone-vital-card">
                    <small>Heart Rate</small>
                    <b style={{ color: "var(--primary-blue)" }}>72 bpm</b>
                  </div>
                  <div className="phone-vital-card">
                    <small>Oxygen (SpO2)</small>
                    <b style={{ color: "var(--accent-mint)" }}>99%</b>
                  </div>
                </div>
                <div className="phone-dock">
                  <span>🏠</span>
                  <span>📊</span>
                  <span>💬</span>
                  <span>⚙️</span>
                </div>
              </div>
            </div>
            <span className="concept-tag">MOBILE APP CONCEPT</span>
          </div>
          <div className="project-info">
            <div>
              <h3>PulseHealth Patient Platform</h3>
              <p>Telemedicine & Health Sync · iOS & Android</p>
            </div>
            <Link href="/work" className="project-arrow">
              ↗
            </Link>
          </div>
        </article>

        {/* ================= UI 4: Cloud & AI Engine Console ================= */}
        <article className="project project-large">
          <div className="project-visual visual-cloud">
            <div className="mock-terminal">
              <div className="terminal-top-bar">
                <i style={{ background: "#ff5f56" }}></i>
                <i style={{ background: "#ffbd2e" }}></i>
                <i style={{ background: "#27c93f" }}></i>
                <span>apex-engine // telemetry stream</span>
                <span className="terminal-live-badge">
                  <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--accent-mint)" }}></span>
                  LIVE
                </span>
              </div>
              <div className="terminal-content">
                <div className="terminal-metrics-duo">
                  <div className="terminal-metric-item">
                    <small>THROUGHPUT</small>
                    <b>54.2k req/s</b>
                  </div>
                  <div className="terminal-metric-item">
                    <small>API LATENCY</small>
                    <b style={{ color: "#38bdf8" }}>&lt;68ms</b>
                  </div>
                </div>

                <div className="terminal-graph-bars">
                  <span style={{ height: "40%" }}></span>
                  <span style={{ height: "65%" }}></span>
                  <span style={{ height: "55%" }}></span>
                  <span style={{ height: "85%" }}></span>
                  <span style={{ height: "70%" }}></span>
                  <span style={{ height: "92%" }}></span>
                  <span style={{ height: "60%" }}></span>
                  <span style={{ height: "98%" }}></span>
                </div>

                <div className="terminal-log-row">
                  <span>&gt; POST /v1/dispatch: 200 OK</span>
                  <span style={{ marginLeft: "auto", color: "var(--accent-mint)" }}>✓ Pipeline Automated</span>
                </div>
              </div>
            </div>
            <span className="concept-tag">CLOUD & AI ENGINE</span>
          </div>
          <div className="project-info">
            <div>
              <h3>Apex Telemetry & Cloud Engine</h3>
              <p>High-volume data pipeline · Microservices & AI</p>
            </div>
            <Link href="/work" className="project-arrow">
              ↗
            </Link>
          </div>
        </article>

      </div>

      <p className="portfolio-note" style={{ marginTop: "40px" }}>
        Portfolio previews above are concept visuals—not claims of completed client projects.{" "}
        <Link href="/work" style={{ color: "var(--primary-blue)", fontWeight: 600 }}>
          Explore full case studies portfolio &rarr;
        </Link>
      </p>
    </section>
  );
}
