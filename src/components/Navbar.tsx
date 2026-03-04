"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const links = [
    { name: "Home", href: "/" },
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Insights", href: "#insights" },
    { name: "Contact", href: "#contact" },
];

export function Navbar() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <motion.header
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
                "fixed top-0 inset-x-0 z-50 flex items-center justify-between px-6 md:px-12 py-4 transition-all duration-300",
                scrolled ? "bg-white/80 backdrop-blur-md border-b border-gray-200/50 shadow-sm py-3" : "bg-transparent text-secondary py-5"
            )}
        >
            <Link href="/" className="font-manrope font-bold text-xl tracking-tight z-50 text-secondary flex items-center gap-2">
                <div className="w-8 h-8 rounded bg-primary text-white flex items-center justify-center font-bold">P</div>
                <span>Pragvi IntelliFin</span>
            </Link>

            <nav className="hidden md:flex items-center gap-8">
                {links.map((link) => (
                    <Link
                        key={link.name}
                        href={link.href}
                        className="text-sm font-medium text-secondary/80 hover:text-primary transition-colors hover:shadow-[0_2px_0_0_theme(colors.primary)] pb-1"
                    >
                        {link.name}
                    </Link>
                ))}
            </nav>

            <div className="hidden md:flex items-center">
                <Link
                    href="#contact"
                    className="relative group overflow-hidden rounded-full bg-secondary text-white px-6 py-2.5 text-sm font-medium transition-all shadow-sm"
                >
                    <span className="relative z-10 group-hover:text-white transition-colors duration-300">
                        Book Consultation
                    </span>
                    <div className="absolute inset-0 h-full w-full bg-primary scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 ease-out" />
                </Link>
            </div>
        </motion.header>
    );
}
