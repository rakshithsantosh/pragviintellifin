"use client";

import { motion } from "framer-motion";
import { ServiceCard } from "@/components/ServiceCard";
import { FiCheckCircle, FiFileText, FiLayers, FiPieChart, FiTrendingUp, FiShield } from "react-icons/fi";

const services = [
    {
        title: "Audit & Assurance",
        description: "Independent financial audits and reporting that strengthen trust with stakeholders and regulators.",
        icon: <FiShield className="w-6 h-6" />,
    },
    {
        title: "Taxation",
        description: "Strategic tax planning and compliance designed to optimize your financial structure.",
        icon: <FiFileText className="w-6 h-6" />,
    },
    {
        title: "GST Advisory",
        description: "Expert GST consulting including compliance, structuring, and litigation support.",
        icon: <FiLayers className="w-6 h-6" />,
    },
    {
        title: "Accounting & Compliance",
        description: "End-to-end accounting and regulatory compliance management.",
        icon: <FiCheckCircle className="w-6 h-6" />,
    },
    {
        title: "Startup / Business Advisory",
        description: "Virtual CFO services helping startups scale with financial clarity and investor readiness.",
        icon: <FiTrendingUp className="w-6 h-6" />,
    },
    {
        title: "Life Aligned Financial Planning",
        description: "Financial planning strategies aligned with long-term personal goals.",
        icon: <FiPieChart className="w-6 h-6" />,
    },
];

export function ServicesSection() {
    return (
        <section id="services" className="py-24 bg-muted relative">
            <div className="max-w-7xl mx-auto px-6 md:px-12">
                <div className="text-center mb-16 max-w-3xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6"
                    >
                        Core Capabilities
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-5xl font-manrope font-bold text-secondary mb-6 tracking-tight"
                    >
                        Comprehensive Financial Solutions
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-lg text-secondary/70 leading-relaxed"
                    >
                        Delivering precision, compliance, and strategic foresight tailored to the complex needs of modern enterprises.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <ServiceCard
                            key={index}
                            title={service.title}
                            description={service.description}
                            icon={service.icon}
                            delay={index * 0.1 + 0.3}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
