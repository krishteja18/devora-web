"use client";

import { motion } from "framer-motion";
import { Calendar } from "lucide-react";
import { useEffect, useState } from "react";

export default function FloatingWidget() {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        // Show after scrolling down slightly
        let ticking = false;
        const handleScroll = () => {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    if (window.scrollY > 500) {
                        setIsVisible(prev => prev ? prev : true);
                    } else {
                        setIsVisible(prev => prev ? false : prev);
                    }
                    ticking = false;
                });
                ticking = true;
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 50, scale: isVisible ? 1 : 0.9 }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
            className={`fixed bottom-8 right-8 z-[100] ${!isVisible ? 'pointer-events-none' : ''}`}
        >
            <a href="#contact" className="group flex items-center gap-4 bg-black/80 backdrop-blur-xl border border-white/10 p-2 pr-6 rounded-full shadow-[0_20px_40px_rgba(0,0,0,0.8)] hover:border-cyan-500/50 transition-all duration-500 hover:scale-105">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-black shadow-inner group-hover:bg-gradient-to-r group-hover:from-cyan-400 group-hover:to-cyan-200 transition-all duration-500 relative overflow-hidden">
                    <Calendar className="w-5 h-5 relative z-10" />
                    <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 animate-pulse"></div>
                </div>
                <div>
                    <span className="block text-white font-bold text-sm tracking-wide">Book a Call</span>
                    <span className="block text-[#888] text-xs font-light">Free Strategy Session</span>
                </div>
            </a>
        </motion.div>
    );
}
