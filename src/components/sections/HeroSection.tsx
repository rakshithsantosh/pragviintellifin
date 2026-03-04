"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";

export function HeroSection() {
    const containerRef = useRef<HTMLDivElement>(null);
    const leftRef = useRef<HTMLDivElement>(null);
    const rightRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);

        const ctx = gsap.context(() => {
            // Parallax effect on scroll
            gsap.to(leftRef.current, {
                y: -50,
                ease: "none",
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top top",
                    end: "bottom top",
                    scrub: true,
                },
            });

            gsap.to(rightRef.current, {
                y: -150,
                ease: "none",
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top top",
                    end: "bottom top",
                    scrub: true,
                },
            });
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={containerRef}
            className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden bg-background"
        >
            {/* Background Gradient & Particles */}
            <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_top_right,rgba(49,211,153,0.05)_0%,rgba(255,255,255,0)_50%)]" />
            <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_bottom_left,rgba(31,143,122,0.05)_0%,rgba(255,255,255,0)_50%)]" />

            {/* Particle effect abstraction */}
            <motion.div
                animate={{
                    y: [0, -20, 0],
                    opacity: [0.3, 0.6, 0.3]
                }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl z-0"
            />

            <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 relative z-10 items-center">

                {/* Left Content */}
                <div ref={leftRef} className="max-w-2xl">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                            Premium Advisory Firm
                        </div>

                        <h1 className="text-5xl md:text-6xl lg:text-7xl font-manrope font-extrabold text-secondary leading-[1.1] mb-6 tracking-tight">
                            Strategic Finance & <br className="hidden md:block" />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                                Compliance Advisory
                            </span>
                            <br className="hidden md:block" />
                            for Modern Businesses
                        </h1>

                        <p className="text-lg md:text-xl text-secondary/70 leading-relaxed mb-10 max-w-xl">
                            Pragvi IntelliFin helps startups, businesses, and individuals navigate taxation, compliance, and financial strategy with confidence.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <Link
                                href="#contact"
                                className="relative group overflow-hidden rounded-full bg-secondary text-white px-8 py-3.5 text-base font-medium transition-all shadow-lg hover:shadow-xl text-center"
                            >
                                <span className="relative z-10 group-hover:text-white transition-colors duration-300">
                                    Book Consultation
                                </span>
                                <div className="absolute inset-0 h-full w-full bg-primary scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 ease-out" />
                            </Link>

                            <Link
                                href="#services"
                                className="relative group rounded-full bg-white text-secondary border border-gray-200 px-8 py-3.5 text-base font-medium transition-all hover:bg-gray-50 text-center flex items-center justify-center gap-2"
                            >
                                Explore Services
                                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                            </Link>
                        </div>
                    </motion.div>
                </div>

                {/* Right Visual */}
                <div ref={rightRef} className="relative h-[500px] w-full hidden lg:block perspective-1000">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1, delay: 0.2 }}
                        className="absolute inset-0 flex items-center justify-center"
                    >
                        {/* Abstract Financial Visual */}
                        <div className="relative w-[400px] h-[400px]">
                            {/* Main geometric shape */}
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                                className="absolute inset-0 rounded-full border border-primary/20 bg-gradient-to-tr from-white/40 to-white/10 backdrop-blur-3xl shadow-[0_0_40px_-10px_rgba(31,143,122,0.2)] flex items-center justify-center overflow-hidden"
                            >
                                <div className="w-[150%] h-[150%] bg-[linear-gradient(rgba(31,143,122,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(31,143,122,0.05)_1px,transparent_1px)] bg-[size:20px_20px] [transform:rotate(45deg)]" />
                            </motion.div>

                            {/* Floating Element 1 - Card */}
                            <motion.div
                                animate={{ y: [-15, 15, -15], x: [-5, 5, -5] }}
                                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                                className="absolute top-10 -left-10 w-48 p-4 rounded-xl bg-white/80 backdrop-blur-xl border border-white shadow-xl shadow-primary/5"
                            >
                                <div className="h-2 w-12 bg-primary/20 rounded mb-4" />
                                <div className="space-y-2">
                                    <div className="h-1.5 w-full bg-gray-100 rounded" />
                                    <div className="h-1.5 w-4/5 bg-gray-100 rounded" />
                                    <div className="h-1.5 w-3/4 bg-gray-100 rounded" />
                                </div>
                                <div className="mt-4 flex items-end justify-between">
                                    <div className="h-6 w-16 bg-primary/10 rounded" />
                                    <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary to-accent" />
                                </div>
                            </motion.div>

                            {/* Floating Element 2 - Chart */}
                            <motion.div
                                animate={{ y: [15, -15, 15], x: [5, -5, 5] }}
                                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                                className="absolute -bottom-10 -right-4 w-56 p-5 rounded-xl bg-secondary text-white shadow-2xl shadow-secondary/20 border border-white/10"
                            >
                                <div className="flex items-center justify-between mb-4">
                                    <div className="h-2 w-16 bg-white/20 rounded" />
                                    <div className="h-4 w-10 bg-accent/20 rounded-full" />
                                </div>
                                <div className="flex items-end gap-2 h-20 mt-4">
                                    {[40, 70, 45, 90, 65, 100].map((h, i) => (
                                        <motion.div
                                            key={i}
                                            initial={{ height: 0 }}
                                            animate={{ height: `${h}%` }}
                                            transition={{ duration: 1, delay: 0.5 + i * 0.1 }}
                                            className="w-full bg-gradient-to-t from-primary to-accent rounded-t-sm"
                                        />
                                    ))}
                                </div>
                            </motion.div>

                            {/* Center orb */}
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-gradient-to-tr from-primary to-accent rounded-full blur-2xl opacity-40 animate-pulse" />
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
