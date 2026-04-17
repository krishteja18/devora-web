"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { name: "Services", href: "#services" },
        { name: "Portfolio", href: "#portfolio" },
        { name: "Process", href: "#process" },
    ];

    return (
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
            ? "bg-[#030303]/80 backdrop-blur-xl border-b border-white/10 py-5 shadow-2xl"
            : "bg-transparent py-8"
            }`}>
            <div className="max-w-[1400px] mx-auto px-6 sm:px-12 flex items-center justify-between">

                {/* Logo */}
                <Link href="/" className="text-2xl font-heading font-black tracking-tighter text-white flex items-center group">
                    DEVORA<span className="text-cyan-500 group-hover:text-purple-500 transition-colors duration-500">.</span>
                </Link>

                {/* Desktop Links */}
                <div className="hidden md:flex items-center gap-10">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="text-sm font-semibold text-gray-400 hover:text-white transition-colors duration-300 tracking-wide"
                        >
                            {link.name}
                        </a>
                    ))}
                </div>

                {/* CTA */}
                <div className="hidden md:block">
                    <a
                        href="#contact"
                        className="group relative inline-flex items-center justify-center px-8 py-3 font-bold text-white transition-all duration-300 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 hover:border-cyan-500/50 hover:shadow-[0_0_20px_rgba(6,182,212,0.3)]"
                    >
                        <span className="text-sm tracking-wider uppercase relative z-10">Contact Us</span>
                        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-500 to-purple-500 opacity-0 group-hover:opacity-20 transition-opacity duration-300 blur-md"></div>
                    </a>
                </div>

                {/* Mobile Toggle */}
                <button
                    className="md:hidden text-white hover:text-cyan-400 transition-colors p-2"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Menu */}
            <div className={`md:hidden absolute top-full left-0 w-full bg-[#050505] border-b border-white/10 transition-all duration-300 overflow-hidden ${isOpen ? "max-h-[400px] py-8 border-t border-white/5 shadow-2xl" : "max-h-0 py-0 border-t-0"
                }`}>
                <div className="flex flex-col items-center gap-6 px-6">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            onClick={() => setIsOpen(false)}
                            className="text-xl font-heading font-bold text-gray-300 hover:text-cyan-400 transition-colors w-full text-center py-2"
                        >
                            {link.name}
                        </a>
                    ))}
                    <a
                        href="#contact"
                        onClick={() => setIsOpen(false)}
                        className="mt-4 w-full text-center rounded-full bg-cyan-500 text-black font-black uppercase tracking-widest py-4 text-sm"
                    >
                        Contact Us
                    </a>
                </div>
            </div>
        </nav>
    );
}
