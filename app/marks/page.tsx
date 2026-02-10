"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ChevronDown, ChevronUp, Award, TrendingUp, AlertCircle, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { getStudentMarks } from "../actions/marks";

export default function MarksPage() {
    const [data, setData] = useState<any>(null);
    const [selectedSem, setSelectedSem] = useState<any>(null);
    const [expandedSubject, setExpandedSubject] = useState<string | null>(null);

    useEffect(() => {
        async function load() {
            const res = await getStudentMarks();
            setData(res);
            // Default to current semester
            const current = res.semesters.find((s: any) => s.current) || res.semesters[0];
            setSelectedSem(current);
        }
        load();
    }, []);

    const toggleSubject = (code: string) => {
        setExpandedSubject(expandedSubject === code ? null : code);
    };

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

    if (!data || !selectedSem) return (
        <div className="min-h-screen bg-[#050608] flex items-center justify-center">
            <div className="w-8 h-8 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
    );

    return (
        <main className="min-h-screen w-full bg-[#050608] text-white font-sans pb-24 overflow-x-hidden selection:bg-cyan-500/30">
            {/* Background Effects */}
            <div className="fixed inset-0 pointer-events-none">
                <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-purple-600/10 blur-[100px] rounded-full" />
                <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-600/10 blur-[100px] rounded-full" />
            </div>

            {/* Header */}
            <header className="relative z-10 p-6 backdrop-blur-sm sticky top-0 bg-[#050608]/80 border-b border-white/5 z-50">
                <div className="flex items-center justify-between">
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
                        <h1 className="text-xl font-bold font-outfit">Exam Results</h1>
                    </div>

                    {/* Semester Selector */}
                    <div className="relative group">
                        <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#13151A] border border-white/10 text-sm font-medium hover:border-cyan-500/50 transition-colors">
                            {selectedSem.name}
                            <ChevronDown className="w-4 h-4 text-gray-500" />
                        </button>
                        <div className="absolute right-0 top-full mt-2 w-40 bg-[#13151A] border border-white/10 rounded-xl overflow-hidden shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all transform origin-top-right z-50">
                            {data.semesters.map((sem: any) => (
                                <button
                                    key={sem.id}
                                    onClick={() => setSelectedSem(sem)}
                                    className={`w-full text-left px-4 py-2.5 text-sm hover:bg-white/5 transition-colors ${selectedSem.id === sem.id ? 'text-cyan-400 bg-cyan-500/10' : 'text-gray-400'}`}
                                >
                                    {sem.name}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </header>

            <motion.div
                key={selectedSem.id} // Re-animate on semester change
                variants={containerVariants}
                initial="hidden"
                animate="show"
                className="relative z-10 p-6 space-y-6 max-w-2xl mx-auto"
            >
                {/* SGPA Card */}
                <motion.div variants={itemVariants} className="p-6 rounded-3xl bg-gradient-to-br from-cyan-900/20 to-blue-900/20 border border-cyan-500/20 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-32 bg-cyan-500/10 blur-[80px] rounded-full" />
                    <div className="relative z-10 flex justify-between items-end">
                        <div className="space-y-1">
                            <p className="text-cyan-400 text-xs font-bold uppercase tracking-widest">Semester Performance</p>
                            <h2 className="text-5xl font-bold text-white">{selectedSem.sgpa}</h2>
                            <p className="text-sm text-gray-400 font-mono">SGPA Secured</p>
                        </div>
                        <div className="text-right">
                            <div className="flex items-center gap-2 mb-1 justify-end">
                                <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase border ${selectedSem.sgpa >= 9 ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' : 'bg-yellow-500/10 border-yellow-500/20 text-yellow-400'}`}>
                                    {selectedSem.sgpa >= 9 ? 'Outstanding' : 'Good'}
                                </span>
                            </div>
                            <p className="text-xs text-gray-500">Total Credits: {selectedSem.subjects.reduce((acc: number, sub: any) => acc + sub.credits, 0)}</p>
                        </div>
                    </div>
                </motion.div>

                {/* Subject List */}
                <div className="space-y-4">
                    {selectedSem.subjects.map((sub: any) => (
                        <motion.div
                            key={sub.code}
                            variants={itemVariants}
                            className="bg-[#0F1115] border border-white/5 rounded-2xl overflow-hidden"
                        >
                            <div
                                onClick={() => toggleSubject(sub.code)}
                                className="p-4 flex items-center justify-between cursor-pointer hover:bg-white/5 transition-colors"
                            >
                                <div className="flex items-center gap-4">
                                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-lg font-bold ${sub.grade === 'O' || sub.grade === 'A+' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                                            sub.grade === 'F' ? 'bg-red-500/10 text-red-400 border border-red-500/20' :
                                                'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                                        }`}>
                                        {sub.grade}
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-white text-sm">{sub.name}</h3>
                                        <p className="text-xs text-gray-500 font-mono">{sub.code} • {sub.credits} Credits</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="text-right hidden sm:block">
                                        <p className="text-sm font-bold text-white">{sub.total}/100</p>
                                        <p className="text-[10px] text-gray-500 uppercase">Total Score</p>
                                    </div>
                                    {expandedSubject === sub.code ? <ChevronUp className="w-5 h-5 text-gray-500" /> : <ChevronDown className="w-5 h-5 text-gray-500" />}
                                </div>
                            </div>

                            {/* Expandable Details */}
                            <AnimatePresence>
                                {expandedSubject === sub.code && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        className="border-t border-white/5 bg-[#13151A]"
                                    >
                                        <div className="p-4 space-y-3">
                                            {sub.components.length > 0 ? sub.components.map((comp: any, idx: number) => (
                                                <div key={idx} className="flex items-center gap-3">
                                                    <div className="w-20 text-xs text-gray-400">{comp.name}</div>
                                                    <div className="flex-1 h-2 bg-gray-800 rounded-full overflow-hidden">
                                                        <motion.div
                                                            initial={{ width: 0 }}
                                                            animate={{ width: `${(comp.scored / comp.max) * 100}%` }}
                                                            className={`h-full rounded-full ${(comp.scored / comp.max) >= 0.8 ? 'bg-emerald-500' :
                                                                    (comp.scored / comp.max) >= 0.5 ? 'bg-yellow-500' : 'bg-red-500'
                                                                }`}
                                                        />
                                                    </div>
                                                    <div className="w-16 text-right text-xs font-mono text-white">
                                                        {comp.scored}/{comp.max}
                                                    </div>
                                                </div>
                                            )) : (
                                                <div className="text-center text-xs text-gray-600 py-2">Detailed breakdown not available for previous semesters.</div>
                                            )}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    ))}
                </div>

            </motion.div>
        </main>
    );
}

