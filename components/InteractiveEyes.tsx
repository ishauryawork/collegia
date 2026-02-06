"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface InteractiveEyesProps {
    isPasswordFocused: boolean;
}

export default function InteractiveEyes({ isPasswordFocused }: InteractiveEyesProps) {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            // Calculate percentage of screen width/height (0 to 1)
            const x = e.clientX / window.innerWidth;
            const y = e.clientY / window.innerHeight;
            setMousePosition({ x, y });
        };

        window.addEventListener("mousemove", handleMouseMove);
        return () => window.removeEventListener("mousemove", handleMouseMove);
    }, []);

    // Calculate pupil translation (limit movement to keep inside eye)
    // Range: -10px to +10px
    const xOffset = (mousePosition.x - 0.5) * 30;
    const yOffset = (mousePosition.y - 0.5) * 20;

    return (
        <div className="relative w-64 h-32 flex items-center justify-center gap-6">
            {/* Left Eye */}
            <div className="relative w-24 h-24 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md rounded-full border border-white/20 shadow-[0_0_30px_rgba(59,130,246,0.2)] overflow-hidden">
                {/* Eye Glow/Highlight */}
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/20 to-transparent opacity-50" />

                <motion.div
                    initial={false}
                    animate={
                        isPasswordFocused
                            ? { height: "4px", marginTop: "10px", backgroundColor: "#60A5FA" } // Closed State
                            : { height: "100%", marginTop: "0px", backgroundColor: "transparent" } // Open State
                    }
                    transition={{ type: "spring", stiffness: 300, damping: 25 }}
                    className="w-full h-full flex items-center justify-center"
                >
                    {!isPasswordFocused && (
                        <motion.div
                            className="w-10 h-10 bg-gradient-to-tr from-blue-500 to-cyan-300 rounded-full shadow-[0_0_20px_rgba(6,182,212,0.6)] relative"
                            animate={{ x: xOffset, y: yOffset }}
                            transition={{ type: "tween", ease: "linear", duration: 0 }}
                        >
                            {/* Pupil Glint */}
                            <div className="absolute top-2 right-2 w-3 h-3 bg-white rounded-full opacity-80" />
                        </motion.div>
                    )}
                </motion.div>
            </div>

            {/* Right Eye */}
            <div className="relative w-24 h-24 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md rounded-full border border-white/20 shadow-[0_0_30px_rgba(59,130,246,0.2)] overflow-hidden">
                {/* Eye Glow/Highlight */}
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/20 to-transparent opacity-50" />

                <motion.div
                    initial={false}
                    animate={
                        isPasswordFocused
                            ? { height: "4px", marginTop: "10px", backgroundColor: "#60A5FA" } // Closed State
                            : { height: "100%", marginTop: "0px", backgroundColor: "transparent" } // Open State
                    }
                    transition={{ type: "spring", stiffness: 300, damping: 25 }}
                    className="w-full h-full flex items-center justify-center"
                >
                    {!isPasswordFocused && (
                        <motion.div
                            className="w-10 h-10 bg-gradient-to-tr from-blue-500 to-cyan-300 rounded-full shadow-[0_0_20px_rgba(6,182,212,0.6)] relative"
                            animate={{ x: xOffset, y: yOffset }}
                            transition={{ type: "tween", ease: "linear", duration: 0 }}
                        >
                            {/* Pupil Glint */}
                            <div className="absolute top-2 right-2 w-3 h-3 bg-white rounded-full opacity-80" />
                        </motion.div>
                    )}
                </motion.div>
            </div>
        </div>
    );
}
