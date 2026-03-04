"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FiAward, FiBookOpen, FiZap, FiTarget } from "react-icons/fi";

const pillars = [
    {
        title: "Expert Financial Guidance",
        description: "Decades of combined experience distilling complex financial environments into clear, actionable strategies.",
        icon: <FiAward className="w-6 h-6" />
    },
    {
        title: "Regulatory Excellence",
        description: "Uncompromising adherence to compliance, protecting your business from regulatory liabilities.",
        icon: <FiBookOpen className="w-6 h-6" />
    },
    {
        title: "Startup-Focused Advisory",
        description: "Agile financial frameworks designed specifically to support rapid scaling and investor due diligence.",
        icon: <FiZap className="w-6 h-6" />
    },
    {
        title: "Long Term Wealth Strategy",
        description: "Holistic alignment of corporate structure with personal wealth goals for sustainable prosperity.",
        icon: <FiTarget className="w-6 h-6" />
    }
];

export function WhyChooseUsSection() {
    const containerRef = useRef<HTMLDivElement>(null);
    const leftContentRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);

        const matchMedia = gsap.matchMedia();

        matchMedia.add("(min-width: 1024px)", () => {
            ScrollTrigger.create({
                trigger: containerRef.current,
                start: "top 100px",
                end: "bottom bottom",
                pin: leftContentRef.current,
            });
        });

        return () => matchMedia.revert();
    }, []);

    return (
        <section ref={containerRef} className="py-24 bg-white relative">
            <div className="max-w-7xl mx-auto px-6 md:px-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-12 relative">

                    {/* Left Sticky Content */}
                    <div ref={leftContentRef} className="lg:h-[calc(100vh-200px)] flex flex-col justify-center">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6 w-max"
                        >
                            The Pragvi Advantage
                        </motion.div>

                        <motion.h2
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="text-4xl md:text-5xl lg:text-6xl font-manrope font-extrabold text-secondary mb-6 tracking-tight leading-[1.1]"
                        >
                            Why Partner <br />With Us
                        </motion.h2>

                        <motion.p
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="text-lg text-secondary/70 leading-relaxed mb-10 max-w-md"
                        >
                            We don't just process numbers; we architect financial resilience. Our proactive approach ensures that compliance becomes a strategic advantage rather than an operational burden.
                        </motion.p>
                    </div>

                    {/* Right Scroll Content */}
                    <div className="flex flex-col gap-8 lg:py-24 lg:pb-64">
                        {pillars.map((pillar, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ duration: 0.6, delay: 0.1 }}
                                className="group relative p-8 rounded-2xl bg-muted border border-gray-100 hover:bg-white hover:shadow-2xl hover:shadow-primary/5 transition-all duration-500 overflow-hidden"
                            >
                                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-2xl -translate-y-16 translate-x-16 group-hover:bg-primary/10 transition-colors duration-500" />

                                <div className="flex items-start gap-6 relative z-10">
                                    <div className="w-14 h-14 rounded-xl bg-white shadow-sm flex items-center justify-center text-primary shrink-0 group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-500">
                                        {pillar.icon}
                                    </div>

                                    <div>
                                        <h3 className="font-manrope font-semibold text-2xl mb-3 text-secondary">
                                            {pillar.title}
                                        </h3>
                                        <p className="text-secondary/70 leading-relaxed text-lg">
                                            {pillar.description}
                                        </p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                </div>
            </div>
        </section>
    );
}
