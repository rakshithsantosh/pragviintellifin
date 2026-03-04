"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useInView, useSpring, useTransform } from "framer-motion";

function AnimatedCounter({ value, duration = 2 }: { value: number, duration?: number }) {
    const ref = useRef<HTMLSpanElement>(null);
    const inView = useInView(ref, { once: true, margin: "-50px" });

    const springValue = useSpring(0, {
        stiffness: 50,
        damping: 20,
        duration: duration * 1000,
    });

    const display = useTransform(springValue, (current) => Math.round(current));

    useEffect(() => {
        if (inView) {
            springValue.set(value);
        }
    }, [inView, springValue, value]);

    return <motion.span ref={ref}>{display}</motion.span>;
}

export function TrustSection() {
    const metrics = [
        { label: "Years of Experience", value: 15, suffix: "+" },
        { label: "Businesses Advised", value: 500, suffix: "+" },
        { label: "Compliance Expertise", value: 100, suffix: "%" },
        { label: "Strategic Planning", value: 50, suffix: "M+" },
    ];

    return (
        <section className="py-20 bg-secondary text-white relative overflow-hidden">
            {/* Background pattern */}
            <div className="absolute inset-0 opacity-5 bg-[linear-gradient(rgba(255,255,255,1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,1)_1px,transparent_1px)] bg-[size:40px_40px]" />

            <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-4xl font-manrope font-bold mb-4"
                    >
                        Trusted Financial Advisory
                    </motion.h2>
                    <motion.div
                        initial={{ opacity: 0, scaleX: 0 }}
                        whileInView={{ opacity: 1, scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2, duration: 0.5 }}
                        className="h-1 w-20 bg-primary mx-auto rounded-full origin-center"
                    />
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 text-center">
                    {metrics.map((metric, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.6 }}
                            className="flex flex-col items-center justify-center p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm"
                        >
                            <div className="text-4xl md:text-5xl lg:text-6xl font-manrope font-extrabold text-transparent bg-clip-text bg-gradient-to-b from-white to-white/60 mb-3">
                                <AnimatedCounter value={metric.value} />
                                {metric.suffix}
                            </div>
                            <div className="text-white/80 font-medium text-sm lg:text-base relative before:content-[''] before:block before:w-6 before:h-px before:bg-primary before:mx-auto before:mb-3">
                                {metric.label}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
