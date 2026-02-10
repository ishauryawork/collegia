"use strict";
"use client";

import { motion } from "framer-motion";
import { ArrowLeft, CreditCard, Download, History, ChevronRight, IndianRupee, PieChart, AlertTriangle } from "lucide-react";
import Link from "next/link";

// Mock Data
const transactions = [
    { id: "TXN102938", date: "Jan 05, 2026", description: "Semester 4 Tuition Fee", amount: 85000, status: "Success" },
    { id: "TXN102939", date: "Jan 05, 2026", description: "Hostel Fee (Sem 4)", amount: 45000, status: "Success" },
    { id: "TXN102940", date: "Dec 12, 2025", description: "Exam Fee (Re-appear)", amount: 1500, status: "Pending" },
];

export default function FeesPage() {
    return (
        <main className="min-h-screen bg-[#050608] text-gray-200 font-sans p-6 pb-28 md:p-12 relative overflow-hidden">
            {/* Cyber Grid Background */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
            </div>

            <div className="relative z-10 max-w-2xl mx-auto space-y-6">

                {/* Header */}
                <header className="flex items-center gap-4 mb-4">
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
                        <h1 className="text-2xl font-bold text-white">Fee Status</h1>
                        <p className="text-gray-500 text-xs mt-0.5 font-mono">FINANCIAL OVERVIEW</p>
                    </div>
                </header>

                {/* Due Card */}
                <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-red-500/20 to-orange-600/20 border border-orange-500/30 p-8"
                >
                    <div className="flex justify-between items-start relative z-10">
                        <div>
                            <span className="inline-flex items-center gap-2 px-2.5 py-1 rounded-lg bg-orange-500/20 border border-orange-500/20 text-orange-200 text-[10px] font-bold uppercase tracking-wider mb-2">
                                <AlertTriangle className="w-3 h-3" /> Payment Due
                            </span>
                            <h2 className="text-4xl font-bold text-white flex items-end gap-1">
                                <span className="text-2xl text-gray-400 mb-1">₹</span>
                                1,500
                            </h2>
                            <p className="text-sm text-gray-300 mt-1">Pending Exam Fee</p>
                        </div>
                        <button className="bg-white text-black px-6 py-3 rounded-xl font-bold text-sm hover:scale-105 active:scale-95 transition-all shadow-xl shadow-white/10">
                            Pay Now
                        </button>
                    </div>

                    {/* Background Pattern */}
                    <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-orange-500/20 blur-[60px] rounded-full" />
                </motion.div>

                {/* Transaction History */}
                <div className="space-y-4">
                    <div className="flex items-center justify-between px-1">
                        <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider flex items-center gap-2">
                            <History className="w-4 h-4" /> Transactions
                        </h3>
                        <button className="text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1">
                            <Download className="w-3 h-3" /> Statement
                        </button>
                    </div>

                    <div className="bg-[#13151A]/50 border border-white/5 rounded-2xl overflow-hidden backdrop-blur-md">
                        {transactions.map((txn, idx) => (
                            <div key={txn.id} className="p-4 border-b border-white/5 last:border-0 hover:bg-white/5 transition-colors flex items-center justify-between group">
                                <div className="flex items-center gap-4">
                                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center border ${txn.status === 'Success' ? 'bg-green-500/10 border-green-500/20 text-green-500' : 'bg-yellow-500/10 border-yellow-500/20 text-yellow-500'
                                        }`}>
                                        <CreditCard className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <h4 className="text-sm font-bold text-white group-hover:text-blue-400 transition-colors">{txn.description}</h4>
                                        <p className="text-xs text-gray-500 mt-0.5">{txn.date} • {txn.id}</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="text-sm font-bold text-white">₹{txn.amount.toLocaleString()}</p>
                                    <p className={`text-[10px] font-bold uppercase mt-0.5 ${txn.status === 'Success' ? 'text-green-500' : 'text-yellow-500'
                                        }`}>{txn.status}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </main>
    );
}
