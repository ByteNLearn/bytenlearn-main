import { useEffect } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { WhatsAppIcon } from "./icons/ContactIcons";

export default function Layout({ children }) {

  useEffect(() => {
    const revealEls = document.querySelectorAll(
      ".section-head, .service-row, .project, .statement h2, .statement-bottom, .process-step, .contact-left, .contact-right, .page-card, .faq-item"
    );

    revealEls.forEach((el) => el.classList.add("reveal"));

    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) =>
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add("visible");
              io.unobserve(e.target);
            }
          }),
        { threshold: 0.12 }
      );
      revealEls.forEach((el) => io.observe(el));
      return () => io.disconnect();
    } else {
      revealEls.forEach((el) => el.classList.add("visible"));
    }
  }, []);

  return (
    <div className="site-wrapper">
      <Navbar />
      <main id="top">{children}</main>
      <Footer />

      {/* Floating Quick WhatsApp Link */}
      <a
        href="https://wa.me/919837033948?text=Hi%20ByteNLearn,%20I%20want%20to%20discuss%20a%20project"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
        title="WhatsApp (+91 98370 33948)"
        style={{
          position: "fixed",
          bottom: "24px",
          right: "24px",
          zIndex: 100,
          background: "#25D366",
          color: "#ffffff",
          borderRadius: "50%",
          width: "56px",
          height: "56px",
          boxShadow: "0 8px 24px rgba(37, 211, 102, 0.45)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          textDecoration: "none",
          transition: "transform 0.2s, box-shadow 0.2s",
        }}
      >
        <WhatsAppIcon size={30} color="#ffffff" />
      </a>
    </div>
  );
}
