"use client";

import { motion } from "framer-motion";
import { ArrowLeft, TrendingUp, Award, BookOpen, AlertCircle, Sparkles } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import GradeTrendChart from "../../components/GradeTrendChart";
import PerformanceRadar from "../../components/PerformanceRadar";
import { getStudentAttendance } from "../actions/attendance";

export default function PerformancePage() {
    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function load() {
            const res = await getStudentAttendance();
            setData(res);
            setLoading(false);
        }
        load();
    }, []);

    const containerVariants = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
    };

    return (
        <main className="min-h-screen w-full bg-[#050608] text-white font-sans pb-24 overflow-x-hidden selection:bg-cyan-500/30">
            {/* Background Effects */}
            <div className="fixed inset-0 pointer-events-none">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-cyan-500/10 blur-[100px] rounded-full" />
                <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-blue-600/10 blur-[100px] rounded-full" />
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-20" />
            </div>

            {/* Header */}
            <header className="relative z-10 p-6 flex items-center justify-between backdrop-blur-sm sticky top-0 bg-[#050608]/80 border-b border-white/5">
                <div className="flex items-center gap-4">
                    <Link href="/">
                        <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            className="p-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
                        >
                            <ArrowLeft className="w-5 h-5" />
                        </motion.button>
                    </Link>
                    <div>
                        <h1 className="text-xl font-bold font-outfit">Academic Performance</h1>
                        <p className="text-xs text-gray-500 font-mono">SEMESTER 5 • 2025-26</p>
                    </div>
                </div>
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest">Excellent</span>
                </div>
            </header>

            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="show"
                className="relative z-10 p-6 space-y-6 max-w-2xl mx-auto"
            >
                {/* Key Metrics Grid */}
                <div className="grid grid-cols-2 gap-4">
                    <motion.div variants={itemVariants} className="p-5 rounded-2xl bg-[#0F1115] border border-white/5 relative overflow-hidden group hover:border-cyan-500/30 transition-colors">
                        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                        <div className="flex justify-between items-start mb-2">
                            <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400">
                                <Award className="w-5 h-5" />
                            </div>
                            <span className="text-[10px] text-gray-500 font-mono">+0.4 vs Last Sem</span>
                        </div>
                        <h3 className="text-3xl font-bold text-white">9.2</h3>
                        <p className="text-xs text-gray-400 mt-1">Current CGPA</p>
                    </motion.div>

                    <motion.div variants={itemVariants} className="p-5 rounded-2xl bg-[#0F1115] border border-white/5 relative overflow-hidden group hover:border-purple-500/30 transition-colors">
                        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                        <div className="flex justify-between items-start mb-2">
                            <div className="p-2 rounded-lg bg-purple-500/10 text-purple-400">
                                <BookOpen className="w-5 h-5" />
                            </div>
                            <span className="text-[10px] text-gray-500 font-mono">No Backlogs</span>
                        </div>
                        <h3 className="text-3xl font-bold text-white">24</h3>
                        <p className="text-xs text-gray-400 mt-1">Total Credits</p>
                    </motion.div>
                </div>

                {/* Grade Trend Chart */}
                <motion.div variants={itemVariants} className="p-6 rounded-3xl bg-[#0F1115] border border-white/5 relative overflow-hidden">
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h3 className="text-base font-bold flex items-center gap-2">
                                <TrendingUp className="w-4 h-4 text-emerald-400" />
                                CGPA Progression
                            </h3>
                            <p className="text-xs text-gray-500 mt-1">Consistent upward trend observed.</p>
                        </div>
                    </div>
                    {/* Add chart here */}
                    <div className="h-[250px] w-full">
                        <GradeTrendChart />
                    </div>
                </motion.div>

                {/* Skill Radar Analysis */}
                {data && (
                    <motion.div variants={itemVariants} className="p-6 rounded-3xl bg-[#0F1115] border border-white/5 relative overflow-hidden">
                        <div className="flex items-center justify-between mb-2">
                            <div>
                                <h3 className="text-base font-bold flex items-center gap-2">
                                    <Sparkles className="w-4 h-4 text-purple-400" />
                                    Skill Analysis
                                </h3>
                                <p className="text-xs text-gray-500 mt-1">Based on internal assessment scores.</p>
                            </div>
                        </div>
                        <div className="h-[300px] w-full -ml-4">
                            <PerformanceRadar data={data.subjects} />
                        </div>
                    </motion.div>
                )}

                {/* Subject Insights List */}
                <motion.div variants={itemVariants} className="space-y-4">
                    <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider px-2">Subject Insights</h3>
                    {data ? data.subjects.map((sub: any, i: number) => (
                        <div key={i} className="p-4 rounded-xl bg-[#0F1115] border border-white/5 flex items-center justify-between hover:bg-white/5 transition-colors cursor-pointer group">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-lg bg-gray-800 flex items-center justify-center font-bold text-sm text-gray-300 group-hover:text-white transition-colors">
                                    {sub.code.slice(-3)}
                                </div>
                                <div>
                                    <h4 className="font-bold text-sm text-white">{sub.name}</h4>
                                    <div className="flex items-center gap-3 mt-1">
                                        <span className="text-[10px] bg-green-500/10 text-green-400 px-1.5 py-0.5 rounded border border-green-500/20">
                                            Score: {sub.performance}/100
                                        </span>
                                        <span className="text-[10px] text-gray-500">
                                            Attendance: {sub.percentage.toFixed(0)}%
                                        </span>
                                    </div>
                                </div>
                            </div>
                            <div className="p-2 rounded-full hover:bg-white/10 text-gray-500 hover:text-white transition-colors">
                                <AlertCircle className="w-4 h-4" />
                            </div>
                        </div>
                    )) : (
                        <div className="text-center py-10 text-gray-500 text-xs animate-pulse">Analyzing academic data...</div>
                    )}
                </motion.div>

            </motion.div>
        </main>
    );
}
