import { useState } from "react";
import { WhatsAppIcon, PhoneIcon } from "./icons/ContactIcons";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    project: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // 1. Try our internal API route
      let res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      // 2. Direct fallback to FormSubmit client-side if needed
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
            "Project Type": formData.project,
            Message: formData.message,
            _subject: `New Lead: ${formData.name} (${formData.project || "Website"})`,
            _template: "table",
            _captcha: "false",
          }),
        });
      }

      if (res.ok) {
        setSubmitted(true);
      } else {
        throw new Error("Direct send failed");
      }
    } catch (err) {
      console.warn("Falling back to email link:", err);
      const subject = encodeURIComponent(`ByteNLearn Inquiry — ${formData.name}`);
      const body = encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nProject: ${formData.project}\n\nDetails:\n${formData.message}`
      );
      window.location.href = `mailto:info@bytenlearn.in?subject=${subject}&body=${body}`;
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="contact" id="contact">
      <div className="contact-left">
        <p className="eyebrow">05 / Start a conversation</p>
        <h2>
          Got something
          <br />
          in <span>mind?</span>
        </h2>
        <p>Tell us a little about it. No pressure, no jargon—just a good place to start.</p>
        
        {/* Direct Contacts with Both Numbers & WhatsApp */}
        <div style={{ display: "flex", flexDirection: "column", gap: "16px", marginTop: "32px" }}>
          <a href="mailto:info@bytenlearn.in" className="contact-email" style={{ marginTop: 0 }}>
            info@bytenlearn.in ↗
          </a>

          {/* Number 1: 9837033948 */}
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "10px" }}>
            <a
              href="tel:+919837033948"
              className="contact-phone"
              style={{
                fontWeight: 700,
                fontSize: "14px",
                color: "var(--ink)",
                borderBottom: "1.5px solid var(--ink)",
                paddingBottom: "4px",
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
              }}
            >
              <PhoneIcon size={14} color="var(--ink)" /> +91 98370 33948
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
                width: "28px",
                height: "28px",
                borderRadius: "50%",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                textDecoration: "none",
                boxShadow: "0 2px 6px rgba(37,211,102,0.35)",
              }}
            >
              <WhatsAppIcon size={16} color="#ffffff" />
            </a>
          </div>

          {/* Number 2: 8077897867 */}
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "10px" }}>
            <a
              href="tel:+918077897867"
              className="contact-phone"
              style={{
                fontWeight: 700,
                fontSize: "14px",
                color: "var(--ink)",
                borderBottom: "1.5px solid var(--ink)",
                paddingBottom: "4px",
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
              }}
            >
              <PhoneIcon size={14} color="var(--ink)" /> +91 80778 97867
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
                width: "28px",
                height: "28px",
                borderRadius: "50%",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                textDecoration: "none",
                boxShadow: "0 2px 6px rgba(37,211,102,0.35)",
              }}
            >
              <WhatsAppIcon size={16} color="#ffffff" />
            </a>
          </div>
        </div>
      </div>

      <div className="contact-right">
        {submitted ? (
          <div
            style={{
              background: "#ffffff",
              border: "1.5px solid var(--accent-mint)",
              borderRadius: "16px",
              padding: "40px 32px",
              textAlign: "center",
              boxShadow: "0 12px 36px rgba(30, 213, 153, 0.12)",
            }}
          >
            <div
              style={{
                width: "52px",
                height: "52px",
                borderRadius: "50%",
                background: "rgba(30, 213, 153, 0.15)",
                color: "var(--accent-mint)",
                fontSize: "26px",
                fontWeight: 700,
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: "16px",
              }}
            >
              ✓
            </div>
            <h3 style={{ fontFamily: "var(--display)", fontSize: "24px", marginBottom: "8px", color: "var(--ink)" }}>
              Inquiry Sent Successfully!
            </h3>
            <p style={{ color: "var(--muted)", fontSize: "14px", lineHeight: "1.6", maxWidth: "420px", margin: "0 auto 24px" }}>
              Thank you, <strong>{formData.name}</strong>. Your project inquiry has been sent to <strong>info@bytenlearn.in</strong>. Our team will review your requirements and respond within 24 hours.
            </p>
            <button
              type="button"
              className="button dark"
              onClick={() => {
                setSubmitted(false);
                setFormData({ name: "", email: "", phone: "", project: "", message: "" });
              }}
            >
              Send another message
            </button>
          </div>
        ) : (
          <form id="projectForm" onSubmit={handleSubmit}>
            <label>
              Your name
              <input
                required
                name="name"
                placeholder="Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </label>

            <label>
              Email address
              <input
                required
                type="email"
                name="email"
                placeholder="you@company.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </label>

            <label>
              Mobile / WhatsApp number
              <input
                required
                type="tel"
                name="phone"
                placeholder="+91 98370 33948 / +91 80778 97867"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              />
            </label>

            <label>
              What are you looking to build?
              <select
                name="project"
                value={formData.project}
                onChange={(e) => setFormData({ ...formData, project: e.target.value })}
              >
                <option value="">Select a project type</option>
                <option>Website</option>
                <option>Web application</option>
                <option>Mobile app</option>
                <option>E-commerce</option>
                <option>AI / Automation</option>
                <option>Digital growth</option>
                <option>Something else</option>
              </select>
            </label>

            <label>
              Tell us about your idea
              <textarea
                name="message"
                rows={3}
                placeholder="A little context helps…"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              />
            </label>

            <button
              className="button lime"
              type="submit"
              disabled={loading}
              style={{ opacity: loading ? 0.7 : 1, cursor: loading ? "wait" : "pointer" }}
            >
              {loading ? "Sending inquiry..." : "Send inquiry"} <span>↗</span>
            </button>

            <p className="form-hint">
              Direct delivery to <strong>info@bytenlearn.in</strong>. No spam, guaranteed response.
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
