"use strict";
"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Mail, Phone, MapPin, Award, BookOpen, User, Calendar, Shield } from "lucide-react";
import Link from "next/link";

export default function ProfilePage() {
    return (
        <main className="min-h-screen bg-[#050608] text-gray-200 font-sans p-6 pb-28 md:p-12 relative overflow-hidden">
            {/* Cyber Grid Background */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
            </div>

            <div className="relative z-10 max-w-4xl mx-auto">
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
                    <h1 className="text-2xl font-bold text-white">Student Profile</h1>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Left Column: Personal Info Card */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="md:col-span-1"
                    >
                        <div className="glass-card p-6 holographic h-full relative overflow-hidden group">
                            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-transparent to-purple-500/10 opacity-50" />

                            <div className="relative z-10 flex flex-col items-center text-center">
                                <div className="w-32 h-32 rounded-full p-1 bg-gradient-to-tr from-cyan-400 to-blue-500 mb-4">
                                    <div className="w-full h-full rounded-full bg-gray-800 overflow-hidden flex items-center justify-center text-5xl">
                                        👨🏻‍🎓
                                    </div>
                                </div>
                                <h2 className="text-xl font-bold text-white">Shaurya Kapoor</h2>
                                <p className="text-sm text-cyan-400 font-medium mb-1">Computer Science & Eng.</p>
                                <p className="text-xs text-gray-500 font-mono">Roll No: 25BCS-420</p>

                                <div className="mt-6 w-full space-y-3 text-left">
                                    <div className="p-3 rounded-xl bg-white/5 border border-white/5 flex items-center gap-3">
                                        <Mail className="w-4 h-4 text-gray-400" />
                                        <div>
                                            <p className="text-[10px] text-gray-500 uppercase">Email</p>
                                            <p className="text-xs text-white">shaurya@nexus.edu</p>
                                        </div>
                                    </div>
                                    <div className="p-3 rounded-xl bg-white/5 border border-white/5 flex items-center gap-3">
                                        <Phone className="w-4 h-4 text-gray-400" />
                                        <div>
                                            <p className="text-[10px] text-gray-500 uppercase">Phone</p>
                                            <p className="text-xs text-white">+91 98765 43210</p>
                                        </div>
                                    </div>
                                    <div className="p-3 rounded-xl bg-white/5 border border-white/5 flex items-center gap-3">
                                        <MapPin className="w-4 h-4 text-gray-400" />
                                        <div>
                                            <p className="text-[10px] text-gray-500 uppercase">Address</p>
                                            <p className="text-xs text-white">Chandigarh, India</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right Column: Academic & Stats */}
                    <div className="md:col-span-2 space-y-6">
                        {/* Stats Grid */}
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.1 }}
                                className="p-4 rounded-2xl bg-[#13151A] border border-white/5 text-center group hover:border-cyan-500/30 transition-colors"
                            >
                                <div className="w-10 h-10 mx-auto rounded-full bg-cyan-500/10 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                                    <Award className="w-5 h-5 text-cyan-400" />
                                </div>
                                <h3 className="text-2xl font-bold text-white">9.2</h3>
                                <p className="text-[10px] text-gray-500 font-mono uppercase">CGPA</p>
                            </motion.div>
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.2 }}
                                className="p-4 rounded-2xl bg-[#13151A] border border-white/5 text-center group hover:border-purple-500/30 transition-colors"
                            >
                                <div className="w-10 h-10 mx-auto rounded-full bg-purple-500/10 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                                    <BookOpen className="w-5 h-5 text-purple-400" />
                                </div>
                                <h3 className="text-2xl font-bold text-white">4</h3>
                                <p className="text-[10px] text-gray-500 font-mono uppercase">Semesters</p>
                            </motion.div>
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.3 }}
                                className="p-4 rounded-2xl bg-[#13151A] border border-white/5 text-center group hover:border-green-500/30 transition-colors"
                            >
                                <div className="w-10 h-10 mx-auto rounded-full bg-green-500/10 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                                    <Shield className="w-5 h-5 text-green-400" />
                                </div>
                                <h3 className="text-2xl font-bold text-white">98%</h3>
                                <p className="text-[10px] text-gray-500 font-mono uppercase">Attendance</p>
                            </motion.div>
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.4 }}
                                className="p-4 rounded-2xl bg-[#13151A] border border-white/5 text-center group hover:border-orange-500/30 transition-colors"
                            >
                                <div className="w-10 h-10 mx-auto rounded-full bg-orange-500/10 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                                    <User className="w-5 h-5 text-orange-400" />
                                </div>
                                <h3 className="text-2xl font-bold text-white">6</h3>
                                <p className="text-[10px] text-gray-500 font-mono uppercase">Rank</p>
                            </motion.div>
                        </div>

                        {/* Mentor Details */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.2 }}
                            className="bg-[#13151A] rounded-3xl p-6 border border-white/5"
                        >
                            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                                <span className="w-1 h-6 rounded-full bg-cyan-500 block" /> Mentor Details
                            </h3>
                            <div className="flex items-center gap-4">
                                <div className="w-16 h-16 rounded-2xl bg-gray-700 flex items-center justify-center text-2xl">👩‍🏫</div>
                                <div>
                                    <h4 className="text-lg font-bold text-white">Ms. Sejal Mishra</h4>
                                    <p className="text-sm text-cyan-400">Assistant Professor • CSE Dept.</p>
                                    <div className="flex gap-4 mt-2">
                                        <button className="text-xs text-gray-400 hover:text-white flex items-center gap-1 transition-colors">
                                            <Mail className="w-3 h-3" /> sejal.m@nexus.edu
                                        </button>
                                        <button className="text-xs text-gray-400 hover:text-white flex items-center gap-1 transition-colors">
                                            <Calendar className="w-3 h-3" /> Office Hours: 2-4 PM
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Additional Info */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.3 }}
                            className="bg-[#13151A] rounded-3xl p-6 border border-white/5"
                        >
                            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                                <span className="w-1 h-6 rounded-full bg-purple-500 block" /> Batch Information
                            </h3>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="p-3 rounded-xl bg-white/5">
                                    <p className="text-[10px] text-gray-500 uppercase">Degree</p>
                                    <p className="font-bold text-white">Bachelor of Technology</p>
                                </div>
                                <div className="p-3 rounded-xl bg-white/5">
                                    <p className="text-[10px] text-gray-500 uppercase">Branch</p>
                                    <p className="font-bold text-white">Computer Science</p>
                                </div>
                                <div className="p-3 rounded-xl bg-white/5">
                                    <p className="text-[10px] text-gray-500 uppercase">Batch Of</p>
                                    <p className="font-bold text-white">2025 - 2029</p>
                                </div>
                                <div className="p-3 rounded-xl bg-white/5">
                                    <p className="text-[10px] text-gray-500 uppercase">Semester</p>
                                    <p className="font-bold text-white">4th Semester</p>
                                </div>
                            </div>
                        </motion.div>

                    </div>
                </div>

            </div>
        </main>
    );
}
