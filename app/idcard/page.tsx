"use strict";
"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Library, QrCode, Wifi, Copy, Share2 } from "lucide-react";
import Link from "next/link";
// import Image from "next/image"; // Using div placeholder for now

export default function IDCardPage() {
    return (
        <main className="min-h-screen bg-[#050608] text-gray-200 font-sans p-6 flex flex-col items-center justify-center relative overflow-hidden">
            {/* Cyber Grid Background */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
            </div>

            <div className="w-full max-w-md relative z-10">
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
                    <h1 className="text-2xl font-bold text-white">Digital ID</h1>
                </header>

                <motion.div
                    initial={{ rotateY: 90, opacity: 0 }}
                    animate={{ rotateY: 0, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 100, damping: 20 }}
                    className="relative aspect-[0.63] rounded-3xl overflow-hidden shadow-2xl border border-white/10 group"
                >
                    {/* Glass/Holographic Effect */}
                    <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent backdrop-blur-md z-10 pointer-events-none" />
                    <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/20 via-transparent to-purple-500/20 z-0" />

                    {/* Card Content */}
                    <div className="relative z-20 h-full flex flex-col p-8 text-center text-white">

                        {/* Header */}
                        <div className="flex justify-between items-start mb-8">
                            <div className="flex items-center gap-2">
                                <div className="w-8 h-8 rounded-lg bg-blue-500 flex items-center justify-center font-bold text-lg">N</div>
                                <span className="font-bold tracking-widest text-sm">NEXUS</span>
                            </div>
                            <Wifi className="w-5 h-5 text-white/50 rotate-90" />
                        </div>

                        {/* Photo */}
                        <div className="mx-auto w-32 h-32 rounded-full p-1 bg-gradient-to-tr from-blue-400 to-purple-400 mb-6">
                            <div className="w-full h-full rounded-full bg-gray-800 overflow-hidden relative">
                                {/* Placeholder for user image */}
                                <div className="absolute inset-0 flex items-center justify-center text-4xl">👨🏻‍🎓</div>
                            </div>
                        </div>

                        {/* Details */}
                        <h2 className="text-2xl font-bold mb-1">Shaurya Kapoor</h2>
                        <p className="text-blue-300 font-medium mb-6">Computer Science & Eng.</p>

                        <div className="grid grid-cols-2 gap-4 text-left text-xs bg-white/5 p-4 rounded-2xl mb-6">
                            <div>
                                <p className="text-gray-400 mb-1">Roll Number</p>
                                <p className="font-mono font-bold">25BCS-420</p>
                            </div>
                            <div>
                                <p className="text-gray-400 mb-1">Valid Thru</p>
                                <p className="font-mono font-bold">07/2029</p>
                            </div>
                            <div>
                                <p className="text-gray-400 mb-1">DOB</p>
                                <p className="font-mono font-bold">15/08/2004</p>
                            </div>
                            <div>
                                <p className="text-gray-400 mb-1">Blood Group</p>
                                <p className="font-mono font-bold">O+</p>
                            </div>
                        </div>

                        {/* Barcode / QR */}
                        <div className="mt-auto flex flex-col items-center gap-2">
                            <div className="bg-white p-2 rounded-lg">
                                <QrCode className="w-24 h-24 text-black" />
                            </div>
                            <p className="text-[10px] text-gray-500 font-mono tracking-[0.2em] mt-2">NXS-8829-1002-39</p>
                        </div>

                    </div>

                    {/* Shine Effect */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent skew-x-12 translate-x-[-150%] group-hover:translate-x-[150%] transition-transform duration-1000 ease-in-out z-30" />
                </motion.div>

                {/* Actions */}
                <div className="flex gap-4 mt-8 justify-center">
                    <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 text-sm transition-colors">
                        <Share2 className="w-4 h-4" /> Share
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 text-sm transition-colors">
                        <Library className="w-4 h-4" /> Valid for Library
                    </button>
                </div>
            </div>
        </main>
    );
}
