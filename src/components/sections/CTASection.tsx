"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export function CTASection() {
    return (
        <section id="contact" className="py-24 relative overflow-hidden bg-secondary">
            {/* Animated Mesh Gradient Background */}
            <div className="absolute inset-0 z-0 opacity-40">
                <motion.div
                    animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="absolute -top-[50%] -left-[50%] w-[200%] h-[200%] bg-[radial-gradient(ellipse_at_center,rgba(31,143,122,0.3)_0%,rgba(15,23,42,0)_50%)]"
                />
                <motion.div
                    animate={{ x: [-100, 100, -100], y: [-50, 50, -50] }}
                    transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-accent/20 rounded-full blur-[100px]"
                />
            </div>

            <div className="max-w-4xl mx-auto px-6 md:px-12 relative z-10 text-center">
                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-5xl md:text-6xl lg:text-7xl font-manrope font-extrabold text-white mb-8 tracking-tight leading-tight"
                >
                    Ready to Simplify Your <br className="hidden md:block" />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                        Financial Journey?
                    </span>
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="text-xl text-white/70 leading-relaxed mb-12 max-w-2xl mx-auto"
                >
                    Partner with Pragvi IntelliFin to build a robust foundation for long-term growth and bulletproof compliance. Let's discuss your financial strategy.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="flex flex-col sm:flex-row justify-center items-center gap-6"
                >
                    <Link
                        href="mailto:hello@pragvic.com"
                        className="relative group overflow-hidden rounded-full bg-white text-secondary px-10 py-4 text-lg font-bold transition-all shadow-[0_0_40px_-10px_rgba(255,255,255,0.3)] hover:shadow-[0_0_60px_-15px_rgba(255,255,255,0.5)] w-full sm:w-auto inline-block"
                    >
                        <span className="relative z-10 group-hover:text-white transition-colors duration-300 flex items-center justify-center gap-2">
                            Book Consultation
                            <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                        </span>
                        <div className="absolute inset-0 h-full w-full bg-primary scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 ease-out" />
                    </Link>

                    <Link
                        href="tel:+911234567890"
                        className="relative rounded-full bg-white/10 text-white border border-white/20 px-10 py-4 text-lg font-bold transition-all hover:bg-white/20 backdrop-blur-sm w-full sm:w-auto text-center inline-block"
                    >
                        Contact Us
                    </Link>
                </motion.div>
            </div>
        </section>
    );
}
