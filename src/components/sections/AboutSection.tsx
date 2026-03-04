"use client";

import { motion } from "framer-motion";

export function AboutSection() {
    return (
        <section id="about" className="py-24 bg-secondary text-white relative overflow-hidden">
            {/* Abstract Background Element */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/10 blur-[120px] rounded-full -translate-y-1/4 translate-x-1/4 pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center flex-col-reverse lg:flex-row">

                    <div className="order-2 lg:order-1">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-white/90 text-sm font-medium mb-6"
                        >
                            Who We Are
                        </motion.div>

                        <motion.h2
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="text-4xl md:text-5xl lg:text-6xl font-manrope font-extrabold mb-8 tracking-tight leading-[1.1]"
                        >
                            Building Strong <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                                Financial Foundations
                            </span>
                        </motion.h2>

                        <motion.p
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="text-lg md:text-xl text-white/80 leading-relaxed mb-6 max-w-lg"
                        >
                            Pragvi IntelliFin is a financial advisory and compliance consulting firm helping businesses and individuals navigate complex regulatory landscapes.
                        </motion.p>

                        <motion.p
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3 }}
                            className="text-lg text-white/60 leading-relaxed mb-10 max-w-lg"
                        >
                            We combine deep regulatory expertise with forward-thinking strategic financial planning. Our mission is to protect your assets while actively unlocking pathways for sustainable, long-term growth.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.4 }}
                            className="p-8 rounded-2xl bg-white/5 border border-white/10 border-l-4 border-l-primary backdrop-blur-sm shadow-xl max-w-md"
                        >
                            <p className="font-manrope font-semibold text-xl md:text-2xl text-white italic">
                                "Creating Value. Ensuring Compliance."
                            </p>
                        </motion.div>
                    </div>

                    <div className="order-1 lg:order-2 relative h-[400px] lg:h-[600px] rounded-3xl overflow-hidden w-full max-w-lg lg:max-w-none mx-auto lg:mx-0">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="absolute inset-0 border border-white/10 rounded-3xl bg-secondary/50 backdrop-blur flex items-center justify-center overflow-hidden"
                        >
                            {/* Abstract visualization replacing photo */}
                            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-accent/20" />
                            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px]" />
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
                                className="w-96 h-96 rounded-full border border-white/5 flex items-center justify-center relative"
                            >
                                <div className="w-64 h-64 rounded-full border border-white/10 absolute" />
                                <div className="w-32 h-32 rounded-full bg-gradient-to-tr from-primary to-accent opacity-20 blur-xl absolute" />
                            </motion.div>
                        </motion.div>
                    </div>

                </div>
            </div>
        </section>
    );
}
