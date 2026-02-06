"use client";

import { motion } from "framer-motion";
import { ArrowLeft, MoreVertical, FileText } from "lucide-react";
import Link from "next/link";

export default function MarksPage() {
    return (
        <main className="min-h-screen w-full relative overflow-hidden bg-[#0B0E14] text-gray-200 font-sans p-6 pb-24">
            <div className="absolute inset-0 bg-gradient-to-br from-[#0B0E14] via-[#0F172A] to-[#1E293B] pointer-events-none" />

            <header className="relative z-10 flex items-center justify-between mb-8">
                <Link href="/">
                    <div className="p-2 rounded-full bg-white/5 backdrop-blur-md border border-white/10 text-white">
                        <ArrowLeft size={24} />
                    </div>
                </Link>
                <h1 className="text-2xl font-bold font-outfit text-white tracking-wide">Marks</h1>
                <div className="p-2 rounded-full bg-white/5 backdrop-blur-md border border-white/10 text-white">
                    <MoreVertical size={24} />
                </div>
            </header>

            <div className="relative z-10 flex flex-col items-center justify-center h-[60vh] text-center space-y-4">
                <div className="p-6 bg-purple-500/10 rounded-full mb-4">
                    <FileText className="w-16 h-16 text-purple-400" />
                </div>
                <h2 className="text-2xl font-bold text-white">Academic Performance</h2>
                <p className="text-gray-400 max-w-xs">
                    Visualizing your grades and CGPA trends... The AI is crunching the numbers.
                </p>
            </div>
        </main>
    );
}
