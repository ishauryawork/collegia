"use strict";
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Plus, Calendar, Clock, FileText, CheckCircle2, XCircle, AlertCircle, ChevronRight } from "lucide-react";
import Link from "next/link";

// Mock Data
const leaveHistory = [
    { id: 1, type: "Medical Leave", date: "Feb 10 - Feb 12", days: 3, status: "Pending", reason: "Viral Fever" },
    { id: 2, type: "Casual Leave", date: "Jan 15", days: 1, status: "Approved", reason: "Family Function" },
    { id: 3, type: "Duty Leave", date: "Dec 05", days: 1, status: "Rejected", reason: "Insufficient Proof" },
];

const leaveBalances = [
    { type: "Medical", total: 10, used: 2, color: "text-blue-400", bg: "bg-blue-500/10", border: "border-blue-500/20" },
    { type: "Casual", total: 8, used: 4, color: "text-green-400", bg: "bg-green-500/10", border: "border-green-500/20" },
    { type: "Duty", total: 15, used: 5, color: "text-purple-400", bg: "bg-purple-500/10", border: "border-purple-500/20" },
];

export default function LeavesPage() {
    const [activeTab, setActiveTab] = useState("history");

    return (
        <main className="min-h-screen bg-[#050608] text-gray-200 font-sans p-6 pb-28 md:p-12 relative overflow-hidden">
            {/* Cyber Grid Background */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
            </div>

            <div className="relative z-10 max-w-2xl mx-auto space-y-6">
                {/* Header */}
                <header className="flex items-center gap-4 mb-8">
                    <Link href="/">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors"
                        >
                            <ArrowLeft className="w-5 h-5 text-gray-400" />
                        </motion.button>
                    </Link>
                    <div>
                        <h1 className="text-2xl font-bold text-white">Leave Portal</h1>
                        <p className="text-gray-500 text-xs mt-0.5 font-mono">MANAGE REQUESTS • VIEW BALANCE</p>
                    </div>
                </header>

                {/* Balances */}
                <div className="grid grid-cols-3 gap-3">
                    {leaveBalances.map((balance, idx) => (
                        <motion.div
                            key={idx}
                            whileHover={{ y: -2 }}
                            className={`p-4 rounded-2xl border ${balance.border} ${balance.bg} relative overflow-hidden`}
                        >
                            <h3 className={`text-xs font-bold uppercase tracking-wider ${balance.color} mb-1`}>{balance.type}</h3>
                            <div className="flex items-end gap-1">
                                <span className="text-2xl font-bold text-white leading-none">{balance.total - balance.used}</span>
                                <span className="text-[10px] text-gray-400 mb-0.5">/ {balance.total} left</span>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Main Action Card */}
                <div className="glass-card p-6 holographic">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-lg font-bold text-white">Leave Application</h2>
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 shadow-lg shadow-blue-500/20 transition-all"
                        >
                            <Plus className="w-4 h-4" />
                            New Request
                        </motion.button>
                    </div>

                    <div className="space-y-3">
                        {leaveHistory.map((leave) => (
                            <motion.div
                                key={leave.id}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="bg-[#13151A] rounded-xl p-4 border border-white/5 flex items-center justify-between group hover:border-white/10 transition-colors"
                            >
                                <div className="flex items-start gap-4">
                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center border bg-opacity-10 
                                        ${leave.status === 'Approved' ? 'bg-green-500 border-green-500/20 text-green-500' :
                                            leave.status === 'Rejected' ? 'bg-red-500 border-red-500/20 text-red-500' :
                                                'bg-yellow-500 border-yellow-500/20 text-yellow-500'}`}
                                    >
                                        {leave.status === 'Approved' ? <CheckCircle2 className="w-5 h-5" /> :
                                            leave.status === 'Rejected' ? <XCircle className="w-5 h-5" /> :
                                                <Clock className="w-5 h-5" />}
                                    </div>
                                    <div>
                                        <h3 className="text-sm font-bold text-white">{leave.type}</h3>
                                        <p className="text-xs text-gray-500 mt-0.5 flex items-center gap-1.5">
                                            <Calendar className="w-3 h-3" /> {leave.date}
                                            <span className="w-1 h-1 rounded-full bg-gray-700" />
                                            <span>{leave.days} Day{leave.days > 1 ? 's' : ''}</span>
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <span className={`text-[10px] uppercase font-bold px-2 py-1 rounded-lg border bg-opacity-10
                                        ${leave.status === 'Approved' ? 'bg-green-500 border-green-500/20 text-green-400' :
                                            leave.status === 'Rejected' ? 'bg-red-500 border-red-500/20 text-red-400' :
                                                'bg-yellow-500 border-yellow-500/20 text-yellow-400'}`}
                                    >
                                        {leave.status}
                                    </span>
                                    <ChevronRight className="w-4 h-4 text-gray-600 group-hover:text-white transition-colors" />
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Additional Info */}
                <div className="p-4 rounded-xl bg-blue-500/5 border border-blue-500/10 flex gap-3 text-blue-300/80 text-xs leading-relaxed">
                    <AlertCircle className="w-5 h-5 shrink-0 text-blue-400" />
                    <p>Leaves for medical reasons exceeding 3 days require a medical certificate upload. Casual leaves must be applied 24 hours in advance.</p>
                </div>

            </div>
        </main>
    );
}
