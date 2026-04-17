"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { X, Send, Bot, User, ImageIcon, ChevronLeft, ChevronRight } from "lucide-react";

export default function Portfolio() {
    const [isChatOpen, setIsChatOpen] = useState(false);
    const [isImageOpen, setIsImageOpen] = useState(false);
    const [currentImage, setCurrentImage] = useState<string | null>(null);
    const [currentImageTitle, setCurrentImageTitle] = useState("");
    const [sliderPosition, setSliderPosition] = useState(50);

    const [messages, setMessages] = useState<{ role: 'ai' | 'user', text: string }[]>([
        { role: 'ai', text: 'Hello! I am a demonstration AI Chatbot built by Devora. How can I assist you today?' }
    ]);
    const [inputValue, setInputValue] = useState("");
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSendMessage = (e: React.FormEvent) => {
        e.preventDefault();
        if (!inputValue.trim()) return;

        const newMsg = inputValue.trim();
        setMessages(prev => [...prev, { role: 'user', text: newMsg }]);
        setInputValue("");

        // Simulated AI Response
        setTimeout(() => {
            setMessages(prev => [...prev, { role: 'ai', text: `You said: "${newMsg}". This is a simulated response to demonstrate the AI Chatbot's real-time interface capabilities built by Devora.` }]);
        }, 1000);
    }

    const openImageModal = (imagePath: string, title: string) => {
        setCurrentImage(imagePath);
        setCurrentImageTitle(title);
        setIsImageOpen(true);
    };

    const projects = [
        {
            title: "Storefront App",
            category: "Mobile",
            tech: "iOS & Android",
            gradient: "from-[#222] to-[#111]",
            image: "/storefront.png",
            action: () => openImageModal("/storefront.png", "Storefront App UI Design")
        },
        {
            title: "Web Dashboard",
            category: "Web",
            tech: "Fast Loading",
            gradient: "from-[#1a1a1a] to-[#0a0a0a]",
            image: "/dashboard.png",
            action: () => openImageModal("/dashboard.png", "Web Dashboard Analytics UI")
        },
        {
            title: "Fitness App",
            category: "Mobile",
            tech: "Works Offline",
            gradient: "from-[#111] to-[#0a0a0a]",
            image: "/fitness.png",
            action: () => openImageModal("/fitness.png", "Fitness Tracking App UI")
        },
        {
            title: "AI Chat Bot",
            category: "AI Demo",
            tech: "Interactive",
            gradient: "from-cyan-950/40 to-[#000]",
            action: () => setIsChatOpen(true)
        }
    ];

    return (
        <section id="portfolio" className="py-40 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 bg-[#000] relative">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-32 gap-6 text-center md:text-left">
                <div className="max-w-3xl">
                    <h2 className="text-xs font-semibold tracking-[0.2em] text-[#888] uppercase mb-4">Our Work</h2>
                    <h3 className="text-5xl md:text-7xl font-heading font-black text-white tracking-tighter leading-tight drop-shadow-2xl">
                        Recent <span className="text-gradient-primary">Projects.</span>
                    </h3>
                    <p className="text-xl text-[#888] mt-6 leading-relaxed font-light">
                        Click on any project below to see a live demo or high-fidelity mockup.
                    </p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14 relative z-10">
                {projects.map((project, index) => (
                    <motion.div
                        key={project.title}
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 1, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                        onClick={project.action}
                        className={`group block relative cursor-pointer premium-card p-0 overflow-hidden aspect-[4/3] flex flex-col justify-end ${index % 2 !== 0 ? 'md:mt-32' : ''}`}
                    >
                        {/* Soft gradient background */}
                        <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-80 z-0 mix-blend-screen transition-all duration-1000 group-hover:scale-105 group-hover:opacity-100`}></div>

                        {/* Background Image */}
                        {(project as any).image && (
                            <Image
                                src={(project as any).image}
                                alt={project.title}
                                fill
                                className="object-cover opacity-50 group-hover:opacity-70 group-hover:scale-105 transition-all duration-700 z-0"
                            />
                        )}

                        <div className="relative z-10 p-12 w-full bg-gradient-to-t from-black/90 via-black/40 to-transparent">
                            <div className="flex justify-between items-end">
                                <div>
                                    <span className="text-xs font-bold tracking-widest uppercase text-[#888] block mb-4">
                                        {project.category}
                                    </span>
                                    <h3 className={`text-4xl sm:text-5xl font-heading font-bold tracking-tight leading-tight group-hover:text-white transition-colors duration-500 ${project.title === 'AI Chat Bot' ? 'text-cyan-400' : 'text-gray-300'}`}>
                                        {project.title}
                                    </h3>
                                </div>
                                <div className={`w-14 h-14 rounded-full backdrop-blur-md flex items-center justify-center border font-light transition-all duration-500 ${project.title === 'AI Chat Bot' ? 'bg-cyan-500/20 text-cyan-400 border-cyan-500/50 group-hover:bg-cyan-500 group-hover:text-black group-hover:scale-110' : 'bg-white/10 border-white/20 text-white group-hover:bg-white group-hover:text-black group-hover:scale-110'}`}>
                                    {project.title === 'AI Chat Bot' ? (
                                        <Bot className="w-6 h-6" />
                                    ) : (
                                        <ImageIcon className="w-5 h-5" />
                                    )}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Before & After Slider */}
            <div className="mt-40 max-w-5xl mx-auto relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-xs font-semibold tracking-[0.2em] text-[#888] uppercase mb-4">The Devora Difference</h2>
                    <h3 className="text-4xl md:text-5xl font-heading font-black text-white tracking-tighter drop-shadow-2xl">
                        Before & After.
                    </h3>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1 }}
                    className="relative w-full aspect-[16/9] sm:aspect-[21/9] rounded-[32px] overflow-hidden border border-white/10 premium-card select-none cursor-ew-resize group"
                    onMouseMove={(e) => {
                        const rect = e.currentTarget.getBoundingClientRect();
                        const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
                        setSliderPosition((x / rect.width) * 100);
                    }}
                    onTouchMove={(e) => {
                        const rect = e.currentTarget.getBoundingClientRect();
                        const x = Math.max(0, Math.min(e.touches[0].clientX - rect.left, rect.width));
                        setSliderPosition((x / rect.width) * 100);
                    }}
                >
                    {/* Before Image/Div */}
                    <div className="absolute inset-0 bg-[#e0e0e0] flex items-center justify-center">
                        <div className="text-center p-8 bg-white/50 backdrop-blur-sm border border-black/10 rounded-2xl">
                            <h4 className="text-black/80 text-xl font-bold font-sans mb-2">Old, Outdated Design</h4>
                            <p className="text-gray-500 font-sans text-sm">Slow loading, poor conversion rates, text-heavy.</p>
                        </div>
                    </div>

                    {/* After Image/Div */}
                    <div className="absolute inset-0 bg-gradient-to-br from-[#111] via-[#050505] to-[#000] flex items-center justify-center border-l border-white/20 shadow-[-20px_0_50px_rgba(0,0,0,0.8)]"
                        style={{ clipPath: `inset(0 0 0 ${sliderPosition}%)` }}
                    >
                        {/* Subtle grid pattern for after div */}
                        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px]"></div>

                        <div className="text-center p-8 bg-black/50 backdrop-blur-3xl border border-cyan-500/20 rounded-[32px] shadow-[0_0_50px_rgba(6,182,212,0.1)] z-10">
                            <h4 className="text-white text-3xl font-heading font-black tracking-tighter mb-2 text-glow text-gradient-accent">Devora Experience</h4>
                            <p className="text-[#888] font-light text-sm">Lightning fast, premium aesthetics, automated.</p>
                        </div>
                    </div>

                    {/* Slider Line */}
                    <div className="absolute top-0 bottom-0 w-1 bg-cyan-500 shadow-[0_0_20px_rgba(6,182,212,1)]"
                        style={{ left: `calc(${sliderPosition}% - 2px)` }}
                    >
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-black border border-cyan-500 rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(6,182,212,0.5)] pointer-events-none group-hover:scale-110 transition-transform">
                            <ChevronLeft className="w-4 h-4 text-cyan-400 -mr-1" />
                            <ChevronRight className="w-4 h-4 text-cyan-400 -ml-1" />
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Interactive Chatbot Modal */}
            <AnimatePresence>
                {isChatOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
                    >
                        <div className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={() => setIsChatOpen(false)}></div>

                        <motion.div
                            initial={{ scale: 0.95, y: 30 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.95, y: 30 }}
                            transition={{ type: "spring", stiffness: 300, damping: 30 }}
                            className="bg-[#0a0a0a] border border-white/10 w-full max-w-2xl h-[600px] max-h-[85vh] rounded-[32px] shadow-[0_0_100px_rgba(6,182,212,0.15)] relative z-10 flex flex-col overflow-hidden"
                        >
                            {/* Header */}
                            <div className="flex items-center justify-between p-6 border-b border-white/5 bg-gradient-to-r from-cyan-950/20 to-transparent">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-full bg-cyan-500/10 text-cyan-400 flex items-center justify-center border border-cyan-500/20">
                                        <Bot className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h4 className="text-white font-heading font-bold text-lg">Devora AI System</h4>
                                        <div className="flex items-center gap-2 mt-1">
                                            <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></div>
                                            <span className="text-[10px] tracking-widest text-[#888] uppercase">Agent Online</span>
                                        </div>
                                    </div>
                                </div>
                                <button onClick={() => setIsChatOpen(false)} className="text-[#888] hover:text-white transition-colors p-2 rounded-full hover:bg-white/10">
                                    <X className="w-6 h-6" />
                                </button>
                            </div>

                            {/* Chat History */}
                            <div className="flex-1 overflow-y-auto p-6 space-y-6">
                                {messages.map((msg, i) => (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        key={i}
                                        className={`flex items-start gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
                                    >
                                        <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 border ${msg.role === 'user' ? 'bg-[#222] border-white/10 text-white' : 'bg-cyan-500/10 border-cyan-500/20 text-cyan-400'}`}>
                                            {msg.role === 'user' ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
                                        </div>
                                        <div className={`max-w-[75%] p-5 rounded-2xl text-sm leading-relaxed ${msg.role === 'user' ? 'bg-white text-black rounded-tr-sm' : 'bg-[#111] text-[#ccc] border border-white/5 rounded-tl-sm shadow-inner'}`}>
                                            {msg.text}
                                        </div>
                                    </motion.div>
                                ))}
                                <div ref={messagesEndRef} />
                            </div>

                            {/* Input Form */}
                            <div className="p-4 border-t border-white/5 bg-[#050505] p-6">
                                <form onSubmit={handleSendMessage} className="relative flex items-center group">
                                    <input
                                        type="text"
                                        value={inputValue}
                                        onChange={(e) => setInputValue(e.target.value)}
                                        placeholder="Command the AI..."
                                        className="w-full bg-[#111] border border-white/10 rounded-full py-5 pl-8 pr-16 text-white text-base focus:outline-none focus:border-cyan-500/50 focus:shadow-[0_0_20px_rgba(6,182,212,0.1)] transition-all placeholder:text-[#555]"
                                    />
                                    <button
                                        type="submit"
                                        disabled={!inputValue.trim()}
                                        className="absolute right-3 w-12 h-12 bg-cyan-500 hover:bg-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.4)] disabled:opacity-0 disabled:scale-75 text-black rounded-full flex items-center justify-center transition-all duration-300"
                                    >
                                        <Send className="w-5 h-5 ml-1" />
                                    </button>
                                </form>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* High-Fidelity Image Mockup Modal */}
            <AnimatePresence>
                {isImageOpen && currentImage && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8"
                    >
                        <div className="absolute inset-0 bg-black/95 backdrop-blur-xl" onClick={() => setIsImageOpen(false)}></div>

                        <motion.div
                            initial={{ scale: 0.95, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.95, opacity: 0 }}
                            transition={{ type: "spring", stiffness: 300, damping: 30 }}
                            className="relative z-10 w-full max-w-5xl rounded-[32px] border border-white/10 bg-[#0a0a0a] overflow-hidden flex flex-col shadow-[0_0_100px_rgba(255,255,255,0.05)]"
                        >
                            <div className="flex items-center justify-between p-6 absolute top-0 left-0 right-0 z-20 bg-gradient-to-b from-black/80 to-transparent">
                                <h4 className="text-white font-heading font-bold text-lg px-4">{currentImageTitle}</h4>
                                <button onClick={() => setIsImageOpen(false)} className="bg-black/50 backdrop-blur-md text-white hover:bg-white hover:text-black transition-all duration-300 p-3 rounded-full border border-white/10">
                                    <X className="w-6 h-6" />
                                </button>
                            </div>

                            <div className="w-full aspect-video md:aspect-[16/9] relative bg-black flex items-center justify-center">
                                <Image
                                    src={currentImage}
                                    alt={currentImageTitle}
                                    fill
                                    className="object-cover md:object-contain"
                                />
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

        </section>
    );
}
