"use client";

import { Navigation } from "@/components/Navigation";
import { GlassCard } from "@/components/GlassCard";
import { motion } from "framer-motion";
import {
    Film, Popcorn, Tv,
    BookOpen, Book,
    Music, Headphones,
    Scissors, Heart, Dumbbell, Footprints,
    Calendar,
    Play, SkipForward, SkipBack
} from "lucide-react";
import Image from "next/image";
import { useState, useEffect } from "react";

const TypewriterText = ({ text }: { text: string }) => {
    const [displayText, setDisplayText] = useState("");

    useEffect(() => {
        let i = 0;
        const timer = setInterval(() => {
            if (i < text.length) {
                setDisplayText((prev) => prev + text.charAt(i));
                i++;
            } else {
                clearInterval(timer);
            }
        }, 100);
        return () => clearInterval(timer);
    }, [text]);

    return (
        <span className="border-r-2 border-[#00ff9d] animate-pulse pr-1">
            {displayText}
        </span>
    );
};

export default function PersonalPage() {
    return (
        <main className="min-h-screen bg-black text-white relative overflow-x-hidden selection:bg-[#00ff9d]/30">
            <Navigation />

            {/* Ambient Background */}
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(0,255,157,0.03),transparent_50%)]" />
                <div className="absolute top-[20%] left-[10%] w-96 h-96 bg-[#00ff9d]/5 rounded-full blur-[100px]" />
                <div className="absolute bottom-[20%] right-[10%] w-[30rem] h-[30rem] bg-purple-500/5 rounded-full blur-[120px]" />
            </div>

            {/* Hero Section */}
            <section className="h-[80vh] flex flex-col items-center justify-center text-center px-4 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-6"
                >
                    <p className="text-white/40 font-mono text-sm tracking-widest uppercase">The human behind the code</p>
                    <h1 className="text-4xl md:text-7xl font-bold font-mono max-w-4xl mx-auto leading-tight">
                        <TypewriterText text="Hello again? My nickname is Noor" />
                    </h1>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 3 }}
                    className="absolute bottom-20 animate-bounce"
                >
                    <p className="text-white/20 font-mono text-xs">scroll to explore</p>
                </motion.div>
            </section>

            {/* Hobbies Grid */}
            <section className="max-w-7xl mx-auto px-6 py-20 relative z-10">
                <h2 className="text-3xl font-bold font-mono mb-12 flex items-center gap-4">
                    <span className="w-8 h-1 bg-[#00ff9d] rounded-full" />
                    Offline Mode
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {/* Netflix Card */}
                    <GlassCard className="p-6 space-y-6 group hover:bg-red-500/5 transition-colors border-white/5">
                        <div className="flex justify-between items-start">
                            <div className="p-3 bg-red-500/10 rounded-full text-red-500">
                                <Film size={24} />
                            </div>
                            <div className="flex gap-2 text-white/20">
                                <Popcorn size={16} />
                                <Tv size={16} />
                            </div>
                        </div>
                        <div>
                            <h3 className="text-xl font-bold mb-2">Binge Watcher</h3>
                            <p className="text-sm text-white/60 mb-4">&quot;I like to go out to watch movies and binge watch Netflix&quot;</p>
                            <div className="space-y-2 font-mono text-xs">
                                <div className="flex justify-between text-white/40">
                                    <span>Movies</span>
                                    <span className="text-white">200+</span>
                                </div>
                                <div className="w-full bg-white/10 h-1 rounded-full overflow-hidden">
                                    <div className="bg-red-500 h-full w-[80%]" />
                                </div>
                                <div className="flex justify-between text-white/40">
                                    <span>Series</span>
                                    <span className="text-white">80+</span>
                                </div>
                                <div className="flex justify-between text-white/40">
                                    <span>Hours</span>
                                    <span className="text-white">1500+</span>
                                </div>
                            </div>
                        </div>
                    </GlassCard>

                    {/* Books Card */}
                    <GlassCard className="p-6 space-y-6 group hover:bg-yellow-500/5 transition-colors border-white/5">
                        <div className="flex justify-between items-start">
                            <div className="p-3 bg-yellow-500/10 rounded-full text-yellow-500">
                                <BookOpen size={24} />
                            </div>
                            <Book size={16} className="text-white/20" />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold mb-2">Bookworm</h3>
                            <p className="text-sm text-white/60 mb-4">Quiet, introspective vibe exploring new worlds.</p>
                            <div className="flex flex-wrap gap-2 mb-4">
                                {['Fiction', 'Tech', 'Self-growth'].map(g => (
                                    <span key={g} className="px-2 py-1 rounded bg-white/5 text-[10px] uppercase tracking-wider text-white/40">{g}</span>
                                ))}
                            </div>
                            <div className="flex justify-between items-end">
                                <div>
                                    <p className="text-3xl font-bold font-mono">50+</p>
                                    <p className="text-[10px] text-white/40 uppercase">Books Read</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-yellow-500 text-xs font-bold">Ongoing</p>
                                    <p className="text-[10px] text-white/40 uppercase">Streak</p>
                                </div>
                            </div>
                        </div>
                    </GlassCard>

                    {/* Music Card */}
                    <GlassCard className="col-span-1 md:col-span-2 lg:col-span-1 p-6 flex flex-col justify-between group hover:bg-purple-500/5 transition-colors border-white/5">
                        <div className="flex justify-between items-start mb-6">
                            <div className="p-3 bg-purple-500/10 rounded-full text-purple-500">
                                <Headphones size={24} />
                            </div>
                            <Music size={16} className="text-white/20 animate-pulse" />
                        </div>

                        {/* Music Player UI Placeholder */}
                        <div className="bg-white/5 rounded-lg p-4 mb-4 backdrop-blur-md border border-white/5">
                            <div className="flex items-center gap-4 mb-3">
                                <div className="w-10 h-10 bg-gradient-to-tr from-purple-500 to-blue-500 rounded animate-spin-slow" />
                                <div>
                                    <div className="h-2 w-20 bg-white/20 rounded mb-1" />
                                    <div className="h-1.5 w-12 bg-white/10 rounded" />
                                </div>
                            </div>
                            <div className="flex justify-between text-white/60">
                                <SkipBack size={16} />
                                <Play size={16} className="fill-current" />
                                <SkipForward size={16} />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4 text-center">
                            <div className="bg-white/5 rounded p-2">
                                <p className="text-lg font-bold">1000+</p>
                                <p className="text-[10px] text-white/40">Tracks</p>
                            </div>
                            <div className="bg-white/5 rounded p-2">
                                <p className="text-lg font-bold">25+</p>
                                <p className="text-[10px] text-white/40">Playlists</p>
                            </div>
                        </div>
                    </GlassCard>

                    {/* Crochet Card */}
                    <GlassCard className="p-6 space-y-6 group hover:bg-pink-500/5 transition-colors border-white/5">
                        <div className="flex justify-between items-start">
                            <div className="p-3 bg-pink-500/10 rounded-full text-pink-500">
                                <Scissors size={24} />
                            </div>
                            <Heart size={16} className="text-white/20" />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold mb-2">Crochet & Knitting</h3>
                            <p className="text-sm text-white/60 mb-4">&quot;Currently learning crochet and knitting. Cozy-creative vibes.&quot;</p>

                            <div className="space-y-3">
                                <div className="flex items-center gap-3 text-sm text-white/60">
                                    <div className="w-1.5 h-1.5 rounded-full bg-pink-500" />
                                    projects started: 5+
                                </div>
                                <div className="flex items-center gap-3 text-sm text-white/60">
                                    <div className="w-1.5 h-1.5 rounded-full bg-pink-500" />
                                    Basic stitches unlocked
                                </div>
                                <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-between">
                                    <span className="text-[10px] uppercase text-white/40">Level</span>
                                    <span className="text-xs font-mono text-pink-500">Beginner → Growing</span>
                                </div>
                            </div>
                        </div>
                    </GlassCard>
                </div>
            </section>

            {/* Life Components */}
            <section className="max-w-7xl mx-auto px-6 py-20 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Interest / Work */}
                    <GlassCard className="!p-0 min-h-[400px] relative overflow-hidden group">
                        <Image
                            src="/assets/gdg.jpg"
                            alt="Volunteer Work"
                            layout="fill"
                            objectFit="cover"
                            className="group-hover:scale-105 transition-transform duration-700 opacity-60"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent flex flex-col justify-end p-8">
                            <div className="space-y-4">
                                <span className="px-3 py-1 bg-[#00ff9d] text-black text-xs font-bold font-mono rounded-full w-fit">Impact</span>
                                <h3 className="text-3xl font-bold">Community & Podcasts</h3>
                                <div className="space-y-2 text-sm text-white/80 max-w-md">
                                    <p>• Khair-e-Falah / Welfare Activities</p>
                                    <p>• Podcast Host — “The Not So-Formal Show”</p>
                                    <p>• Breaking down AI/ML topics for students</p>
                                </div>
                            </div>
                        </div>
                    </GlassCard>

                    {/* Instruments & Gym */}
                    <GlassCard className="!p-0 min-h-[400px] relative overflow-hidden group">
                        <Image
                            src="/assets/pfp.jpg"
                            alt="Lifestyle"
                            layout="fill"
                            objectFit="cover"
                            className="group-hover:scale-105 transition-transform duration-700 opacity-60 grayscale group-hover:grayscale-0"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent flex flex-col justify-end p-8">
                            <div className="flex flex-wrap gap-2 mb-4">
                                <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-lg border border-white/5">
                                    <Dumbbell size={16} className="text-[#00ff9d]" />
                                    <div>
                                        <p className="text-[10px] text-white/40 uppercase">Squat</p>
                                        <p className="font-bold text-sm">110kg</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-lg border border-white/5">
                                    <Footprints size={16} className="text-[#00ff9d]" />
                                    <div>
                                        <p className="text-[10px] text-white/40 uppercase">Daily Walks</p>
                                        <p className="font-bold text-sm">7km</p>
                                    </div>
                                </div>
                            </div>
                            <h3 className="text-3xl font-bold mb-2">Creative & Active</h3>
                            <p className="text-white/60 text-sm">Finding balance between musical experimentation and strength training consistency.</p>
                        </div>
                    </GlassCard>
                </div>
            </section>

            {/* Interesting Section - Bento Grid */}
            <section className="max-w-7xl mx-auto px-6 py-20 relative z-10 mb-40">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">

                    {/* Daily Routine - Green Card */}
                    <div className="md:col-span-1 bg-[#0d2b26] rounded-3xl p-6 text-[#00ff9d] font-mono border border-[#00ff9d]/20 relative overflow-hidden">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="font-bold text-xl text-white">Daily routine</h3>
                            <Calendar size={20} />
                        </div>
                        <div className="space-y-6 relative z-10 text-sm">
                            {[
                                { time: "6:00 AM", task: "Wake up" },
                                { time: "8:00 AM", task: "School/Work" },
                                { time: "5:00 PM", task: "Gym" },
                                { time: "6:00 PM", task: "Read books" },
                                { time: "7:00 PM", task: "Piano & Music" },
                                { time: "9:00 PM", task: "Sleep" }
                            ].map((item, i) => (
                                <div key={i}>
                                    <p className="font-bold opacity-80">{item.time}</p>
                                    <p className="text-white/80">{item.task}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Future Plan - Dark Checklist */}
                    <div className="md:col-span-1 bg-[#0f1012] rounded-3xl p-6 font-mono border border-white/5 relative">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="font-bold text-xl text-blue-400">Future plan</h3>
                            <div className="bg-blue-500/20 text-blue-400 text-xs px-2 py-1 rounded">10</div>
                        </div>
                        <div className="space-y-4 text-sm text-white/60">
                            {[
                                "Graduation", "Travel To Abroad", "Master Piano", "Master Guitar",
                                "Go Gym", "Read Books", "Learn Languages",
                                "Learn Trading", "Make Family Happy", "Make Friends Happy"
                            ].map((item, i) => (
                                <div key={i} className="flex items-center gap-3">
                                    <div className="w-4 h-4 rounded-full border border-white/20 shrink-0" />
                                    <span className="truncate">{item}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right Column - Music & Stats */}
                    <div className="md:col-span-2 flex flex-col gap-6">

                        {/* Music Player */}
                        <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-3xl p-6 text-white relative overflow-hidden h-64 flex flex-col justify-between">
                            <div className="flex gap-4">
                                <div className="w-24 h-24 rounded-2xl bg-white/20 overflow-hidden relative shadow-lg">
                                    {/* Placeholder for Album Art */}
                                    <Image src="/assets/gdg.jpg" alt="Album Art" layout="fill" objectFit="cover" />
                                </div>
                            </div>
                            <div>
                                <h3 className="font-bold text-2xl truncate">The Merry-Go-Round of...</h3>
                                <p className="text-white/60 font-mono text-sm mb-4">Howl&apos;s Moving Castle</p>
                                <div className="flex gap-4 justify-center">
                                    <SkipBack className="fill-white" />
                                    <Play className="fill-white" />
                                    <SkipForward className="fill-white" />
                                </div>
                            </div>
                        </div>

                        {/* Stats - Colorful Pills */}
                        <div className="space-y-3">
                            {[
                                { label: "Books read", val: "+50", bg: "bg-blue-500" },
                                { label: "Animes watched", val: "+300", bg: "bg-purple-500" },
                                { label: "Movies watched", val: "+200", bg: "bg-red-500" },
                                { label: "Musics learned", val: "+20", bg: "bg-green-500" },
                            ].map((stat, i) => (
                                <div key={i} className="flex gap-4 items-center">
                                    <div className={`${stat.bg} p-4 rounded-xl font-bold font-mono min-w-[160px] text-center shadow-lg text-white`}>
                                        {stat.label}
                                    </div>
                                    <div className={`${stat.bg} p-4 rounded-xl font-bold font-mono text-white shadow-lg flex items-center justify-center relative`}>
                                        {stat.val}
                                        <div className="absolute -left-2 top-1/2 -translate-y-1/2 w-4 h-4 rotate-45 bg-inherit z-[-1]" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </section>
        </main>
    );
}
