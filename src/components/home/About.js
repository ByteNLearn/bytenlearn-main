import { motion } from 'framer-motion';

export default function About({ city = "Moradabad" }) {
    return (
        <section id="about" className="py-24 md:py-40 bg-brand-white dark:bg-brand-black relative overflow-hidden transition-colors duration-500">
            {/* Background Glows for "Midnight Aurora" feel */}
            <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-brand-orange/10 blur-[140px] rounded-full -translate-y-1/2 pointer-events-none" />
            <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-brand-pink/10 blur-[140px] rounded-full translate-y-1/2 pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="max-w-7xl mx-auto"
                >
                    <div className="relative p-10 md:p-16 lg:p-24 rounded-[40px] md:rounded-[80px] border border-brand-black/5 dark:border-brand-white/10 bg-brand-white/40 dark:bg-brand-white/5 backdrop-blur-2xl shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] dark:shadow-[0_32px_64px_-16px_rgba(0,0,0,0.5)] overflow-hidden">
                        {/* Inner Gradient Flash */}
                        <div className="absolute -top-32 -right-32 w-80 h-80 bg-gradient-to-br from-brand-orange/20 to-transparent blur-3xl rounded-full" />

                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16 items-start text-left mb-24">
                            {/* Who We Are */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.2, duration: 0.6 }}
                            >
                                <h2 className="text-3xl md:text-4xl font-display font-bold mb-6 text-brand-black dark:text-brand-white tracking-tight">
                                    Who We <span className="text-brand-orange drop-shadow-sm">Are</span>
                                </h2>
                                <p className="text-lg font-body text-brand-black/70 dark:text-brand-white/80 leading-relaxed">
                                    Based in Moradabad, ByteNLearn is a youthful, motivated IT staff. We collaborate with students, local companies, and entrepreneurs to create effective digital products and memorable learning opportunities.
                                </p>
                            </motion.div>

                            {/* What We Think */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.4, duration: 0.6 }}
                            >
                                <h2 className="text-3xl md:text-4xl font-display font-bold mb-6 text-brand-black dark:text-brand-white tracking-tight">
                                    What We <span className="text-brand-pink drop-shadow-sm">Think</span>
                                </h2>
                                <p className="text-lg font-body text-brand-black/70 dark:text-brand-white/80 leading-relaxed">
                                    The finest solutions are straightforward and designed with actual people in mind. We concentrate on work that solves real problems rather than merely looks good on a screen, whether it's a student's first project or a company website.
                                </p>
                            </motion.div>

                            {/* Our Goal */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.6, duration: 0.6 }}
                            >
                                <h2 className="text-3xl md:text-4xl font-display font-bold mb-6 text-brand-black dark:text-brand-white tracking-tight">
                                    Our <span className="text-brand-orange drop-shadow-sm">Goal</span>
                                </h2>
                                <p className="text-lg font-body text-brand-black/70 dark:text-brand-white/80 leading-relaxed">
                                    ByteNLearn was designed with learning and development in mind. We invest in your objectives and remain a partner even after launch—we don't just provide projects.
                                </p>
                            </motion.div>
                        </div>

                        {/* Stats Section */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 pt-16 border-t border-brand-black/10 dark:border-brand-white/10">
                            <motion.div
                                whileHover={{ scale: 1.05 }}
                                className="group cursor-default lg:text-left"
                            >
                                <h4 className="text-6xl md:text-7xl font-display font-bold text-brand-orange mb-3 transition-transform duration-500 group-hover:scale-110">10+</h4>
                                <p className="font-bold uppercase tracking-[0.3em] text-[10px] md:text-xs text-brand-black/40 dark:text-brand-white/40 group-hover:text-brand-orange transition-colors duration-500">Years Experience</p>
                            </motion.div>
                            <motion.div
                                whileHover={{ scale: 1.05 }}
                                className="group cursor-default lg:text-left"
                            >
                                <h4 className="text-6xl md:text-7xl font-display font-bold text-brand-pink mb-3 transition-transform duration-500 group-hover:scale-110">50+</h4>
                                <p className="font-bold uppercase tracking-[0.3em] text-[10px] md:text-xs text-brand-black/40 dark:text-brand-white/40 group-hover:text-brand-pink transition-colors duration-500">Global Projects</p>
                            </motion.div>
                            <div className="hidden lg:block"></div>
                            <div className="hidden lg:block"></div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
