"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Plus, Minus } from "lucide-react";

export default function FAQ() {
    const faqs = [
        {
            question: "How is a 3-Day MVP actually possible?",
            answer: "We use a rapid development framework, pre-built high-quality components, and intense focus. We skip the endless meetings and get straight to shipping. You get a fully functional, live product in 72 hours, guaranteed."
        },
        {
            question: "What kind of data do you need for AI Agents?",
            answer: "We can build AI agents using your existing knowledge base, documentation, website content, or specialized internal databases. We securely fine-tune models to understand your exact business context."
        },
        {
            question: "Will I own the code and IP?",
            answer: "Yes, 100%. Once the final payment is cleared, the entire codebase, intellectual property, and design assets are fully transferred to you. No vendor lock-in, ever."
        },
        {
            question: "Do you provide post-launch support?",
            answer: "Absolutely. We offer maintenance packages to keep your app or AI agent running perfectly, updated with the latest AI models, and secure."
        }
    ];

    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const toggleFaq = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section id="faq" className="py-40 bg-[#000] relative border-t border-white/5">
            <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
                <div className="text-center mb-20 md:mb-24">
                    <h2 className="text-xs font-semibold tracking-[0.2em] text-[#888] uppercase mb-4">Questions Answered</h2>
                    <h3 className="text-5xl md:text-7xl font-heading font-black text-white tracking-tighter mb-8 leading-tight">
                        Common <span className="text-gradient-accent text-glow">Objections.</span>
                    </h3>
                    <p className="text-xl text-[#888] font-light leading-relaxed max-w-2xl mx-auto">
                        Everything you need to know before we start building. Straight to the point.
                    </p>
                </div>

                <div className="space-y-6">
                    {faqs.map((faq, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            className="bg-[#0a0a0a] border border-white/5 rounded-3xl overflow-hidden transition-all duration-300 hover:border-white/10 premium-card"
                        >
                            <button
                                onClick={() => toggleFaq(index)}
                                className="w-full flex items-center justify-between p-8 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500/50"
                            >
                                <span className={`text-xl md:text-2xl font-heading font-bold transition-colors duration-300 ${openIndex === index ? 'text-white' : 'text-[#aaa]'}`}>
                                    {faq.question}
                                </span>
                                <div className={`w-12 h-12 rounded-full border flex items-center justify-center shrink-0 ml-6 transition-all duration-300 ${openIndex === index ? 'bg-white text-black border-transparent scale-110' : 'border-white/10 text-white group-hover:bg-white/5'}`}>
                                    {openIndex === index ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                                </div>
                            </button>

                            <AnimatePresence>
                                {openIndex === index && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                                    >
                                        <div className="px-8 pb-8 text-[#888] text-lg font-light leading-relaxed border-t border-white/5 pt-6 mt-2">
                                            {faq.answer}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
