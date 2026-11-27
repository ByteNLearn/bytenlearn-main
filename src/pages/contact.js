import { useState } from "react";
import Head from "next/head";
import Layout from "@/components/Layout";
import { WhatsAppIcon, PhoneIcon } from "@/components/icons/ContactIcons";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    projectType: "Website / Landing",
    budget: "$2,000 - $5,000 (Standard project)",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // 1. Send via local Next.js API route
      let res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          project: formData.projectType,
          budget: formData.budget,
          message: formData.message,
        }),
      });

      // 2. Direct fallback to FormSubmit client-side if API fails
      if (!res.ok) {
        res = await fetch("https://formsubmit.co/ajax/1d68a5a46d226f81dddd923b0685404c", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            Name: formData.name,
            Email: formData.email,
            "Phone / WhatsApp": formData.phone,
            "Project Type": formData.projectType,
            "Estimated Budget": formData.budget,
            Message: formData.message,
            _subject: `New Lead: ${formData.name} (${formData.projectType})`,
            _template: "table",
            _captcha: "false",
          }),
        });
      }

      if (res.ok) {
        setSubmitted(true);
      } else {
        throw new Error("Delivery failed");
      }
    } catch (err) {
      console.warn("Falling back to email link:", err);
      const subject = encodeURIComponent(`ByteNLearn Inquiry — ${formData.name}`);
      const body = encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nProject: ${formData.projectType}\nBudget: ${formData.budget}\n\nOverview:\n${formData.message}`
      );
      window.location.href = `mailto:info@bytenlearn.in?subject=${subject}&body=${body}`;
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <Head>
        <title>Contact — ByteNLearn | Start a Project</title>
        <meta
          name="description"
          content="Start a conversation with ByteNLearn. Inquire about custom web development, mobile apps, or software engineering."
        />
      </Head>

      <section className="contact-page-hero">
        <div className="contact-container">
          {/* Left Column: Direct Inquiries & Promises */}
          <div className="contact-left-col">
            <p className="eyebrow">
              <span className="eyebrow-line"></span>04 / Start a Conversation
            </p>
            <h1 className="contact-main-heading">
              Got something <br />
              in <span className="highlight">mind?</span>
            </h1>

            <p className="contact-lead-text">
              Tell us a little about your product, timeline, or idea. No aggressive sales pitches,
              no jargon—just a clear technical feasibility discussion.
            </p>

            <div className="contact-direct-links">
              <div className="contact-detail-row">
                <span className="detail-label">Direct Email</span>
                <a href="mailto:info@bytenlearn.in" className="detail-value-link">
                  info@bytenlearn.in ↗
                </a>
              </div>

              {/* Direct Phone & WhatsApp: Both Numbers */}
              <div className="contact-detail-row">
                <span className="detail-label">Direct Phone & WhatsApp</span>
                <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginTop: "8px" }}>
                  {/* Number 1 */}
                  <div style={{ display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
                    <a
                      href="tel:+919837033948"
                      className="detail-value-link"
                      style={{ fontSize: "16px", display: "inline-flex", alignItems: "center", gap: "8px" }}
                    >
                      <PhoneIcon size={16} color="var(--primary-blue)" /> +91 98370 33948
                    </a>
                    <a
                      href="https://wa.me/919837033948?text=Hi%20ByteNLearn,%20I%20want%20to%20discuss%20a%20project"
                      target="_blank"
                      rel="noopener noreferrer"
                      title="WhatsApp"
                      aria-label="WhatsApp"
                      style={{
                        background: "#25D366",
                        color: "#fff",
                        width: "32px",
                        height: "32px",
                        borderRadius: "50%",
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textDecoration: "none",
                        boxShadow: "0 3px 8px rgba(37,211,102,0.35)",
                      }}
                    >
                      <WhatsAppIcon size={18} color="#ffffff" />
                    </a>
                  </div>

                  {/* Number 2 */}
                  <div style={{ display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
                    <a
                      href="tel:+918077897867"
                      className="detail-value-link"
                      style={{ fontSize: "16px", display: "inline-flex", alignItems: "center", gap: "8px" }}
                    >
                      <PhoneIcon size={16} color="var(--primary-blue)" /> +91 80778 97867
                    </a>
                    <a
                      href="https://wa.me/918077897867?text=Hi%20ByteNLearn,%20I%20want%20to%20discuss%20a%20project"
                      target="_blank"
                      rel="noopener noreferrer"
                      title="WhatsApp"
                      aria-label="WhatsApp"
                      style={{
                        background: "#25D366",
                        color: "#fff",
                        width: "32px",
                        height: "32px",
                        borderRadius: "50%",
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textDecoration: "none",
                        boxShadow: "0 3px 8px rgba(37,211,102,0.35)",
                      }}
                    >
                      <WhatsAppIcon size={18} color="#ffffff" />
                    </a>
                  </div>
                </div>
              </div>

              <div className="contact-detail-row">
                <span className="detail-label">Response Guarantee</span>
                <span className="detail-value-text">Within 24 hours with feasibility review</span>
              </div>

              <div className="contact-detail-row">
                <span className="detail-label">Location</span>
                <span className="detail-value-text">India · Collaborating Worldwide</span>
              </div>

              <div className="contact-detail-row">
                <span className="detail-label">NDA & Confidentiality</span>
                <span className="detail-value-text">Mutual NDA executed on request before kick-off</span>
              </div>
            </div>
          </div>

          {/* Right Column: Project Planner Form */}
          <div className="contact-form-card page-card">
            {submitted ? (
              <div className="form-success-box" style={{ textAlign: "center", padding: "40px 24px" }}>
                <div
                  style={{
                    width: "56px",
                    height: "56px",
                    borderRadius: "50%",
                    background: "rgba(30, 213, 153, 0.15)",
                    color: "var(--accent-mint)",
                    fontSize: "28px",
                    fontWeight: 700,
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: "16px",
                  }}
                >
                  ✓
                </div>
                <h3 style={{ fontFamily: "var(--display)", fontSize: "26px", marginBottom: "10px", color: "var(--ink)" }}>
                  Inquiry Received!
                </h3>
                <p style={{ color: "var(--muted)", fontSize: "15px", lineHeight: "1.6", maxWidth: "440px", margin: "0 auto 24px" }}>
                  Thank you, <strong>{formData.name}</strong>. Your project inquiry has been sent to{" "}
                  <strong>info@bytenlearn.in</strong>. Our team will review your requirements and reach out within 24 hours.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({
                      name: "",
                      email: "",
                      phone: "",
                      projectType: "Website / Landing",
                      budget: "$2,000 - $5,000 (Standard project)",
                      message: "",
                    });
                  }}
                  className="button dark"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-custom-form">
                {/* Project Category Selection */}
                <div className="form-group">
                  <label>What are you looking to build?</label>
                  <div className="pill-choice-grid">
                    {[
                      "Website / Landing",
                      "Web Application (SaaS)",
                      "Mobile App (iOS/Android)",
                      "AI & Automation",
                      "Full-Stack Solution",
                      "Consulting & Audit",
                    ].map((type) => (
                      <button
                        type="button"
                        key={type}
                        onClick={() => setFormData({ ...formData, projectType: type })}
                        className={`pill-choice-btn ${formData.projectType === type ? "selected" : ""}`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Name & Email */}
                <div className="form-row-two">
                  <div className="form-group">
                    <label>Your Name *</label>
                    <input
                      required
                      placeholder="Jane Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Work Email *</label>
                    <input
                      required
                      type="email"
                      placeholder="jane@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>
                </div>

                {/* Mobile / WhatsApp Number Field */}
                <div className="form-group">
                  <label>Mobile / WhatsApp Number *</label>
                  <input
                    required
                    type="tel"
                    placeholder="+91 98370 33948 / +91 80778 97867"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>

                {/* Timeline / Budget */}
                <div className="form-group">
                  <label>Approximate Budget / Timeline</label>
                  <select
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                  >
                    <option>&lt; $2,000 (Small sprint or MVP)</option>
                    <option>$2,000 - $5,000 (Standard project)</option>
                    <option>$5,000 - $15,000 (Full-scale Web/Mobile platform)</option>
                    <option>$15,000+ (Enterprise / Multi-tenant system)</option>
                  </select>
                </div>

                {/* Project Details */}
                <div className="form-group">
                  <label>Tell us about your project</label>
                  <textarea
                    rows={4}
                    placeholder="Briefly describe what you're building, key features, and target launch timeline..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  />
                </div>

                <button
                  type="submit"
                  className="button dark"
                  disabled={loading}
                  style={{ width: "100%", justifyContent: "center", opacity: loading ? 0.7 : 1, cursor: loading ? "wait" : "pointer" }}
                >
                  {loading ? "Submitting inquiry..." : "Send inquiry"} <span>↗</span>
                </button>
                <p className="form-hint" style={{ textAlign: "center", marginTop: "10px" }}>
                  Direct delivery to <strong>info@bytenlearn.in</strong>. Free & 100% confidential.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="section" style={{ borderTop: "1px solid var(--line)" }}>
        <div className="section-head">
          <div>
            <p className="eyebrow">Common Questions</p>
            <h2>Frequently asked questions.</h2>
          </div>
        </div>

        <div className="faq-grid">
          <div className="faq-item page-card">
            <h4>How do you structure project billing?</h4>
            <p>
              We operate on either milestone-based fixed scope (ideal for well-defined MVPs) or flexible
              bi-weekly dedicated engineering sprints (best for evolving products).
            </p>
          </div>

          <div className="faq-item page-card">
            <h4>Who owns the code and intellectual property?</h4>
            <p>
              You do, 100%. Upon milestone completion, all source code, Git repositories, deployment
              credentials, and design assets are fully transferred to your ownership.
            </p>
          </div>

          <div className="faq-item page-card">
            <h4>How fast can we kick off?</h4>
            <p>
              After an initial feasibility call and architecture alignment, we typically kick off Sprint 1
              within 5 to 7 business days.
            </p>
          </div>

          <div className="faq-item page-card">
            <h4>Do you provide ongoing maintenance post-launch?</h4>
            <p>
              Yes. Every project includes a 30-day post-launch warranty, with optional ongoing retainer
              packages for updates, monitoring, and feature iteration.
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
}
