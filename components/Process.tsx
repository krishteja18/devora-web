"use client";

import { motion } from "framer-motion";

export default function Process() {
    const steps = [
        { num: "01", title: "Talk", desc: "We map out everything." },
        { num: "02", title: "Design", desc: "You approve the screens." },
        { num: "03", title: "Code", desc: "We build it fast." },
        { num: "04", title: "Check", desc: "We test everything." },
        { num: "05", title: "Live", desc: "You launch your app." },
        { num: "06", title: "Grow", desc: "We keep it running." },
    ];

    return (
        <section id="process" className="py-40 relative bg-[#000] z-20 border-y border-[#111]">
            <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
                <div className="text-center max-w-4xl mx-auto mb-32">
                    <h2 className="text-xs font-semibold tracking-[0.2em] text-[#888] uppercase mb-4">Our Process</h2>
                    <h3 className="text-5xl md:text-7xl font-heading font-black text-white tracking-tighter mb-4 leading-tight">
                        Built for <span className="text-gradient-accent text-glow">speed.</span>
                    </h3>
                    <p className="text-[#888] text-xl font-light">
                        We trimmed all the fat to give you an incredibly smooth launch.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-24 relative z-10">
                    {steps.map((step, index) => (
                        <motion.div
                            key={step.num}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                            className="relative border-t border-white/5 pt-8 group cursor-default"
                        >
                            <div className="absolute top-0 left-0 w-0 h-0.5 bg-white group-hover:w-full transition-all duration-[600ms] cubic-bezier(0.16,1,0.3,1)"></div>

                            <div className="flex justify-between items-end mb-6">
                                <span className="text-6xl font-heading font-black text-white/5 group-hover:text-white/20 transition-colors duration-700 tracking-tighter">
                                    {step.num}
                                </span>
                                <h4 className="text-3xl font-heading font-bold text-white tracking-tight">{step.title}</h4>
                            </div>

                            <p className="text-[#888] font-light leading-relaxed text-lg text-right">
                                {step.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
