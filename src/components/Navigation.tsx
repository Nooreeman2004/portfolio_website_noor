"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Globe } from "lucide-react";

export const Navigation = () => {
    const pathname = usePathname();
    const isPersonal = pathname === "/personal";
    const isProfessional = pathname === "/";

    return (
        <>
            {/* Top Header */}
            <nav className="flex justify-between items-center px-10 py-8 max-w-7xl mx-auto z-50 relative">
                <h1 className="text-2xl font-bold font-mono">
                    Noor E Eman <span className="text-[#00ff9d]">.</span>
                </h1>

                <div className="flex items-center gap-8">
                    <Link
                        href="/"
                        className={`font-mono text-sm transition-colors ${isProfessional
                            ? "text-[#00ff9d] border-b-2 border-[#00ff9d] pb-1"
                            : "text-white hover:text-[#00ff9d]"
                            }`}
                    >
                        Professional
                    </Link>
                    <Link
                        href="/personal"
                        className={`font-mono text-sm transition-colors ${isPersonal
                            ? "text-[#4ec9b0] font-bold"
                            : "text-white hover:text-[#4ec9b0]"
                            }`}
                    >
                        Personal
                    </Link>
                    <Link
                        href="/contact"
                        className={`font-mono text-sm transition-colors ${pathname === "/contact"
                            ? "text-[#00ff9d] border-b-2 border-[#00ff9d] pb-1"
                            : "text-white hover:text-[#00ff9d]"
                            }`}
                    >
                        Contact
                    </Link>

                    <button className="bg-[#00ff9d] text-black px-4 py-2 rounded-full font-bold font-mono text-sm flex items-center gap-2 hover:bg-[#00ff9d]/90 transition-colors">
                        <Globe size={16} />
                        English
                        <span className="text-[10px]">▼</span>
                    </button>
                </div>
            </nav>

            {/* Bottom Floating Switch */}
            <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-50 flex items-center bg-black/60 backdrop-blur-xl p-1.5 rounded-full border border-white/10 shadow-2xl">
                <Link
                    href="/"
                    className={`px-8 py-3 rounded-full text-sm font-bold font-mono transition-all duration-300 ${isProfessional
                        ? "bg-white/10 text-white shadow-lg border border-white/5"
                        : "text-white/40 hover:text-white"
                        }`}
                >
                    Professional
                </Link>
                <Link
                    href="/personal"
                    className={`px-8 py-3 rounded-full text-sm font-bold font-mono transition-all duration-300 ${isPersonal
                        ? "bg-[#00ff9d] text-black shadow-[0_0_20px_rgba(0,255,157,0.3)]"
                        : "text-white/40 hover:text-white"
                        }`}
                >
                    Personal
                </Link>
            </div>
        </>
    );
};
