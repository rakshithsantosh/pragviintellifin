"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { FiCheckCircle, FiTrendingUp, FiDollarSign } from "react-icons/fi";

export function HeroSection() {
    const containerRef = useRef<HTMLDivElement>(null);
    const cardsRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);

        const matchMedia = gsap.matchMedia();

        matchMedia.add("(min-width: 1024px)", () => {
            // Parallax effect on the cards container
            gsap.to(cardsRef.current, {
                y: -100,
                ease: "none",
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top top",
                    end: "bottom top",
                    scrub: true,
                },
            });

            // Floating animation for individual cards
            const cards = gsap.utils.toArray('.dashboard-card') as HTMLElement[];
            cards.forEach((card, i) => {
                gsap.to(card, {
                    y: i % 2 === 0 ? -15 : 15,
                    duration: 3 + i,
                    repeat: -1,
                    yoyo: true,
                    ease: "sine.inOut",
                });
            });
        });

        return () => matchMedia.revert();
    }, []);

    return (
        <section
            ref={containerRef}
            className="relative min-h-[90vh] flex items-center pt-24 pb-16 overflow-hidden bg-white"
        >
            {/* Soft gradient background */}
            <div className="absolute inset-0 z-0 bg-gradient-to-b from-white via-white to-primary/5 pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-12 relative z-10 items-center">

                {/* Left Content */}
                <div className="max-w-2xl py-10 lg:py-20 lg:pr-8">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                        <h1 className="text-5xl md:text-6xl lg:text-7xl font-manrope font-extrabold text-secondary leading-[1.1] mb-6 tracking-tight">
                            Finance <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                                Clarity
                            </span> <br />
                            for Growing <br className="hidden md:block lg:hidden" /> Businesses
                        </h1>

                        <p className="text-lg md:text-xl text-secondary/60 leading-relaxed mb-10 max-w-md">
                            Pragvi IntelliFin helps businesses simplify taxation, compliance, and financial strategy.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 mb-8">
                            <Link
                                href="#contact"
                                className="relative overflow-hidden rounded-full bg-primary text-white px-8 py-3.5 text-base font-semibold shadow-[0_0_20px_-5px_rgba(31,143,122,0.4)] transition-all hover:shadow-[0_0_30px_-5px_rgba(31,143,122,0.6)] text-center block group"
                            >
                                <span className="block w-full h-full transform transition-transform group-hover:scale-105">
                                    Book Consultation
                                </span>
                                <div className="absolute inset-0 bg-white/20 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 ease-out" />
                            </Link>

                            <Link
                                href="#services"
                                className="relative overflow-hidden rounded-full bg-transparent text-secondary border border-primary/20 hover:border-primary/50 hover:bg-primary/5 px-8 py-3.5 text-base font-medium transition-colors text-center block group"
                            >
                                <span className="block w-full h-full transform transition-transform group-hover:scale-105">
                                    Explore Services
                                </span>
                            </Link>
                        </div>

                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.6, duration: 0.8 }}
                            className="text-sm font-medium text-secondary/40"
                        >
                            Trusted advisory for startups, SMEs, and growing businesses.
                        </motion.p>
                    </motion.div>
                </div>

                {/* Right Visual Dashboard */}
                <div className="relative h-[600px] w-full hidden lg:block">
                    {/* Faint geometric grid circle behind dashboard */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-[linear-gradient(rgba(31,143,122,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(31,143,122,0.05)_1px,transparent_1px)] bg-[size:30px_30px] border border-primary/10 [mask-image:radial-gradient(circle,white_30%,transparent_70%)] opacity-80" />

                    <div ref={cardsRef} className="absolute inset-0 flex items-center justify-center -mr-12">

                        {/* Card 1: Revenue Dashboard */}
                        <motion.div
                            initial={{ opacity: 0, x: 50, y: -20 }}
                            animate={{ opacity: 1, x: 0, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="dashboard-card absolute top-[15%] right-[10%] w-72 p-6 rounded-2xl bg-white border border-gray-100 shadow-2xl shadow-primary/5 z-20"
                        >
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                                    <FiTrendingUp className="w-5 h-5" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-sm text-secondary">Revenue Dashboard</h3>
                                    <p className="text-xs text-secondary/50">Q3 Performance</p>
                                </div>
                            </div>

                            <div className="flex items-end justify-between gap-2 h-24 mb-2">
                                {[30, 45, 60, 50, 75, 90, 100].map((h, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ height: 0 }}
                                        animate={{ height: `${h}%` }}
                                        transition={{ duration: 1, delay: 0.5 + i * 0.1 }}
                                        className={`w-full rounded-t-sm ${i === 6 ? 'bg-primary' : 'bg-primary/20'}`}
                                    />
                                ))}
                            </div>
                        </motion.div>

                        {/* Card 2: GST Filing Status */}
                        <motion.div
                            initial={{ opacity: 0, x: -50, y: 0 }}
                            animate={{ opacity: 1, x: 0, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                            className="dashboard-card absolute top-[45%] left-0 w-64 p-5 rounded-3xl bg-secondary border border-white/10 shadow-2xl shadow-secondary/20 z-30"
                        >
                            <div className="flex flex-col gap-5">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <h3 className="font-bold text-sm text-white">GST Filing Status</h3>
                                        <p className="text-xs text-white/50">Current Month</p>
                                    </div>
                                    <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center text-accent">
                                        <FiCheckCircle className="w-4 h-4" />
                                    </div>
                                </div>

                                <div className="p-3 px-4 rounded-xl bg-white/5 border border-white/5 flex items-center gap-3 w-max">
                                    <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                                    <span className="text-sm font-medium text-white">Completed ✓</span>
                                </div>
                            </div>
                        </motion.div>

                        {/* Card 3: Tax Optimization */}
                        <motion.div
                            initial={{ opacity: 0, y: 50 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.6 }}
                            className="dashboard-card absolute bottom-[15%] right-[25%] w-64 p-6 rounded-2xl bg-white border border-gray-100 shadow-2xl shadow-primary/5 z-10"
                        >
                            <div className="flex flex-col gap-1 mb-4">
                                <div className="flex items-center gap-2 text-primary text-xs font-bold bg-primary/10 w-max px-2.5 py-1.5 rounded-md mb-2">
                                    <FiDollarSign className="w-3 h-3" />
                                    Savings Identified
                                </div>
                                <h3 className="font-bold text-sm text-secondary">Tax Optimization</h3>
                            </div>

                            <div className="flex items-baseline gap-1">
                                <span className="text-4xl font-manrope font-extrabold text-secondary">18%</span>
                                <span className="text-sm font-medium text-secondary/50">optimized</span>
                            </div>

                            <div className="w-full h-1.5 bg-gray-100 rounded-full mt-5 overflow-hidden">
                                <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: "75%" }}
                                    transition={{ duration: 1.5, delay: 1 }}
                                    className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
                                />
                            </div>
                        </motion.div>

                    </div>
                </div>
            </div>
        </section>
    );
}
