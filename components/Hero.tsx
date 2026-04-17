"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
export default function Hero() {

    return (
        <section className="relative min-h-screen flex items-center justify-center pt-32 pb-20 overflow-hidden bg-[#030303]">
            {/* Dynamic Background Noise & Blur */}
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay z-0"></div>

            {/* Large Vibrant Orbs with Animation */}
            <motion.div
                animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.4, 0.3] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-[5%] left-[10%] w-[500px] h-[500px] bg-cyan-600/30 rounded-full blur-3xl transform-gpu pointer-events-none"
            />
            <motion.div
                animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.3, 0.2] }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                className="absolute bottom-[5%] right-[10%] w-[600px] h-[600px] bg-purple-600/20 rounded-full blur-3xl transform-gpu pointer-events-none"
            />

            <div className="text-center px-4 md:px-8 relative z-10 w-full max-w-5xl mx-auto flex flex-col items-center">


                {/* Main Header */}
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                    className="text-5xl sm:text-7xl md:text-[90px] lg:text-[110px] font-heading font-black mb-8 tracking-tighter text-white leading-[1.05] drop-shadow-2xl flex flex-col items-center justify-center gap-2"
                >
                    <span>Building</span>
                    <span className="text-white font-black">
                        Websites
                    </span>
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500">Fast.</span>
                </motion.h1>

                {/* Subheader */}
                <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="text-lg sm:text-xl md:text-2xl text-[#aaa] font-light mb-14 max-w-3xl mx-auto leading-relaxed"
                >
                    We build beautiful websites, fast mobile apps, intelligent AI Chatbots, autonomous AI Agents, and launch your software ideas in exactly <strong className="text-white font-semibold">3 days</strong>.
                </motion.p>

                {/* CTAs */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 w-auto"
                >
                    <a
                        href="#contact"
                        className="w-auto group relative flex items-center justify-center gap-3 px-8 py-3.5 sm:px-10 sm:py-5 rounded-full bg-white text-black font-black uppercase tracking-wider text-xs sm:text-sm hover:scale-105 transition-all duration-300 shadow-[0_0_40px_rgba(255,255,255,0.15)] hover:shadow-[0_0_60px_rgba(255,255,255,0.3)] overflow-hidden"
                    >
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out"></div>
                        <span className="relative z-10">Start Your Project</span>
                        <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 relative z-10 group-hover:translate-x-1 outline-none transition-transform" />
                    </a>
                    <a
                        href="#portfolio"
                        className="w-auto flex items-center justify-center px-8 py-3.5 sm:px-10 sm:py-5 rounded-full text-white border border-white/20 font-bold uppercase tracking-wider text-xs sm:text-sm hover:bg-white/10 transition-colors duration-300 z-50 cursor-pointer"
                    >
                        Our Work
                    </a>
                </motion.div>
            </div>

        </section>
    );
}
