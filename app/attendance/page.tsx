"use client";

import { motion } from "framer-motion";
import { ArrowLeft, MoreVertical, AlertCircle, CheckCircle2, XCircle } from "lucide-react";
import Link from "next/link";
import { useState, useEffect } from "react";
import { getStudentAttendance } from "../actions/attendance";

export default function AttendancePage() {
    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function loadData() {
            try {
                const result = await getStudentAttendance();
                setData(result);
            } catch (error) {
                console.error("Failed to fetch attendance:", error);
            } finally {
                setLoading(false);
            }
        }
        loadData();
    }, []);

    // Animation Variants
    const containerVariants = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
            },
        },
    };

    const cardVariants = {
        hidden: { opacity: 0, y: 50, scale: 0.9 },
        show: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: { type: "spring", stiffness: 100, damping: 15 }
        },
    };

    // Helper to get status color
    const getStatus = (percentage: number) => {
        if (percentage > 75) return { color: "text-green-500", label: "Safe", borderColor: "border-green-500/20", bg: "bg-green-500/10" };
        if (percentage < 75) return { color: "text-red-500", label: "Danger", borderColor: "border-red-500/20", bg: "bg-red-500/10" };
        return { color: "text-yellow-500", label: "On Edge", borderColor: "border-yellow-500/20", bg: "bg-yellow-500/10" };
    };

    if (loading) {
        return (
            <main className="min-h-screen w-full bg-[#0B0E14] flex items-center justify-center">
                <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
            </main>
        );
    }

    return (
        <main className="min-h-screen w-full relative overflow-hidden bg-[#0B0E14] text-gray-200 font-sans pb-24">
            {/* Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#0B0E14] via-[#0F172A] to-[#1E293B] pointer-events-none" />

            {/* Header */}
            <header className="relative z-10 p-6 flex items-center justify-between">
                <Link href="/">
                    <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} className="p-2 rounded-full bg-white/5 backdrop-blur-md border border-white/10 text-white">
                        <ArrowLeft size={24} />
                    </motion.div>
                </Link>
                <h1 className="text-2xl font-bold font-outfit text-white tracking-wide">Attendance</h1>
                <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} className="p-2 rounded-full bg-white/5 backdrop-blur-md border border-white/10 text-white">
                    <MoreVertical size={24} />
                </motion.div>
            </header>

            {/* Content Container */}
            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="show"
                className="relative z-10 px-6 pb-20 space-y-6 max-w-lg mx-auto"
            >
                {/* Summary Card */}
                <motion.div variants={cardVariants} className="p-6 rounded-3xl bg-gradient-to-r from-blue-600 to-blue-500 shadow-lg shadow-blue-500/20 border border-white/10 relative overflow-hidden group">
                    <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full blur-2xl group-hover:scale-110 transition-transform duration-500" />
                    <div className="relative z-10">
                        <p className="text-blue-100 text-sm font-medium uppercase tracking-wider mb-1">Overall Attendance</p>
                        <div className="flex items-end gap-2">
                            <h2 className="text-5xl font-bold text-white">{data?.overall.toFixed(1)}%</h2>
                            <span className="mb-2 text-blue-100/80 font-medium">
                                {data?.overall >= 75 ? "Safe Zone" : "Risk Zone"}
                            </span>
                        </div>
                        <div className="mt-4 h-2 w-full bg-black/20 rounded-full overflow-hidden">
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${data?.overall}%` }}
                                transition={{ duration: 1, delay: 0.5 }}
                                className={`h-full rounded-full shadow-[0_0_10px_rgba(255,255,255,0.5)] ${data?.overall < 75 ? "bg-red-400" : "bg-white"}`}
                            />
                        </div>
                    </div>
                </motion.div>

                {/* Subject Cards */}
                {data?.subjects.map((sub: any, idx: number) => {
                    const status = getStatus(sub.percentage);
                    return (
                        <motion.div
                            key={idx}
                            variants={cardVariants}
                            whileHover={{ y: -5, scale: 1.02 }}
                            className="glass-card p-5 relative overflow-hidden"
                        >
                            <div className="flex items-start justify-between">
                                <div>
                                    <div className="flex items-center gap-2 mb-1">
                                        <span className="px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-[10px] text-gray-400 font-mono">
                                            {sub.code}
                                        </span>
                                    </div>
                                    <h3 className="text-lg font-bold text-white mb-1">{sub.name}</h3>
                                    <p className="text-xs text-gray-400">{sub.faculty} • {sub.credits} Credits</p>

                                    {/* Status Tag */}
                                    <div className={`mt-4 inline-flex items-center px-2 py-1 rounded-md border ${status.bg} ${status.borderColor} ${status.color}`}>
                                        <span className="text-[10px] font-bold uppercase tracking-wide">{status.label}</span>
                                    </div>
                                </div>

                                {/* Circular Progress */}
                                <div className="relative w-16 h-16 flex items-center justify-center">
                                    <svg className="w-full h-full -rotate-90">
                                        <circle cx="32" cy="32" r="28" stroke="currentColor" strokeWidth="4" fill="transparent" className="text-gray-800" />
                                        <motion.circle
                                            cx="32" cy="32" r="28"
                                            stroke="currentColor"
                                            strokeWidth="4"
                                            fill="transparent"
                                            strokeDasharray="175.93"
                                            strokeDashoffset={175.93 - (175.93 * sub.percentage) / 100}
                                            strokeLinecap="round"
                                            className={`${status.color} drop-shadow-[0_0_4px_rgba(255,255,255,0.3)]`}
                                            initial={{ strokeDashoffset: 175.93 }}
                                            animate={{ strokeDashoffset: 175.93 - (175.93 * sub.percentage) / 100 }}
                                            transition={{ duration: 1.5, delay: 0.2 + idx * 0.1 }}
                                        />
                                    </svg>
                                    <span className="absolute text-xs font-bold text-white">{sub.percentage.toFixed(0)}%</span>
                                </div>
                            </div>

                            {/* Footer Insight */}
                            <div className="mt-3 pt-3 border-t border-white/5 flex items-center justify-between text-xs">
                                <span className="text-gray-400">
                                    {sub.attended}/{sub.total} Classes
                                </span>
                                {sub.percentage < 75 ? (
                                    <span className="text-red-400 font-medium">
                                        ⚠️ Need {Math.ceil((0.75 * sub.total - sub.attended) / 0.25)} to reach 75%
                                    </span>
                                ) : (
                                    <span className="text-gray-500">
                                        Safe Zone
                                    </span>
                                )}
                            </div>
                        </motion.div>
                    )
                })}
            </motion.div>
        </main>
    );
}
