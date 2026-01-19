
"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface GlassCardProps {
    children: React.ReactNode;
    className?: string;
    hoverEffect?: boolean;
}

export const GlassCard = ({ children, className, hoverEffect = true }: GlassCardProps) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={hoverEffect ? { scale: 1.02, y: -5 } : {}}
            className={cn(
                "bg-[#0a0a0a] backdrop-blur-md border border-white/10 rounded-2xl transition-all duration-300 p-6 flex flex-col gap-4 relative overflow-hidden group",
                hoverEffect && "hover:border-accent/40 hover:shadow-glass-glow cursor-pointer",
                className
            )}
        >
            <div className="absolute inset-0 bg-gradient-to-br from-[#00ff9d]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            {children}
        </motion.div>
    );
};
