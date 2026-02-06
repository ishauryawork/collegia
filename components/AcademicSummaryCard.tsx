"use client";

import { motion } from "framer-motion";
import { TrendingUp, ChevronRight, GraduationCap } from "lucide-react";
import Link from "next/link";

interface AcademicSummaryProps {
    overallAttendance: number;
    cgpa?: number;
}

export default function AcademicSummaryCard({ overallAttendance, cgpa = 9.2 }: AcademicSummaryProps) {
    const isSafe = overallAttendance >= 75;

    return (
        <Link href="/attendance">
            <motion.div
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                className="glass-card p-6 holographic cursor-pointer group relative overflow-hidden"
            >
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-bl-full blur-2xl group-hover:bg-blue-500/20 transition-colors" />

                <div className="flex justify-between items-start mb-4 relative z-10">
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <span className="p-1.5 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-400">
                                <GraduationCap size={16} />
                            </span>
                            <h3 className="text-sm font-bold text-gray-300 uppercase tracking-wider">Academic Overview</h3>
                        </div>
                        <h2 className="text-2xl font-bold text-white mt-2">
                            Batch 2025
                        </h2>
                    </div>
                    <div className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 flex items-center gap-2 group-hover:bg-white/10 transition-colors">
                        <span className="text-xs text-gray-400 font-medium">View Details</span>
                        <ChevronRight size={14} className="text-gray-400 group-hover:text-white" />
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4 relative z-10">
                    {/* Attendance Stat */}
                    <div className="bg-[#13151A]/50 rounded-xl p-3 border border-white/5">
                        <p className="text-[10px] text-gray-500 uppercase font-bold mb-1">Overall Attendance</p>
                        <div className="flex items-end gap-2">
                            <span className={`text-2xl font-bold ${isSafe ? 'text-white' : 'text-red-400'}`}>
                                {overallAttendance.toFixed(1)}%
                            </span>
                            <div className={`mb-1.5 w-2 h-2 rounded-full ${isSafe ? 'bg-green-500' : 'bg-red-500 animate-pulse'}`} />
                        </div>
                        <div className="mt-2 h-1.5 w-full bg-gray-800 rounded-full overflow-hidden">
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${overallAttendance}%` }}
                                transition={{ duration: 1, delay: 0.2 }}
                                className={`h-full rounded-full ${isSafe ? 'bg-gradient-to-r from-blue-500 to-cyan-400' : 'bg-red-500'}`}
                            />
                        </div>
                    </div>

                    {/* CGPA Stat */}
                    <div className="bg-[#13151A]/50 rounded-xl p-3 border border-white/5">
                        <p className="text-[10px] text-gray-500 uppercase font-bold mb-1">Current CGPA</p>
                        <div className="flex items-end gap-2">
                            <span className="text-2xl font-bold text-white">{cgpa}</span>
                            <TrendingUp size={16} className="text-green-500 mb-1.5" />
                        </div>
                        <p className="text-[10px] text-gray-400 mt-2">
                            Top 5% of class
                        </p>
                    </div>
                </div>
            </motion.div>
        </Link>
    );
}
