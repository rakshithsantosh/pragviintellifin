"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

const testimonials = [
    {
        quote: "Pragvi IntelliFin transformed our financial infrastructure. Their proactive compliance strategies protected us during our Series B audit, saving us immense time and resources.",
        author: "CEO, TechSphere Innovations",
        role: "Technology Sector",
    },
    {
        quote: "The strategic foresight they bring to taxation and structuring is unparalleled. They don't just act as consultants; they act as a core part of our financial operations.",
        author: "Founder, Apex Logistics",
        role: "Supply Chain",
    },
    {
        quote: "Their Life Aligned Financial Planning approach gave me complete clarity over my personal and corporate wealth alignment. True professionals.",
        author: "Managing Director, Stellar Holdings",
        role: "Investment Firm",
    }
];

export function TestimonialsSection() {
    const [currentIndex, setCurrentIndex] = useState(0);

    const nextTestimonial = () => {
        setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    };

    const prevTestimonial = () => {
        setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    };

    return (
        <section className="py-24 bg-muted relative">
            <div className="max-w-7xl mx-auto px-6 md:px-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                    <div>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6"
                        >
                            Client Success
                        </motion.div>

                        <motion.h2
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="text-4xl md:text-5xl font-manrope font-bold text-secondary mb-6 tracking-tight leading-tight"
                        >
                            Trusted by <br />Industry Leaders
                        </motion.h2>

                        <motion.p
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="text-lg text-secondary/70 leading-relaxed mb-10 max-w-md"
                        >
                            Hear from our partners about how our strategic advisory has unlocked growth and mitigated risk across their enterprises.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3 }}
                            className="flex gap-4"
                        >
                            <button
                                onClick={prevTestimonial}
                                className="w-12 h-12 rounded-full border border-gray-200 bg-white flex items-center justify-center text-secondary hover:bg-gray-50 hover:text-primary transition-colors focus:outline-none focus:ring-2 focus:ring-primary/20 hover:shadow-sm"
                            >
                                <FiChevronLeft className="w-5 h-5" />
                            </button>
                            <button
                                onClick={nextTestimonial}
                                className="w-12 h-12 rounded-full border border-gray-200 bg-white flex items-center justify-center text-secondary hover:bg-gray-50 hover:text-primary transition-colors focus:outline-none focus:ring-2 focus:ring-primary/20 hover:shadow-sm"
                            >
                                <FiChevronRight className="w-5 h-5" />
                            </button>
                        </motion.div>
                    </div>

                    <div className="relative min-h-[350px]">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={currentIndex}
                                initial={{ opacity: 0, x: 20, filter: "blur(4px)" }}
                                animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                                exit={{ opacity: 0, x: -20, filter: "blur(4px)" }}
                                transition={{ duration: 0.4, ease: "easeInOut" }}
                                className="absolute inset-0"
                            >
                                <div className="bg-white p-10 md:p-12 rounded-2xl shadow-xl shadow-secondary/5 border border-gray-100 relative h-full flex flex-col justify-between">
                                    <div className="absolute top-10 right-10 text-primary/10">
                                        <svg className="w-16 h-16" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                                        </svg>
                                    </div>

                                    <blockquote className="text-xl md:text-2xl font-manrope text-secondary/90 leading-relaxed mb-8 relative z-10 w-11/12">
                                        "{testimonials[currentIndex].quote}"
                                    </blockquote>

                                    <div className="mt-auto">
                                        <p className="font-bold text-secondary font-manrope">{testimonials[currentIndex].author}</p>
                                        <p className="text-secondary/60 text-sm mt-1">{testimonials[currentIndex].role}</p>
                                    </div>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>

                </div>
            </div>
        </section>
    );
}
