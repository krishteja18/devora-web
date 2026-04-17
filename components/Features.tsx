"use client";

import { motion } from "framer-motion";

export default function Features() {
    return (
        <section className="py-40 relative bg-[#000] overflow-hidden">
            {/* Background ambient light */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] bg-white/[0.02] rounded-full blur-3xl transform-gpu pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 flex flex-col items-center justify-center text-center">

                <h2 className="text-xs font-semibold tracking-[0.2em] text-[#888] uppercase mb-8">Why Startups Choose Us</h2>

                <motion.h3
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                    className="text-5xl sm:text-7xl md:text-[90px] font-heading font-black text-white tracking-tighter mb-10 leading-[1.05]"
                >
                    We make the <br />
                    <span className="text-gradient-primary">hard things easy.</span>
                </motion.h3>

                <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                    className="text-[#888] text-xl md:text-2xl font-light leading-relaxed mb-24 max-w-3xl"
                >
                    You don't need technical headaches. You need a beautiful app, a fast website, an intelligent AI Chatbot, an autonomous AI Agent, or a <strong className="font-semibold text-white">3-day MVP</strong> launched quickly so you can focus on your customers.
                </motion.p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 max-w-5xl w-full text-left">
                    {[
                        { title: "Insane 3-Day Speed", desc: "We launch your first version in exactly 72 hours. No excuses, no waiting." },
                        { title: "Beautiful Design", desc: "Your product will look stunning, making your customers trust you instantly." },
                        { title: "High-End Websites", desc: "We build sites that load perfectly and work perfectly every single time." },
                        { title: "Real Phone Apps", desc: "We build real Apps that people download from the App Store and Google Play." }
                    ].map((feature, index) => (
                        <motion.div
                            key={feature.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 + index * 0.1, duration: 1, ease: [0.16, 1, 0.3, 1] }}
                            className="relative group border-l border-white/10 pl-8 hover:border-cyan-500/50 transition-colors duration-500"
                        >
                            <div className="absolute top-0 left-[-1px] w-[2px] h-0 bg-gradient-to-b from-cyan-500 to-purple-500 group-hover:h-full transition-all duration-700 ease-in-out"></div>
                            <h4 className="text-3xl font-heading font-bold text-white mb-4 tracking-tight group-hover:text-cyan-400 transition-colors duration-500">{feature.title}</h4>
                            <p className="text-lg text-[#888] leading-relaxed font-light">{feature.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
