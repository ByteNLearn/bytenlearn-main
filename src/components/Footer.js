import Image from "next/image";
import Link from "next/link";
import { WhatsAppIcon, PhoneIcon } from "./icons/ContactIcons";

export default function Footer() {
  const scrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer>
      <div className="footer-main">
        <div>
          <Link className="brand footer-brand" href="/">
            <Image
              src="/dark-bg-full-logo.png"
              alt="ByteNLearn Logo"
              width={200}
              height={71}
              className="h-10 sm:h-11 w-auto object-contain"
            />
          </Link>

          <p style={{ marginTop: "16px" }}>
            Build. Innovate. Grow.
            <br />
            Digital experiences, web platforms & mobile apps.
          </p>
        </div>

        {/* Footer Page Links */}
        <div className="footer-nav-columns">
          <div className="footer-col">
            <span className="footer-col-title">Navigation</span>
            <Link href="/services">Services</Link>
            <Link href="/products">Products</Link>
            <Link href="/work">Selected Work</Link>
            <Link href="/about">About Studio</Link>
            <Link href="/contact">Start a Project</Link>
          </div>

          <div className="footer-col">
            <span className="footer-col-title">Capabilities</span>
            <span>Web Platforms</span>
            <span>Mobile Apps</span>
            <span>Cloud & APIs</span>
            <span>AI Integrations</span>
          </div>

          <div className="footer-col">
            <span className="footer-col-title">Direct Contact</span>
            <a href="mailto:info@bytenlearn.in">info@bytenlearn.in ↗</a>
            
            {/* Number 1 */}
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <a href="tel:+919837033948" style={{ color: "#cbd5e1", display: "inline-flex", alignItems: "center", gap: "6px" }}>
                <PhoneIcon size={13} color="#94a3b8" /> +91 98370 33948
              </a>
              <a
                href="https://wa.me/919837033948"
                target="_blank"
                rel="noopener noreferrer"
                title="WhatsApp"
                aria-label="WhatsApp"
                style={{
                  background: "#25D366",
                  color: "#fff",
                  width: "22px",
                  height: "22px",
                  borderRadius: "50%",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  textDecoration: "none",
                }}
              >
                <WhatsAppIcon size={13} color="#ffffff" />
              </a>
            </div>

            {/* Number 2 */}
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <a href="tel:+918077897867" style={{ color: "#cbd5e1", display: "inline-flex", alignItems: "center", gap: "6px" }}>
                <PhoneIcon size={13} color="#94a3b8" /> +91 80778 97867
              </a>
              <a
                href="https://wa.me/918077897867"
                target="_blank"
                rel="noopener noreferrer"
                title="WhatsApp"
                aria-label="WhatsApp"
                style={{
                  background: "#25D366",
                  color: "#fff",
                  width: "22px",
                  height: "22px",
                  borderRadius: "50%",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  textDecoration: "none",
                }}
              >
                <WhatsAppIcon size={13} color="#ffffff" />
              </a>
            </div>

            <span style={{ color: "var(--accent-mint)", marginTop: "4px" }}>
              ● Available for projects
            </span>
          </div>
        </div>

        <a className="back-top" href="#top" onClick={scrollToTop}>
          Back to top ↑
        </a>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} ByteNLearn</span>
        <span>Independent Digital Studio · India</span>
        <span>Built with intent.</span>
      </div>
    </footer>
  );
}
