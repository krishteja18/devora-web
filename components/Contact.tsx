"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export default function Contact() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [type, setType] = useState("Web Application");
    const [desc, setDesc] = useState("");
    const [status, setStatus] = useState("Send Message");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!name || !email) return;

        setStatus("Opening Mail Client...");

        const subject = encodeURIComponent(`New Project Inquiry: ${type}`);
        const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nProject Type: ${type}\n\nDescription:\n${desc}`);

        window.location.href = `mailto:pkrishnateja777@gmail.com?subject=${subject}&body=${body}`;

        setTimeout(() => setStatus("Send Message"), 3000);
    }
    return (
        <section id="contact" className="py-40 relative bg-[#000] border-t border-[#111] overflow-hidden">

            {/* Soft spotlight */}
            <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-br from-indigo-500/10 to-transparent rounded-full blur-3xl transform-gpu pointer-events-none mix-blend-screen"></div>

            <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
                <div className="premium-card p-12 md:p-20 rounded-[40px] border-white/5 bg-[#0a0a0a]/90 backdrop-blur-3xl shadow-[0_40px_100px_rgba(0,0,0,1)]">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">

                        <div className="flex flex-col justify-between h-full">
                            <div>
                                <h2 className="text-xs font-semibold tracking-[0.2em] text-[#888] uppercase mb-6">Let's talk</h2>
                                <h3 className="text-5xl md:text-7xl font-heading font-black text-white tracking-tighter mb-8 leading-tight">
                                    Start your <br /> <span className="text-gradient-accent text-glow">Project.</span>
                                </h3>
                                <p className="text-[#888] text-xl leading-relaxed font-light max-w-sm">
                                    We are ready to build your website, app, AI Chatbot, AI Agent, or 3-day MVP. Tell us what you need.
                                </p>
                            </div>

                            <div className="mt-20 border-t border-white/10 pt-10 flex flex-col gap-8">
                                <div>
                                    <span className="block text-[#555] text-xs font-bold uppercase tracking-widest mb-3">Direct Email</span>
                                    <a href="mailto:pkrishnateja777@gmail.com" className="text-xl md:text-2xl font-heading font-bold text-white hover:text-[#888] transition-colors duration-500 break-all">pkrishnateja777@gmail.com</a>
                                </div>
                                <div>
                                    <span className="block text-[#555] text-xs font-bold uppercase tracking-widest mb-3">Phone</span>
                                    <a href="tel:9492758262" className="text-xl md:text-2xl font-heading font-bold text-white hover:text-[#888] transition-colors duration-500 break-all">+91 9492758262</a>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center">
                            <form onSubmit={handleSubmit} className="w-full flex flex-col gap-10">

                                <div className="group relative">
                                    <input
                                        type="text"
                                        required
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        placeholder="What is your name?"
                                        className="w-full bg-transparent border-b border-white/20 pb-4 text-white text-2xl font-light placeholder-[#444] focus:outline-none focus:border-white transition-colors duration-500"
                                    />
                                    <span className="absolute left-0 -top-6 text-[10px] font-bold tracking-widest text-[#555] uppercase group-focus-within:text-white transition-colors duration-500">Your Name</span>
                                </div>

                                <div className="group relative mt-4">
                                    <input
                                        type="email"
                                        required
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="Where should we reply?"
                                        className="w-full bg-transparent border-b border-white/20 pb-4 text-white text-2xl font-light placeholder-[#444] focus:outline-none focus:border-white transition-colors duration-500"
                                    />
                                    <span className="absolute left-0 -top-6 text-[10px] font-bold tracking-widest text-[#555] uppercase group-focus-within:text-white transition-colors duration-500">Your Email</span>
                                </div>

                                <div className="group relative mt-4">
                                    <select
                                        value={type}
                                        onChange={(e) => setType(e.target.value)}
                                        className="w-full bg-transparent border-b border-white/20 pb-4 text-white text-2xl font-light focus:outline-none focus:border-white transition-colors duration-500 appearance-none cursor-pointer"
                                    >
                                        <option className="bg-[#111] text-white py-2">Web Application</option>
                                        <option className="bg-[#111] text-white py-2">Mobile App</option>
                                        <option className="bg-[#111] text-white py-2">AI Chatbot</option>
                                        <option className="bg-[#111] text-white py-2">AI Agent</option>
                                        <option className="bg-[#111] text-white py-2">3-Day MVP</option>
                                    </select>
                                    <span className="absolute left-0 -top-6 text-[10px] font-bold tracking-widest text-[#555] uppercase group-focus-within:text-white transition-colors duration-500">Select Project Type</span>
                                </div>

                                <div className="group relative mt-4">
                                    <textarea
                                        rows={1}
                                        value={desc}
                                        onChange={(e) => setDesc(e.target.value)}
                                        placeholder="Briefly describe your idea..."
                                        className="w-full bg-transparent border-b border-white/20 pb-4 text-white text-2xl font-light placeholder-[#444] focus:outline-none focus:border-white transition-colors duration-500 resize-none leading-relaxed"
                                    />
                                </div>

                                <button type="submit" disabled={status !== "Send Message"} className="mt-8 relative group bg-white text-black disabled:opacity-50 transition-colors duration-500 font-bold uppercase tracking-widest text-xs py-6 rounded-full w-full flex items-center justify-center gap-4 overflow-hidden">
                                    <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 opacity-0 group-hover:opacity-10 transition-opacity duration-500"></div>
                                    <span className="relative z-10 group-hover:scale-105 transition-transform duration-500">{status}</span>
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
