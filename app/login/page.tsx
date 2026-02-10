"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Eye, EyeOff, ArrowRight } from "lucide-react";
import Link from "next/link";
// import Image from "next/image"; // Unused now
import InteractiveEyes from "@/components/InteractiveEyes";
import { login } from "@/app/actions/auth";

export default function LoginPage() {
    const [focusedField, setFocusedField] = useState<"email" | "password" | null>(null);
    const [showPassword, setShowPassword] = useState(false);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
    }, []);

    // Bubble animation variants
    const bubbleVariants = {
        float: (i: number) => ({
            y: [0, -20, 0],
            x: [0, i % 2 === 0 ? 10 : -10, 0],
            opacity: [0.3, 0.6, 0.3],
            transition: {
                duration: 5 + i,
                repeat: Infinity,
                ease: "easeInOut",
            },
        }),
    };

    return (
        <main className="min-h-screen w-full relative overflow-hidden bg-background flex flex-col items-center justify-center p-6">
            {/* Background Gradient & Ambient Bubbles */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#0B0E14] via-[#0F172A] to-[#06B6D4]/10 pointer-events-none" />

            {/* Animated Background Particles */}
            {isClient && [...Array(8)].map((_, i) => (
                <motion.div
                    key={i}
                    custom={i}
                    variants={bubbleVariants}
                    animate="float"
                    className="absolute rounded-full bg-primary/10 blur-xl"
                    style={{
                        width: Math.random() * 100 + 50,
                        height: Math.random() * 100 + 50,
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                    }}
                />
            ))}

            {/* Main Content */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="relative z-10 w-full max-w-md flex flex-col items-center"
            >
                {/* Visual Header - Interactive Eyes */}
                <div className="mb-6 scale-90">
                    <InteractiveEyes isPasswordFocused={focusedField === "password"} />
                </div>

                {/* Glass Card */}
                <div className="w-full glass-card p-8 backdrop-blur-2xl bg-surface/40 border-white/10 shadow-2xl rounded-3xl">
                    <div className="text-center mb-8">
                        <h1 className="text-3xl font-bold font-outfit text-white mb-2 tracking-tight">Welcome Back</h1>
                        <p className="text-text-secondary text-sm">Enter your credentials to access Nexus.</p>
                    </div>

                    <form className="space-y-6" action={login}>
                        <div className="space-y-2">
                            <label className="text-xs font-medium text-text-secondary ml-1 uppercase tracking-wider">Student Email</label>
                            <motion.div
                                animate={{ scale: focusedField === "email" ? 1.02 : 1 }}
                                className={`relative group rounded-xl transition-all duration-300 ${focusedField === 'email' ? 'ring-2 ring-primary/30 bg-surface-highlight' : 'bg-surface/50 border border-white/5'}`}
                            >
                                <input
                                    type="email"
                                    name="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    onFocus={() => setFocusedField("email")}
                                    onBlur={() => setFocusedField(null)}
                                    required
                                    className="w-full bg-transparent p-4 text-white placeholder:text-white/20 outline-none rounded-xl"
                                    placeholder="rollnumber@nexus.edu.in"
                                />
                            </motion.div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-medium text-text-secondary ml-1 uppercase tracking-wider">Password</label>
                            <motion.div
                                animate={{ scale: focusedField === "password" ? 1.02 : 1 }}
                                className={`relative group rounded-xl transition-all duration-300 ${focusedField === 'password' ? 'ring-2 ring-primary/30 bg-surface-highlight' : 'bg-surface/50 border border-white/5'}`}
                            >
                                <input
                                    type={showPassword ? "text" : "password"}
                                    name="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    onFocus={() => setFocusedField("password")}
                                    onBlur={() => setFocusedField(null)}
                                    required
                                    className="w-full bg-transparent p-4 text-white placeholder:text-white/20 outline-none rounded-xl"
                                    placeholder="••••••••"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-text-secondary hover:text-white transition-colors"
                                >
                                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </motion.div>
                        </div>

                        <div className="block">
                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                type="submit"
                                className="w-full py-4 bg-primary hover:bg-primary-light text-white font-bold rounded-xl shadow-lg shadow-primary/25 flex items-center justify-center gap-2 group transition-all mt-4"
                            >
                                Sign In <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </motion.button>
                        </div>
                    </form>

                    <div className="mt-8 text-center">
                        <p className="text-xs text-text-secondary">
                            Don't have an account? <span className="text-primary hover:underline cursor-pointer">Contact Admin</span>
                        </p>
                    </div>
                </div>

                {/* Footer */}
                <p className="mt-8 text-xs text-white/20 font-medium tracking-widest uppercase">
                    Project Nexus v1.0 • Secure Campus ID
                </p>
            </motion.div>
        </main>
    );
}
