"use client";

import { motion } from "framer-motion";

export default function TechStack() {
    const technologies = [
        "Web Design", "Mobile Apps", "AI Chatbots", "AI Agents", "Fast Websites", "App Store Launch",
        "Easy Management", "Custom Code", "Online Stores", "User Logins",
        "Data Security", "Great Support", "Quick Edits", "Modern Tools",
        "Fast Hosting", "Payment Setup", "Custom Emails",
        "User Reviews", "Chat Support", "Live Updates", "Easy to Use"
    ];

    return (
        <section className="py-24 relative border-t border-[#1a1a1a] bg-black overflow-hidden z-20">

            {/* Light flares */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-50"></div>

            <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 text-center mb-10">
                <p className="text-xs font-bold tracking-[0.3em] text-gray-500 uppercase">What We Build With</p>
            </div>

            <div className="w-full inline-flex flex-nowrap overflow-hidden [mask-image:_linear-gradient(to_right,transparent_0,_black_128px,_black_calc(100%-128px),transparent_100%)]">
                <motion.ul
                    className="flex items-center justify-center md:justify-start [&_li]:mx-4 [&_img]:max-w-none"
                    animate={{ x: ["0%", "-50%"] }}
                    transition={{ ease: "linear", duration: 40, repeat: Infinity }}
                >
                    {/* Duplicate for seamless infinite scroll */}
                    {[...technologies, ...technologies].map((tech, index) => (
                        <li key={index} className="flex items-center justify-center px-8 py-5 rounded-md border border-white/5 bg-[#0a0a0a] transition-all cursor-default group hover:border-cyan-500/50 hover:bg-black overflow-hidden relative">
                            <div className="absolute inset-0 bg-cyan-900/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                            <span className="text-xl font-heading font-black text-[#333] tracking-tighter group-hover:text-white transition-colors duration-300 relative z-10">
                                {tech}
                            </span>
                        </li>
                    ))}
                </motion.ul>
            </div>

            {/* Reverse marquee */}
            <div className="w-full inline-flex flex-nowrap overflow-hidden [mask-image:_linear-gradient(to_right,transparent_0,_black_128px,_black_calc(100%-128px),transparent_100%)] mt-4">
                <motion.ul
                    className="flex items-center justify-center md:justify-start [&_li]:mx-4 [&_img]:max-w-none"
                    animate={{ x: ["-50%", "0%"] }}
                    transition={{ ease: "linear", duration: 35, repeat: Infinity }}
                >
                    {/* Duplicate for seamless infinite scroll */}
                    {[...technologies, ...technologies].reverse().map((tech, index) => (
                        <li key={index} className="flex items-center justify-center px-8 py-5 rounded-md border border-white/5 bg-[#0a0a0a] transition-all cursor-default group hover:border-purple-500/50 hover:bg-black overflow-hidden relative">
                            <div className="absolute inset-0 bg-purple-900/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                            <span className="text-xl font-heading font-black text-[#333] tracking-tighter group-hover:text-white transition-colors duration-300 relative z-10">
                                {tech}
                            </span>
                        </li>
                    ))}
                </motion.ul>
            </div>

        </section>
    );
}
