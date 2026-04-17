"use client";

import { motion } from "framer-motion";
import { Globe, Smartphone, Zap, Bot } from "lucide-react";

export default function Services() {
    const services = [
        {
            title: "Web Development",
            description: "Fast, secure websites that look stunning and perform perfectly on every device.",
            icon: <Globe className="w-8 h-8 text-white group-hover:scale-110 transition-transform duration-500" />,
            delay: 0.1
        },
        {
            title: "App Development",
            description: "Smooth, beautiful mobile experiences built for both iOS and Android platforms.",
            icon: <Smartphone className="w-8 h-8 text-white group-hover:scale-110 transition-transform duration-500" />,
            delay: 0.2
        },
        {
            title: "MVP in 3 Days",
            description: "Skip the waiting. We build and launch a fully working version of your software idea in exactly 72 hours.",
            icon: <Zap className="w-8 h-8 text-white group-hover:scale-110 transition-transform duration-500" />,
            delay: 0.3
        },
        {
            title: "AI Chatbots",
            description: "Intelligent, autonomous bots trained on your business data to handle support and sales.",
            icon: <Bot className="w-8 h-8 text-white group-hover:scale-110 transition-transform duration-500" />,
            delay: 0.4
        },
        {
            title: "AI Agents",
            description: "Autonomous intelligent agents built to act, automate tasks, and reason on your behalf.",
            icon: <Bot className="w-8 h-8 text-white group-hover:scale-110 transition-transform duration-500" />,
            delay: 0.5
        }
    ];

    return (
        <section id="services" className="py-40 relative bg-[#000]">
            <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
                <div className="flex flex-col mb-24 gap-6 items-center text-center">
                    <h2 className="text-xs font-semibold tracking-[0.2em] text-[#888] uppercase">Core Capabilities</h2>
                    <h3 className="text-5xl md:text-7xl font-heading font-black text-white tracking-tighter leading-tight drop-shadow-2xl">
                        Simple ideas. <br />
                        <span className="text-gradient-accent text-glow">Flawless execution.</span>
                    </h3>
                    <p className="max-w-xl text-[#888] text-xl leading-relaxed mt-4 font-light">
                        We focus exclusively on five things. High-quality websites, amazing mobile apps, AI chatbots, AI agents, and fast 3-day product launches.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-center">
                    {services.map((service, index) => (
                        <motion.div
                            key={service.title}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 1, delay: service.delay, ease: [0.16, 1, 0.3, 1] }}
                            className={`premium-card p-12 group relative overflow-hidden flex flex-col justify-between items-start cursor-pointer hover:border-cyan-500/30 transition-all duration-500`}
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                            <div className="mb-10 lg:mb-0 w-full z-10">
                                <div className="inline-flex p-4 rounded-full bg-gradient-to-br from-white/10 to-white/5 border border-white/10 shadow-inner mb-8 backdrop-blur-md group-hover:scale-110 transition-transform duration-500">
                                    {service.icon}
                                </div>
                                <h4 className="text-3xl font-heading font-bold text-white mb-4 tracking-tight">
                                    {service.title}
                                </h4>
                                <p className="text-[#888] text-lg leading-relaxed font-light">
                                    {service.description}
                                </p>
                            </div>

                            <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center shrink-0 self-start mt-12 group-hover:bg-white group-hover:text-black transition-colors duration-500">
                                <svg width="14" height="14" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M1 11L11 1M11 1H3M11 1V9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
