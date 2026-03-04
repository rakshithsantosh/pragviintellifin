"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const steps = [
    {
        title: "Consultation",
        description: "Understanding financial goals and business challenges.",
    },
    {
        title: "Analysis",
        description: "Evaluating financial structure and regulatory requirements.",
    },
    {
        title: "Strategy",
        description: "Designing structured financial and compliance frameworks.",
    },
    {
        title: "Execution",
        description: "Implementing solutions and ensuring long-term growth.",
    },
];

export function ProcessSection() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start center", "end center"],
    });

    const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1]);

    return (
        <section ref={containerRef} className="py-24 bg-white relative">
            <div className="max-w-7xl mx-auto px-6 md:px-12">
                <div className="text-center mb-24">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6"
                    >
                        Our Approach
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-5xl font-manrope font-bold text-secondary tracking-tight max-w-2xl mx-auto leading-tight"
                    >
                        A Strategic Process for Sustainable Growth
                    </motion.h2>
                </div>

                <div className="relative max-w-5xl mx-auto">
                    {/* Animated Line */}
                    <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-1 bg-gray-100 -translate-x-1/2 rounded-full overflow-hidden">
                        <motion.div
                            className="absolute top-0 left-0 w-full bg-primary origin-top"
                            style={{ scaleY: pathLength }}
                        />
                    </div>

                    <div className="space-y-20 relative z-10">
                        {steps.map((step, index) => {
                            const isEven = index % 2 === 0;
                            return (
                                <div key={index} className={`flex flex-col md:flex-row items-center gap-8 md:gap-16 ${!isEven ? 'md:flex-row-reverse' : ''}`}>

                                    {/* Content Space */}
                                    <div className={`w-full md:w-1/2 pl-20 md:pl-0 ${!isEven ? 'md:text-left' : 'md:text-right'}`}>
                                        <motion.div
                                            initial={{ opacity: 0, x: !isEven ? -50 : 50 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            viewport={{ once: true, margin: "-100px" }}
                                            transition={{ duration: 0.6, delay: 0.2 }}
                                            className="p-8 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 group"
                                        >
                                            <h3 className="font-manrope font-bold text-2xl text-secondary mb-3 group-hover:text-primary transition-colors">
                                                {step.title}
                                            </h3>
                                            <p className="text-secondary/70 leading-relaxed text-lg">
                                                {step.description}
                                            </p>
                                        </motion.div>
                                    </div>

                                    {/* Center Node */}
                                    <div className="absolute left-8 md:static md:w-auto w-0 h-16 flex items-center justify-center -translate-x-1/2 md:translate-x-0 z-20">
                                        <motion.div
                                            initial={{ scale: 0 }}
                                            whileInView={{ scale: 1 }}
                                            viewport={{ once: true, margin: "-50px" }}
                                            transition={{ type: "spring", delay: 0.3 }}
                                            className="w-16 h-16 rounded-full bg-white border-4 border-primary shadow-lg flex items-center justify-center font-bold text-primary font-manrope text-xl"
                                        >
                                            {index + 1}
                                        </motion.div>
                                    </div>

                                    {/* Empty Space */}
                                    <div className="w-full md:w-1/2 hidden md:block" />
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}
