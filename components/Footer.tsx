import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-[#000] pt-40 pb-12 overflow-hidden relative border-t border-[#111]">
            <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 grid gap-16 lg:grid-cols-4 md:grid-cols-2 relative z-10 mb-32">
                <div className="flex flex-col gap-6 lg:col-span-1">
                    <Link href="/" className="text-3xl font-heading font-black tracking-tighter text-white">
                        DEVORA<span className="text-gradient-accent text-glow">.</span>
                    </Link>
                    <p className="text-[#888] text-sm leading-relaxed font-light mt-4 pr-10">
                        Building fast websites, great apps, intelligent AI chatbots, and helping businesses launch in 3 days.
                    </p>
                </div>

                <div>
                    <h3 className="text-xs font-bold tracking-[0.2em] text-[#555] uppercase mb-8">Navigation</h3>
                    <ul className="flex flex-col gap-5">
                        <li><Link href="#services" className="text-sm font-medium text-white hover:text-[#888] transition-colors">Services</Link></li>
                        <li><Link href="#portfolio" className="text-sm font-medium text-white hover:text-[#888] transition-colors">Portfolio</Link></li>
                        <li><Link href="#process" className="text-sm font-medium text-white hover:text-[#888] transition-colors">Process</Link></li>
                    </ul>
                </div>

                <div>
                    <h3 className="text-xs font-bold tracking-[0.2em] text-[#555] uppercase mb-8">Capabilities</h3>
                    <ul className="flex flex-col gap-5 text-sm font-light text-white">
                        <li>Web Development</li>
                        <li>Mobile Apps</li>
                        <li>AI Chatbots</li>
                        <li>AI Agents</li>
                        <li>3-Day MVPs</li>
                        <li>Product Design</li>
                    </ul>
                </div>

                <div className="flex flex-col gap-6">
                    <h3 className="text-xs font-bold tracking-[0.2em] text-[#555] uppercase mb-2">Connect</h3>
                    <a href="mailto:pkrishnateja777@gmail.com" className="text-lg font-heading font-bold text-white hover:text-[#888] transition-colors mt-2 break-all">pkrishnateja777@gmail.com</a>
                </div>
            </div>

            {/* Huge background text */}
            <div className="flex justify-center flex-col items-center border-t border-white/5 pt-12">
                <span className="text-[15vw] md:text-[200px] font-heading font-black tracking-tighter whitespace-nowrap leading-none select-none text-white/5 block text-center mb-10 w-full overflow-hidden">
                    DEVORA
                </span>

                <div className="w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 flex flex-col md:flex-row items-center justify-between text-[10px] text-[#555] tracking-[0.2em] uppercase font-bold">
                    <p>© {new Date().getFullYear()} DEVORA AGENCY. ALL RIGHTS RESERVED.</p>
                    <div className="flex gap-8 mt-6 md:mt-0">
                        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
