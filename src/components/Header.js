import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import Image from "next/image";
import { Menu, X, ChevronRight, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const CTAButton = ({ label = "Contact Us", href = "/contact", full = false }) => (
  <Link 
    href={href} 
    className={`group relative inline-flex items-center justify-center gap-2 rounded-full text-black font-semibold text-xs px-5 py-2.5 overflow-hidden transition-all duration-300 active:scale-[0.98] pointer-events-auto ${full ? "w-full" : ""}`}
  >
    {/* White background by default */}
    <span className="absolute inset-0 w-full h-full bg-white group-hover:opacity-0 transition-opacity duration-300" />
    
    {/* Dynamic shifting gradient background overlay */}
    <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-brand-teal via-brand-orange to-brand-teal bg-[size:200%_auto] opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-out group-hover:animate-shiny" />
    
    <span className="relative z-10 flex items-center justify-center gap-2 text-black group-hover:text-white transition-colors duration-300">
      <Sparkles className="w-3.5 h-3.5 fill-current" />
      <span>{label}</span>
      <ChevronRight className="w-3.5 h-3.5 transition-all duration-300 group-hover:translate-x-[2px]" />
    </span>
  </Link>
);

export default function Header() {
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    // { name: "Portfolio", path: "/portfolio" },
    { name: "Why We", path: "/why-we" },
    // { name: "Team", path: "/team" },
    { name: "Internship", path: "/internship" }
  ];

  return (
    <nav className={`fixed z-50 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
      isScrolled 
        ? "top-4 left-1/2 -translate-x-1/2 w-[92%] max-w-6xl rounded-full border border-white/10 bg-[#0e1014]/75 backdrop-blur-xl py-3.5 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.8)]" 
        : "top-0 left-1/2 -translate-x-1/2 w-full max-w-none rounded-none border-b border-white/0 bg-transparent py-5"
    }`}>
      <div className="max-w-6xl mx-auto w-full px-6 flex items-center justify-between">
        <Link href="/" className="pointer-events-auto flex items-center gap-2 group">
          <Image 
            src="/logo-circle.png" 
            alt="ByteNLearn Logo" 
            width={32} 
            height={32} 
            className="rounded-full transform group-hover:scale-105 transition-transform duration-300"
          />
          <span className="font-heading font-extrabold text-lg tracking-tight text-white uppercase">
            ByteN<span className="text-brand-orange">learn</span>
          </span>
        </Link>

        {/* Desktop Navigation Links */}
        <div 
          className="hidden md:flex gap-1.5 items-center bg-white/[0.02] border border-white/5 rounded-full p-1 backdrop-blur-md relative"
          onMouseLeave={() => setHoveredIndex(null)}
        >
          {navLinks.map((link, idx) => {
            const isActive = router.pathname === link.path;
            return (
              <Link
                key={link.name}
                href={link.path}
                onMouseEnter={() => setHoveredIndex(idx)}
                className={`text-[10px] font-bold uppercase tracking-widest transition-colors duration-300 relative px-4 py-2 rounded-full ${
                  isActive ? "text-brand-teal" : "text-white/70 hover:text-white"
                }`}
              >
                {/* Sliding Hover Underlay Pill */}
                {hoveredIndex === idx && (
                  <motion.span
                    layoutId="navHover"
                    className="absolute inset-0 bg-white/[0.07] rounded-full -z-10"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ type: "spring", stiffness: 350, damping: 28 }}
                  />
                )}

                {/* Text Label */}
                <span className="relative z-10">{link.name}</span>

                {/* Sliding Active Underline */}
                {isActive && (
                  <motion.span
                    layoutId="activeIndicator"
                    className="absolute bottom-1 left-4 right-4 h-[2px] bg-brand-teal rounded-full"
                    transition={{ type: "spring", stiffness: 350, damping: 28 }}
                  />
                )}
              </Link>
            );
          })}
        </div>

        {/* Desktop CTA Button */}
        <div className="hidden md:block">
          <CTAButton label="Contact Us" />
        </div>

        {/* Mobile Menu Icon */}
        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden w-10 h-10 rounded-full border border-white/10 bg-white/5 flex items-center justify-center pointer-events-auto hover:bg-white/10 transition-colors cursor-pointer"
        >
          {mobileMenuOpen ? <X className="w-5 h-5 text-white" /> : <Menu className="w-5 h-5 text-white" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer with AnimatePresence */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Backdrop Blur Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden pointer-events-auto"
            />

            {/* Slide-out Drawer Panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 220 }}
              className="fixed top-0 right-0 h-screen w-[280px] max-w-full bg-[#0e1014]/95 backdrop-blur-2xl border-l border-white/10 p-6 flex flex-col z-50 md:hidden shadow-2xl pointer-events-auto"
            >
              {/* Drawer Header */}
              <div className="flex justify-between items-center mb-8 border-b border-white/5 pb-4">
                <span className="font-heading font-extrabold text-sm tracking-tight text-white uppercase">
                  ByteN<span className="text-brand-orange">learn</span>
                </span>
                <button 
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-8 h-8 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-white pointer-events-auto hover:bg-white/10 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Navigation Links inside Drawer */}
              <div className="flex flex-col gap-4">
                {navLinks.map((link, idx) => {
                  const isActive = router.pathname === link.path;
                  return (
                    <motion.div
                      key={link.name}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.05 }}
                    >
                      <Link
                        href={link.path}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`text-xs font-bold uppercase tracking-widest py-3 block border-b border-white/[0.03] transition-colors ${
                          isActive ? "text-brand-teal" : "text-white/80 hover:text-white"
                        }`}
                      >
                        {link.name}
                      </Link>
                    </motion.div>
                  );
                })}
              </div>

              {/* Action Button inside Drawer */}
              <div className="mt-8">
                <CTAButton label="Contact Us" full />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
}
