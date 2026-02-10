"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TrendingUp, Award, BookOpen, ChevronRight, BarChart2, List } from "lucide-react";
import PerformanceRadar from "./PerformanceRadar";
import Link from "next/link";

interface Subject {
    id: string;
    code: string;
    name: string;
    percentage: number;
    performance: number;
    attended: number;
    total: number;
}

interface AcademicOverviewProps {
    subjects: Subject[];
}

export default function AcademicOverview({ subjects }: AcademicOverviewProps) {
    const [viewMode, setViewMode] = useState<"chart" | "list">("chart");

    return (
        <div className="glass-card p-0 holographic overflow-hidden relative group">
            <div className="p-6 pb-0 flex items-center justify-between z-10 relative">
                <div>
                    <h3 className="text-base font-bold text-white flex items-center gap-2 group-hover:text-cyan-400 transition-colors">
                        <TrendingUp className="w-4 h-4 text-cyan-400" />
                        Academic Overview
                    </h3>
                    <p className="text-[10px] text-gray-400 font-mono mt-0.5 uppercase tracking-wider">Performance & Grades</p>
                </div>

                {/* View/Tab Switcher */}
                <div className="flex bg-[#13151A] rounded-lg p-1 border border-white/5">
                    <button
                        onClick={() => setViewMode("chart")}
                        className={`p-1.5 rounded-md transition-all ${viewMode === 'chart' ? 'bg-cyan-500/20 text-cyan-400 shadow-lg shadow-cyan-500/10' : 'text-gray-500 hover:text-white'}`}
                    >
                        <BarChart2 className="w-4 h-4" />
                    </button>
                    <button
                        onClick={() => setViewMode("list")}
                        className={`p-1.5 rounded-md transition-all ${viewMode === 'list' ? 'bg-cyan-500/20 text-cyan-400 shadow-lg shadow-cyan-500/10' : 'text-gray-500 hover:text-white'}`}
                    >
                        <List className="w-4 h-4" />
                    </button>
                </div>
            </div>

            <div className="p-6 relative z-10 min-h-[300px]">
                <AnimatePresence mode="wait">
                    {viewMode === "chart" ? (
                        <motion.div
                            key="chart"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            transition={{ duration: 0.2 }}
                            className="h-full flex flex-col items-center justify-center"
                        >
                            <div className="w-full h-[250px] flex items-center justify-center">
                                <PerformanceRadar data={subjects} />
                            </div>
                            <div className="flex justify-center gap-4 mt-2">
                                <div className="flex items-center gap-1.5 text-[10px] text-gray-400">
                                    <span className="w-2 h-2 rounded-full bg-cyan-500/50" /> Your Score
                                </div>
                                <div className="flex items-center gap-1.5 text-[10px] text-gray-400">
                                    <span className="w-2 h-2 rounded-full bg-purple-500/50" /> Class Avg.
                                </div>
                            </div>
                        </motion.div>
                    ) : (
                        <motion.div
                            key="list"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.2 }}
                            className="space-y-3"
                        >
                            {subjects.map((sub) => (
                                <Link href="/attendance" key={sub.code}>
                                    <motion.div
                                        whileHover={{ x: 4 }}
                                        className="bg-[#13151A]/50 rounded-xl p-3 border border-white/5 flex items-center justify-between group hover:border-cyan-500/30 transition-colors cursor-pointer"
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold border ${sub.percentage < 75 ? 'bg-red-500/10 border-red-500/20 text-red-500' : 'bg-cyan-500/10 border-cyan-500/20 text-cyan-500'}`}>
                                                {Math.round(sub.performance)}
                                            </div>
                                            <div>
                                                <h4 className="text-xs font-bold text-white group-hover:text-cyan-400 transition-colors">{sub.name}</h4>
                                                <p className="text-[10px] text-gray-500 font-mono">{sub.code}</p>
                                            </div>
                                        </div>
                                        <ChevronRight className="w-4 h-4 text-gray-600 group-hover:text-white" />
                                    </motion.div>
                                </Link>
                            ))}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Link to full details */}
            <div className="px-6 pb-4 pt-2 border-t border-white/5 flex justify-between items-center bg-[#0B0E14]/50">
                <span className="text-[10px] text-gray-500">Last updated: Today, 10:00 AM</span>
                <Link href="/performance">
                    <button className="text-xs text-cyan-400 hover:text-cyan-300 font-bold flex items-center gap-1">
                        Full Analytics <ChevronRight className="w-3 h-3" />
                    </button>
                </Link>
            </div>
        </div>
    );
}
