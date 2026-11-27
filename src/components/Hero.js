import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="hero">
      {/* ================= LEFT EDITORIAL TYPOGRAPHY ================= */}
      <div className="hero-copy">
        <p className="eyebrow">
          <span className="eyebrow-line"></span>Ideas into digital experiences
        </p>

        <h1>
          We make
          <br />
          digital <span className="highlight">make sense.</span>
        </h1>

        <p className="hero-sub">
          Websites, apps and intelligent tools that help ambitious businesses move forward.
        </p>

        <div className="hero-actions">
          <Link className="button dark" href="/contact">
            Start a project <span>↗</span>
          </Link>
          <Link className="text-link" href="/work">
            Explore our work <span>↓</span>
          </Link>
        </div>

        <div className="hero-footnote">
          <span>
            Design <b>+</b> Technology <b>+</b> Strategy
          </span>
          <span>Scroll to explore ↓</span>
        </div>
      </div>

      {/* ================= RIGHT: HOLOGRAPHIC BRAND CORE & TECH NODES ================= */}
      <div className="hero-art" aria-label="ByteNLearn Holographic Technology Hub">
        {/* Outer Perspective Orbit Rings */}
        <div className="orbit-ring orbit-ring-outer" />
        <div className="orbit-ring orbit-ring-inner" />

        {/* Central Holographic Brand Hub */}
        <div className="brand-core-container">
          <div className="core-ambient-glow" />
          <div className="radar-wave wave-1" />
          <div className="radar-wave wave-2" />

          <div className="brand-core-disc">
            <div className="core-logo-inner">
              <Image
                src="/icon-logo.png"
                alt="ByteNLearn Tech Core"
                width={84}
                height={84}
                className="h-14 w-14 sm:h-18 sm:w-18 object-contain select-none"
                priority
              />
            </div>
          </div>
        </div>

        {/* ================= SATELLITE TECH NODES ================= */}
        <div className="tech-node node-tr">
          <div className="node-icon icon-blue">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
            </svg>
          </div>
          <div className="node-info">
            <small>Web Systems</small>
            <strong>Next.js · React</strong>
          </div>
        </div>

        <div className="tech-node node-bl">
          <div className="node-icon icon-mint">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
            </svg>
          </div>
          <div className="node-info">
            <small>Mobile Apps</small>
            <strong>iOS · Android</strong>
          </div>
        </div>

        <div className="tech-node node-tl">
          <span className="node-sparkle">✳</span>
          <div className="node-info">
            <small>AI & Automation</small>
            <strong>Smart Workflows</strong>
          </div>
        </div>

        <div className="tech-node node-br">
          <div className="node-status-dot" />
          <div className="node-info">
            <small>Cloud Infrastructure</small>
            <strong>&lt;85ms API · 99.9%</strong>
          </div>
        </div>

        <div className="art-label">BN / 001 · CORE HUB</div>
      </div>
    </section>
  );
}
