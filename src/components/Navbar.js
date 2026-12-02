import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const router = useRouter();

  const isActive = (path) => router.pathname === path;

  return (
    <>
      {/* Topline Banner */}
      <div className="topline">
        <span>Independent digital studio</span>
        <span>
          India · Working worldwide <i className="dot" />
        </span>
      </div>

      {/* Main Sticky Navbar */}
      <header className="nav-wrap">
        <nav className="nav">
          <Link className="brand" href="/">
            <Image
              src="/primary-logo-light.png"
              alt="ByteNLearn Logo"
              width={220}
              height={78}
              className="h-11 sm:h-12 w-auto object-contain transition-transform hover:scale-[1.02]"
              priority
            />
          </Link>

          <div className={`nav-links ${menuOpen ? "open" : ""}`}>
            <Link
              href="/services"
              className={isActive("/services") ? "nav-link-active" : ""}
              onClick={() => setMenuOpen(false)}
            >
              Services
            </Link>
            <Link
              href="/products"
              className={isActive("/products") ? "nav-link-active" : ""}
              onClick={() => setMenuOpen(false)}
            >
              Products
            </Link>
            <Link
              href="/work"
              className={isActive("/work") ? "nav-link-active" : ""}
              onClick={() => setMenuOpen(false)}
            >
              Selected work
            </Link>
            <Link
              href="/about"
              className={isActive("/about") ? "nav-link-active" : ""}
              onClick={() => setMenuOpen(false)}
            >
              Studio
            </Link>
          </div>

          <Link className="nav-cta" href="/contact">
            Let’s talk <span>↗</span>
          </Link>

          <button
            className="menu-toggle"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </nav>
      </header>
    </>
  );
}
