import { motion } from 'framer-motion';

const services = [
    {
        title: "Web & App Development",
        description: "We build fast, modern websites and mobile apps tailored to your business — not templates, not shortcuts. Every project is designed to work beautifully and perform reliably.",
        highlight: "Cross-Platform",
        points: [
            "Understand your goals & audience",
            "Design wireframes & get approval",
            "Build with React, Next.js, Flutter",
            "Test, launch & hand over"
        ]
    },
    {
        title: "UI/UX Design",
        description: "Good design isn't just about looking nice — it's about making things easy and enjoyable to use. We design interfaces that feel natural, guide users, and convert visitors into customers.",
        highlight: "User First",
        points: [
            "Research your users & competitors",
            "Create wireframes in Figma",
            "Build interactive prototypes",
            "Refine based on your feedback"
        ]
    },
    {
        title: "Social Media Marketing",
        description: "We manage your Instagram, Facebook, and LinkedIn so you don't have to. Consistent posts, engaging content, and a strategy built around your actual business goals — not just likes.",
        highlight: "Brand Growth",
        points: [
            "Audit your current presence",
            "Build a monthly content plan",
            "Create & schedule posts",
            "Track results & improve"
        ]
    },
    {
        title: "Google Ads",
        description: "We run targeted Google Ad campaigns that put your business in front of people already searching for what you offer. Every rupee is tracked, optimised, and put to work efficiently.",
        highlight: "High ROI",
        points: [
            "Keyword & competitor research",
            "Write compelling ad copy",
            "Launch & monitor daily",
            "Optimise for lowest cost per lead"
        ]
    },
    {
        title: "SEO",
        description: "We make sure your website shows up when your customers search on Google. From on-page fixes to local SEO in Moradabad — we build visibility that lasts and doesn't depend on ad spend.",
        highlight: "Long-Term Growth",
        points: [
            "Full SEO audit of your site",
            "Fix technical & on-page issues",
            "Build quality backlinks",
            "Monthly ranking reports"
        ]
    },
    {
        title: "Data Science & Power BI",
        description: "We turn your raw business data into clear dashboards and actionable insights. Whether it's sales trends, customer patterns, or performance reports — we make data easy to understand and use.",
        highlight: "Data-Driven",
        points: [
            "Collect & clean your data",
            "Build models or dashboards",
            "Create interactive Power BI reports",
            "Train your team to use them"
        ]
    },
    {
        title: "Maintenance & Support",
        description: "Your website needs ongoing attention — updates, security patches, speed fixes, and content changes. We handle all of it so you can focus on running your business without worrying about your site.",
        highlight: "24/7 Support",
        points: [
            "Monthly health checks",
            "Security & plugin updates",
            "Speed & performance fixes",
            "Priority support when needed"
        ]
    },
    {
        title: "Internship Programs",
        description: "For students who want real experience — not just a certificate. Our internships put you on actual live projects from day one. You'll leave with a portfolio, confidence, and skills that employers actually want.",
        highlight: "Learn by Doing",
        points: [
            "Apply & get shortlisted",
            "Join your track (Web / App / Design)",
            "Work on real client projects",
            "Get certified & job-ready"
        ]
    }
];

export default function Services() {
    return (
        <section id="services" className="py-16 md:py-24 bg-brand-white dark:bg-brand-black relative overflow-hidden transition-colors duration-500">
            {/* Background Atmosphere */}
            <div className="absolute top-1/2 left-0 w-[600px] h-[600px] bg-brand-orange/5 blur-[120px] rounded-full -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-brand-pink/5 blur-[120px] rounded-full translate-x-1/4 pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="max-w-full mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="mb-12 text-right"
                    >
                        <h2 className="text-4xl md:text-6xl font-display font-bold text-brand-black dark:text-brand-white tracking-tighter">
                            Premium <span className="text-brand-orange">Services</span>
                        </h2>
                        <div className="h-1 w-24 bg-brand-orange ml-auto mt-2 rounded-full" />
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {services.map((service, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.05, duration: 0.8 }}
                                className="group relative p-6 md:p-8 rounded-[32px] md:rounded-[40px] border border-brand-black/5 dark:border-brand-white/10 bg-brand-white/40 dark:bg-brand-white/5 backdrop-blur-2xl hover:bg-brand-white/60 dark:hover:bg-brand-white/10 transition-all duration-500 shadow-lg overflow-hidden flex flex-col h-full"
                            >
                                {/* Subtle Numbering Overlay */}
                                <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity pointer-events-none">
                                    <span className="text-[80px] md:text-[100px] font-display font-bold text-brand-black dark:text-brand-white leading-none tracking-tighter">
                                        0{index + 1}
                                    </span>
                                </div>

                                <div className="relative z-10 flex flex-col h-full">
                                    <div className="mb-4">
                                        <span className="inline-block px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-brand-orange border border-brand-orange/30 rounded-full bg-brand-orange/5">
                                            {service.highlight}
                                        </span>
                                    </div>

                                    <h3 className="text-2xl md:text-3xl font-display font-bold mb-4 text-brand-black dark:text-brand-white tracking-tight group-hover:text-brand-orange transition-colors duration-500 line-clamp-2">
                                        {service.title}
                                    </h3>

                                    <p className="text-sm md:text-base opacity-70 font-body leading-relaxed text-brand-black dark:text-brand-white mb-6 flex-grow line-clamp-4">
                                        {service.description}
                                    </p>

                                    <ul className="space-y-2.5 pt-6 border-t border-brand-black/5 dark:border-brand-white/10">
                                        {service.points.map((point, pIndex) => (
                                            <li key={pIndex} className="flex items-start gap-3 text-xs md:text-sm font-body text-brand-black/80 dark:text-brand-white/80 group/point">
                                                <span className="w-1.5 h-1.5 rounded-full bg-brand-orange flex-shrink-0 mt-1.5 group-hover/point:scale-125 transition-transform" />
                                                <span className="leading-snug">{point}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2, duration: 0.8 }}
                        className="mt-20 p-8 md:p-16 rounded-[40px] md:rounded-[64px] bg-brand-black dark:bg-brand-white/5 border border-brand-white/10 relative overflow-hidden group shadow-2xl"
                    >
                        {/* Decorative background elements */}
                        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-brand-orange/10 blur-[100px] rounded-full translate-x-1/2 -translate-y-1/2 group-hover:scale-110 transition-transform duration-700" />
                        
                        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
                            <div className="max-w-2xl text-center md:text-left">
                                <h2 className="text-3xl md:text-5xl font-display font-bold text-brand-white mb-6 leading-tight tracking-tight">
                                    Not sure which <span className="text-brand-orange text-glow-orange">service</span> you need?
                                </h2>
                                <p className="text-lg md:text-xl text-brand-white/70 font-body leading-relaxed">
                                    Tell us about your business and we'll guide you to the right solution — no pressure, no jargon.
                                </p>
                            </div>
                            
                            <motion.a
                                href="https://wa.me/919837033948"
                                target="_blank"
                                rel="noopener noreferrer"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="px-10 py-5 bg-brand-orange text-brand-white font-display font-bold text-lg uppercase tracking-widest rounded-2xl shadow-[0_0_20px_rgba(255,102,0,0.4)] hover:shadow-[0_0_30px_rgba(255,102,0,0.6)] transition-all flex items-center gap-3 group/btn"
                            >
                                Get Free Advice
                                <svg 
                                    className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" 
                                    fill="none" 
                                    stroke="currentColor" 
                                    viewBox="0 0 24 24"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                            </motion.a>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
