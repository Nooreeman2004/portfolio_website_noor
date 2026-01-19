"use client";

import { Navigation } from "@/components/Navigation";

import { motion } from "framer-motion";
import {
    Copy,
    Check,
    Briefcase,
    MapPin,
    Languages,
    Clock,
    Globe,
    ArrowRight
} from "lucide-react";
import { GlassCard } from "@/components/GlassCard";
import Link from "next/link";
import { useState } from "react";
import { Github, Linkedin, Instagram } from "lucide-react";

function SocialIcon({ href, icon }: { href: string, icon: React.ReactNode }) {
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:text-[#00ff9d] hover:border-[#00ff9d] transition-all"
        >
            {icon}
        </a>
    );
}

export default function ContactPage() {
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText("malik.noor.eman@gmail.com");
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <main className="min-h-screen bg-background text-foreground pb-20 overflow-x-hidden">
            {/* Background Grid Effect */}
            <div className="fixed inset-0 z-[-1] opacity-20 pointer-events-none"
                style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, #333 1px, transparent 0)', backgroundSize: '40px 40px' }} />

            {/* Ambient Colored Glow */}
            <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-[-1]">
                <div className="absolute top-[10%] left-[20%] w-96 h-96 bg-[#00ff9d]/10 rounded-full blur-[128px]" />
                <div className="absolute bottom-[20%] right-[10%] w-[30rem] h-[30rem] bg-[#00ff9d]/5 rounded-full blur-[128px]" />
            </div>

            {/* Navbar */}
            <Navigation />

            <section className="max-w-7xl mx-auto px-10 pt-12">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="grid lg:grid-cols-2 gap-12"
                >
                    {/* Contact Form Section */}
                    <div className="space-y-8">
                        <div>
                            <h2 className="text-5xl font-bold font-mono mb-4">Get in Touch</h2>
                            <p className="text-white/60 font-mono">Let&apos;s build something extraordinary together.</p>
                        </div>

                        <GlassCard className="p-8 space-y-6">
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-mono text-[#00ff9d] uppercase tracking-widest">Name</label>
                                    <input
                                        type="text"
                                        placeholder="Your secret identity"
                                        className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white focus:border-[#00ff9d] focus:outline-none transition-colors font-mono text-sm"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-mono text-[#00ff9d] uppercase tracking-widest">Email Address</label>
                                    <input
                                        type="email"
                                        placeholder="I promise I won't spam you"
                                        className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white focus:border-[#00ff9d] focus:outline-none transition-colors font-mono text-sm"
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-mono text-[#00ff9d] uppercase tracking-widest">Content</label>
                                <textarea
                                    rows={6}
                                    placeholder="Your message goes here. Ask me anything 👀"
                                    className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white focus:border-[#00ff9d] focus:outline-none transition-colors font-mono text-sm resize-none"
                                />
                            </div>
                            <button className="w-full bg-white/5 border border-white/10 text-white hover:bg-white/10 font-bold font-mono py-4 rounded-lg transition-colors flex items-center justify-center gap-2">
                                Send Email <ArrowRight size={18} />
                            </button>
                        </GlassCard>

                        <button
                            onClick={handleCopy}
                            className="w-full bg-white/5 hover:bg-white/10 transition-colors border border-white/10 rounded-lg p-4 flex items-center justify-between group"
                        >
                            <span className="font-mono text-white/60 group-hover:text-white transition-colors">Email: malik.noor.eman@gmail.com</span>
                            <div className="text-[#00ff9d]">
                                {copied ? <Check size={20} /> : <Copy size={20} />}
                            </div>
                        </button>
                    </div>

                    {/* Details Bento Grid */}
                    <div className="grid grid-cols-2 gap-6 content-start">
                        {/* Current Position */}
                        <GlassCard className="col-span-2 md:col-span-1 border-[#00ff9d]/20 relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                                <Briefcase size={48} />
                            </div>
                            <p className="text-xs font-mono text-[#00ff9d] mb-2 uppercase tracking-widest">Current Position</p>
                            <h3 className="text-xl font-bold text-white mb-1">Junior AI Dev</h3>
                            <p className="text-white/60 text-sm">@ Cofttech</p>
                            <p className="text-white/60 text-[10px] mt-2 font-mono uppercase tracking-wider">undergrad student @comsats isb</p>
                        </GlassCard>

                        {/* Experience */}
                        <GlassCard className="col-span-2 md:col-span-1 border-[#00ff9d]/20 relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                                <Clock size={48} />
                            </div>
                            <p className="text-xs font-mono text-[#00ff9d] mb-2 uppercase tracking-widest">Experience</p>
                            <h3 className="text-3xl font-bold text-white">2+ Years</h3>
                        </GlassCard>

                        {/* From */}
                        <GlassCard className="col-span-2 md:col-span-1 border-[#00ff9d]/20 relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                                <MapPin size={48} />
                            </div>
                            <p className="text-xs font-mono text-[#00ff9d] mb-2 uppercase tracking-widest">From</p>
                            <h3 className="text-xl font-bold text-white mb-1">Islamabad</h3>
                            <p className="text-white/60 text-sm">Pakistan</p>
                        </GlassCard>

                        {/* Language */}
                        <GlassCard className="col-span-2 md:col-span-1 border-[#00ff9d]/20 relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                                <Languages size={48} />
                            </div>
                            <p className="text-xs font-mono text-[#00ff9d] mb-2 uppercase tracking-widest">Language</p>
                            <h3 className="text-xl font-bold text-white">English, Urdu</h3>
                        </GlassCard>

                        {/* Freelance */}
                        <GlassCard className="col-span-2 border-[#00ff9d]/20 relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                                <Globe size={80} />
                            </div>
                            <div className="relative z-10">
                                <p className="text-xs font-mono text-[#00ff9d] mb-2 uppercase tracking-widest flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full bg-[#00ff9d] animate-pulse" /> Available for Freelance
                                </p>
                                <h3 className="text-3xl font-bold text-white">Since 2025</h3>
                            </div>
                        </GlassCard>

                        {/* Peer through link filler if space needed, or just keep it tight */}
                        <Link href="/" className="col-span-2 group">
                            <GlassCard className="border-[#00ff9d]/50 hover:bg-[#00ff9d]/10 transition-colors flex items-center justify-between">
                                <span className="font-mono text-[#00ff9d]">View Professional Profile</span>
                                <span className="text-[#00ff9d] group-hover:translate-x-2 transition-transform">→</span>
                            </GlassCard>
                        </Link>
                    </div>
                </motion.div>
            </section>

            {/* Footer */}
            <footer className="py-20 flex flex-col items-center justify-center space-y-8 border-t border-white/5 mt-20">
                <p className="font-mono text-white/40 text-sm">Thank you for visiting</p>
                <div className="flex gap-6">
                    <SocialIcon href="https://github.com/Nooreeman2004" icon={<Github size={18} />} />
                    <SocialIcon href="https://linkedin.com/in/nooreeman-tech" icon={<Linkedin size={18} />} />
                    <SocialIcon href="https://instagram.com/noorayyy_as/" icon={<Instagram size={18} />} />
                </div>
            </footer>
        </main>
    );
}
