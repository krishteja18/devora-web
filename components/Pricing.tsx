"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";

export default function Pricing() {
    const plans = [
        {
            name: "3-Day MVP",
            desc: "Instant live application in 72 hours.",
            price: "$10k",
            popular: true,
            features: [
                "Core Features Built",
                "Beautiful Design",
                "User Logins",
                "Payment Setup",
                "Live on the Internet"
            ]
        },
        {
            name: "Web Website",
            desc: "Complete, high-quality website platform.",
            price: "$25k",
            popular: false,
            features: [
                "Custom Website pages",
                "Very Fast Loading",
                "Easy to manage content",
                "Works on all devices",
                "Detailed Testing"
            ]
        },
        {
            name: "Mobile App",
            desc: "A real app for iPhones and Android.",
            price: "$35k",
            popular: false,
            features: [
                "Works on iOS and Android",
                "Smooth Animations",
                "Sending Notifications",
                "Works without internet",
                "Help getting on App Stores"
            ]
        },
        {
            name: "AI Chatbots",
            desc: "Intelligent bots trained on your data.",
            price: "$15k",
            popular: false,
            features: [
                "Custom AI Training",
                "Human Handoff",
                "Sales & Support",
                "Website Integration",
                "Analytics Dashboard"
            ]
        },
        {
            name: "AI Agents",
            desc: "Autonomous reasoning and execution.",
            price: "$30k",
            popular: false,
            features: [
                "Workflow Automation",
                "Custom Tool Integration",
                "Autonomous Research",
                "Agent Swarms",
                "Dedicated Infrastructure"
            ]
        }
    ];

    return (
        <section id="pricing" className="py-40 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 bg-[#000] relative">
            <div className="text-center max-w-4xl mx-auto mb-24">
                <h2 className="text-xs font-semibold tracking-[0.2em] text-[#888] uppercase mb-4">Transparent Pricing</h2>
                <h3 className="text-5xl md:text-7xl font-heading font-black text-white tracking-tighter mb-8 leading-tight">
                    Clear packages. <br />
                    <span className="text-gradient-accent text-glow">Zero surprises.</span>
                </h3>
                <p className="text-xl text-[#888] font-light leading-relaxed">
                    Pick exactly what you need to grow your business today.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8">
                {plans.map((plan, index) => (
                    <motion.div
                        key={plan.name}
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 1, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                        className={`premium-card p-12 relative flex flex-col justify-between transition-all duration-700 group
              ${plan.popular
                                ? "border-transparent bg-clip-padding before:absolute before:inset-0 before:-z-10 before:p-[1px] before:bg-gradient-to-r before:from-cyan-500 before:via-purple-500 before:to-transparent before:rounded-[24px] shadow-[0_40px_100px_rgba(255,255,255,0.05)] md:-translate-y-6 md:hover:-translate-y-8"
                                : "border-white/5 bg-black hover:border-white/10"
                            }`}
                    >
                        {plan.popular && (
                            <div className="absolute top-0 right-10 -translate-y-1/2 flex items-center bg-gradient-to-r from-cyan-500 to-purple-500 text-white text-xs font-bold uppercase tracking-widest py-2 px-6 rounded-full shadow-lg shadow-purple-500/20">
                                Most Chosen
                            </div>
                        )}

                        <div>
                            <h4 className="text-3xl font-heading font-bold text-white mb-2">{plan.name}</h4>
                            <p className="text-[#888] text-base mb-10 leading-relaxed font-light min-h-[50px]">{plan.desc}</p>

                            <div className="flex items-baseline gap-1 mb-12">
                                <span className="text-6xl font-heading font-black text-white tracking-tighter">{plan.price}</span>
                            </div>

                            <div className="h-px w-full bg-white/10 mb-10"></div>

                            <ul className="mb-14 space-y-5">
                                {plan.features.map((feature, i) => (
                                    <li key={i} className={`flex items-start gap-4`}>
                                        <Check className={`w-5 h-5 shrink-0 ${plan.popular ? "text-white" : "text-[#555]"}`} />
                                        <span className="text-base font-medium text-[#ccc]">{feature}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <button className={`w-full py-5 rounded-full font-bold transition-all duration-500 text-sm tracking-wide relative overflow-hidden group-hover:shadow-[0_0_30px_rgba(255,255,255,0.1)] ${plan.popular
                            ? "bg-white text-black"
                            : "bg-white/5 text-white border border-white/10 hover:border-white/30"
                            }`}>
                            <span className="relative z-10">Start Now</span>
                            {plan.popular && (
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-black/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out"></div>
                            )}
                        </button>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
