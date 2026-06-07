import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin, ArrowRight, MessageSquare } from "lucide-react";

// Inline brand SVGs since Lucide-react v4+ doesn't export them by default
const GithubIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const TwitterIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const LinkedinIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const servicesList = [
    { name: "Web Development", path: "/services#web" },
    { name: "Mobile App Development", path: "/services#mobile" },
    { name: "Data Science & Power BI", path: "/services#data" },
    { name: "Digital Marketing & SEO", path: "/services#marketing" },
    { name: "Custom Software Solutions", path: "/services#custom" },
  ];

  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Our Services", path: "/services" },
    { name: "Why We", path: "/why-we" },
    // { name: "Our Work (Portfolio)", path: "/portfolio" },
    { name: "Internship Program", path: "/internship" },
    { name: "Contact Us", path: "/contact" },
  ];

  const Logo = () => (
    <div className="flex items-center gap-2 mb-4">
      <Image
        src="/logo-circle.png"
        alt="ByteNLearn Logo"
        width={28}
        height={28}
        className="rounded-full"
      />
      <span className="font-heading font-bold text-lg tracking-tight text-slate-100">
        ByteN<span className="text-brand-orange">learn</span>
      </span>
    </div>
  );

  return (
    <footer className="relative bg-slate-950 border-t border-slate-900 pt-16 pb-8 overflow-hidden z-10">
      {/* Background soft glow lines */}
      <div className="absolute right-0 bottom-0 w-96 h-96 bg-brand-orange/5 rounded-full blur-[100px] pointer-events-none -z-10" />
      <div className="absolute left-0 bottom-0 w-96 h-96 bg-brand-teal/5 rounded-full blur-[100px] pointer-events-none -z-10" />

      {/* Aesthetic orange/teal top linear border accent */}
      <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-brand-teal via-slate-800 to-brand-orange" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Column 1: Info & Pitch */}
          <div>
            <Logo />
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              ByteNLearn is a modern software, web development, and data science agency. We partner with businesses, local startups, and students to build premium digital products.
            </p>
            {/* <div className="flex gap-4">
              <a href="#" className="w-9 h-9 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-brand-teal hover:border-brand-teal transition-colors">
                <GithubIcon className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-brand-orange hover:border-brand-orange transition-colors">
                <TwitterIcon className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-brand-teal hover:border-brand-teal transition-colors">
                <LinkedinIcon className="w-4 h-4" />
              </a>
            </div> */}
          </div>

          {/* Column 2: Services list */}
          <div>
            <h4 className="font-heading font-semibold text-slate-100 mb-6 text-sm uppercase tracking-wider">Our Services</h4>
            <ul className="flex flex-col gap-3">
              {servicesList.map((service, idx) => (
                <li key={idx}>
                  <Link href={service.path} className="text-slate-400 text-sm hover:text-brand-teal transition-colors flex items-center group">
                    <ArrowRight className="w-3.5 h-3.5 mr-1.5 opacity-0 -ml-3.5 group-hover:opacity-100 group-hover:ml-0 transition-all duration-200 text-brand-teal" />
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Quick Links */}
          <div>
            <h4 className="font-heading font-semibold text-slate-100 mb-6 text-sm uppercase tracking-wider">Quick Links</h4>
            <ul className="flex flex-col gap-3">
              {quickLinks.map((link, idx) => (
                <li key={idx}>
                  <Link href={link.path} className="text-slate-400 text-sm hover:text-brand-orange transition-colors flex items-center group">
                    <ArrowRight className="w-3.5 h-3.5 mr-1.5 opacity-0 -ml-3.5 group-hover:opacity-100 group-hover:ml-0 transition-all duration-200 text-brand-orange" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Coordinate */}
          <div>
            <h4 className="font-heading font-semibold text-slate-100 mb-6 text-sm uppercase tracking-wider">Contact Us</h4>
            <ul className="flex flex-col gap-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-brand-teal shrink-0 mt-0.5" />
                <span className="text-slate-400 text-sm leading-relaxed">
                  Moradabad, Uttar Pradesh, <br />
                  India - 244001
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-brand-orange shrink-0" />
                <div className="flex flex-col">
                  <a href="tel:+919837033948" className="text-slate-300 text-sm hover:text-brand-orange transition-colors font-medium">
                    +91 98370 33948
                  </a>
                  <a href="tel:+918077897867" className="text-slate-300 text-sm hover:text-brand-orange transition-colors font-medium">
                    +91 80778 97867
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-brand-teal shrink-0" />
                <a href="mailto:bytenlearn@gmail.com" className="text-slate-300 text-sm hover:text-brand-teal transition-colors font-medium break-all">
                  bytenlearn@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-slate-900/60 pt-8 mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <p className="text-slate-500 text-xs">
            &copy; {currentYear} ByteNLearn IT Solutions. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-slate-500">
            <a href="#" className="hover:text-brand-teal transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-brand-orange transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-brand-teal transition-colors">Refund Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
