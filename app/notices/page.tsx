"use strict";
"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Search, Filter, Megaphone, Calendar, ChevronRight } from "lucide-react";
import Link from "next/link";

const notices = [
    { id: 1, title: "Tech Fiest - Hackathon Registration Open", date: "Today", category: "Event", priority: "High" },
    { id: 2, title: "Revised Sessional Dates", date: "Yesterday", category: "Academic", priority: "High" },
    { id: 3, title: "Library Closed on Second Saturday", date: "Feb 08", category: "General", priority: "Medium" },
    { id: 4, title: "Scholarship Applications Deadline", date: "Feb 05", category: "Admin", priority: "Low" }
];

export default function NoticesPage() {
    return (
        <main className="min-h-screen bg-[#050608] text-gray-200 font-sans p-6 md:p-12 relative overflow-hidden">
            {/* Cyber Grid Background */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
            </div>

            <div className="relative z-10 max-w-2xl mx-auto space-y-6">
                <header className="flex items-center gap-4 mb-4">
                    <Link href="/">
                        <motion.button whileHover={{ scale: 1.05 }} className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors">
                            <ArrowLeft className="w-5 h-5 text-gray-400" />
                        </motion.button>
                    </Link>
                    <h1 className="text-2xl font-bold text-white">Notices</h1>
                </header>

                <div className="space-y-3">
                    {notices.map((notice) => (
                        <motion.div
                            key={notice.id}
                            whileHover={{ x: 4 }}
                            className="bg-[#13151A] rounded-xl p-4 border border-white/5 flex items-center gap-4 group cursor-pointer"
                        >
                            <div className="w-12 h-12 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                                <Megaphone className="w-6 h-6" />
                            </div>
                            <div className="flex-1">
                                <h3 className="text-sm font-bold text-white group-hover:text-blue-400 transition-colors">{notice.title}</h3>
                                <div className="flex items-center gap-3 mt-1">
                                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-white/5 text-gray-400 uppercase">{notice.category}</span>
                                    <span className="text-[10px] text-gray-500 flex items-center gap-1"><Calendar className="w-3 h-3" /> {notice.date}</span>
                                </div>
                            </div>
                            <ChevronRight className="w-5 h-5 text-gray-600 group-hover:text-white" />
                        </motion.div>
                    ))}
                </div>
            </div>
        </main>
    );
}
