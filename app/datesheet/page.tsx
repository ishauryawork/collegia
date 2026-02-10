"use strict";
"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Calendar, MapPin, Clock, Download, ChevronRight } from "lucide-react";
import Link from "next/link";

// Mock Data
const exams = [
    { date: "15 Feb", day: "Monday", subject: "Artificial Intelligence", code: "CS-401", time: "10:00 AM - 01:00 PM", venue: "Examination Hall A" },
    { date: "17 Feb", day: "Wednesday", subject: "Compiler Design", code: "CS-402", time: "10:00 AM - 01:00 PM", venue: "Lecture Block 3" },
    { date: "19 Feb", day: "Friday", subject: "Cloud Computing", code: "CS-405", time: "02:00 PM - 05:00 PM", venue: "Examination Hall B" },
    { date: "22 Feb", day: "Monday", subject: "Project Management", code: "HU-301", time: "10:00 AM - 12:00 PM", venue: "Lecture Block 1" },
];

export default function DateSheetPage() {
    return (
        <main className="min-h-screen bg-[#050608] text-gray-200 font-sans p-6 pb-28 md:p-12 relative overflow-hidden">
            {/* Cyber Grid Background */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
            </div>

            <div className="relative z-10 max-w-2xl mx-auto space-y-6">

                {/* Header */}
                <header className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-4">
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
                            <h1 className="text-2xl font-bold text-white">Date Sheet</h1>
                            <p className="text-gray-500 text-xs mt-0.5 font-mono">END SEMESTER EXAMS • MAY 2026</p>
                        </div>
                    </div>
                    <button className="bg-white/5 hover:bg-white/10 text-white px-4 py-2 rounded-xl text-xs font-bold border border-white/10 flex items-center gap-2 transition-colors">
                        <Download className="w-4 h-4" /> PDF
                    </button>
                </header>

                {/* Exam List */}
                <div className="space-y-4">
                    {exams.map((exam, idx) => (
                        <motion.div
                            key={exam.code}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            whileHover={{ scale: 1.01 }}
                            className="group relative overflow-hidden bg-[#13151A] rounded-2xl p-0 border border-white/5 hover:border-blue-500/30 transition-all"
                        >
                            <div className="absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b from-blue-500 to-cyan-500 opacity-60 group-hover:opacity-100 transition-opacity" />

                            <div className="flex items-stretch">
                                {/* Date Box */}
                                <div className="p-4 md:p-6 bg-white/5 flex flex-col items-center justify-center min-w-[90px] text-center border-r border-white/5">
                                    <span className="text-xs font-bold text-blue-400 uppercase tracking-wider">{exam.day.substring(0, 3)}</span>
                                    <span className="text-2xl font-bold text-white mt-1">{exam.date.split(' ')[0]}</span>
                                    <span className="text-[10px] text-gray-500 uppercase">{exam.date.split(' ')[1]}</span>
                                </div>

                                {/* Details */}
                                <div className="p-4 md:p-6 flex-1 flex flex-col justify-center">
                                    <div className="flex justify-between items-start mb-2">
                                        <div>
                                            <h3 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors">{exam.subject}</h3>
                                            <p className="text-xs text-gray-400 font-mono mt-0.5">{exam.code}</p>
                                        </div>
                                        <div className="hidden md:flex items-center gap-2 px-2 py-1 rounded bg-white/5 border border-white/5">
                                            <Clock className="w-3 h-3 text-gray-400" />
                                            <span className="text-xs text-gray-300">{exam.time}</span>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-4 text-xs text-gray-500">
                                        <span className="flex items-center gap-1.5 md:hidden">
                                            <Clock className="w-3 h-3" /> {exam.time}
                                        </span>
                                        <span className="flex items-center gap-1.5 text-gray-400">
                                            <MapPin className="w-3 h-3" /> {exam.venue}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Footer Info */}
                <div className="text-center mt-8">
                    <p className="text-xs text-gray-600">
                        Exam dates are tentative and subject to change. <br className="hidden md:block" />
                        Please check notice board for updates 24 hours prior.
                    </p>
                </div>

            </div>
        </main>
    );
}
