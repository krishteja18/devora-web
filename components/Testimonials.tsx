"use client";

import { motion } from "framer-motion";

export default function Testimonials() {
    const testimonials = [
        {
            quote: "Devora completely changed our business. They built our new app so fast and it works perfectly.",
            author: "Sarah Jenkins",
            role: "Business Owner",
        },
        {
            quote: "Most companies take months. Devora got our first version up in just 3 days so we could start testing.",
            author: "David Chen",
            role: "Startup Founder",
        },
        {
            quote: "The best decision for our mobile app. They made the whole process simple and delivered great results.",
            author: "Elena Rodriguez",
            role: "Product Manager",
        }
    ];

    return (
        <section className="py-40 bg-[#000] relative border-t border-[#111] overflow-hidden">

            <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10 text-center">
                <h2 className="text-xs font-semibold tracking-[0.2em] text-[#888] uppercase mb-16">Trusted By Leaders</h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
                    {testimonials.map((entry, index) => (
                        <motion.div
                            key={entry.author}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 1, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                            className={`flex flex-col justify-between`}
                        >
                            <div className="mb-10 text-left">
                                <span className="text-6xl text-[#333] font-serif leading-none block">&ldquo;</span>
                                <p className="text-white text-xl md:text-2xl font-light leading-relaxed tracking-wide -mt-4">
                                    {entry.quote}
                                </p>
                            </div>

                            <div className="flex flex-col text-left pt-8 border-t border-white/5">
                                <h4 className="text-white font-bold text-lg font-heading tracking-tight mb-1">{entry.author}</h4>
                                <p className="text-[#888] text-sm font-light uppercase tracking-widest">{entry.role}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
