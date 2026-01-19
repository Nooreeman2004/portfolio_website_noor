"use client";

import { useEffect } from "react";
import { motion, useSpring, useMotionValue } from "framer-motion";

export const CursorHighlight = () => {
    const cursorX = useMotionValue(-100);
    const cursorY = useMotionValue(-100);

    const springConfig = { damping: 25, stiffness: 700 };
    const cursorXSpring = useSpring(cursorX, springConfig);
    const cursorYSpring = useSpring(cursorY, springConfig);

    useEffect(() => {
        const moveCursor = (e: MouseEvent) => {
            cursorX.set(e.clientX - 250); // Center the 500px circle
            cursorY.set(e.clientY - 250);
        };

        window.addEventListener("mousemove", moveCursor);

        return () => {
            window.removeEventListener("mousemove", moveCursor);
        };
    }, [cursorX, cursorY]);

    return (
        <motion.div
            className="fixed top-0 left-0 w-[500px] h-[500px] rounded-full pointer-events-none z-50"
            style={{
                translateX: cursorXSpring,
                translateY: cursorYSpring,
                background: "radial-gradient(circle, rgba(0, 255, 157, 0.08) 0%, rgba(0, 0, 0, 0) 70%)",
                mixBlendMode: "screen"
            }}
        />
    );
};
