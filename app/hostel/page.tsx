"use strict";
"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Bed, Utensils, MapPin, AlertCircle, Phone, Info } from "lucide-react";
import Link from "next/link";

export default function HostelPage() {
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
                        <h1 className="text-2xl font-bold text-white">Hostel</h1>
                        <p className="text-gray-500 text-xs mt-0.5 font-mono">BH-3 • BOYS HOSTEL</p>
                    </div>
                </header>

                {/* Room Card */}
                <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    className="bg-[#13151A] rounded-3xl p-6 border border-white/5 relative overflow-hidden"
                >
                    <div className="absolute top-0 right-0 p-4 opacity-10">
                        <Bed className="w-32 h-32" />
                    </div>

                    <div className="relative z-10">
                        <h3 className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-1">My Room</h3>
                        <div className="flex items-end gap-2 mb-4">
                            <span className="text-4xl font-bold text-white">304</span>
                            <span className="text-sm text-gray-500 mb-1">/ Block B</span>
                        </div>

                        <div className="flex gap-4">
                            <div className="px-3 py-2 rounded-xl bg-white/5 border border-white/5">
                                <p className="text-[10px] text-gray-500 uppercase">Roommate</p>
                                <p className="text-sm font-bold text-white">Aravind K.</p>
                            </div>
                            <div className="px-3 py-2 rounded-xl bg-green-500/10 border border-green-500/20">
                                <p className="text-[10px] text-green-500 uppercase">Status</p>
                                <p className="text-sm font-bold text-green-400">Occupied</p>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Mess Menu */}
                <div className="glass-card p-6 holographic">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="text-lg font-bold text-white flex items-center gap-2">
                            <Utensils className="w-5 h-5 text-orange-400" /> Today's Menu
                        </h3>
                        <span className="text-xs text-orange-400 font-mono">TUESDAY</span>
                    </div>

                    <div className="space-y-4">
                        <div className="flex gap-4 items-start pb-4 border-b border-white/5">
                            <div className="w-12 text-xs font-bold text-gray-500 pt-1">BREAKFAST</div>
                            <div>
                                <p className="text-sm text-white font-medium">Aloo Paratha, Curd</p>
                                <p className="text-xs text-gray-500">7:30 AM - 9:00 AM</p>
                            </div>
                        </div>
                        <div className="flex gap-4 items-start pb-4 border-b border-white/5">
                            <div className="w-12 text-xs font-bold text-gray-500 pt-1">LUNCH</div>
                            <div>
                                <p className="text-sm text-white font-medium">Rajma Chawal, Mix Veg</p>
                                <p className="text-xs text-gray-500">12:30 PM - 2:00 PM</p>
                            </div>
                        </div>
                        <div className="flex gap-4 items-start">
                            <div className="w-12 text-xs font-bold text-gray-500 pt-1">DINNER</div>
                            <div>
                                <p className="text-sm text-white font-medium">Egg Curry / Paneer, Roti</p>
                                <p className="text-xs text-gray-500">7:30 PM - 9:00 PM</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="grid grid-cols-2 gap-4">
                    <button className="p-4 rounded-2xl bg-[#13151A] border border-white/5 hover:bg-white/5 transition-colors text-left group">
                        <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                            <MapPin className="w-5 h-5 text-blue-400" />
                        </div>
                        <h4 className="text-sm font-bold text-white">Out Pass</h4>
                        <p className="text-[10px] text-gray-500 mt-1">Request permission to leave campus</p>
                    </button>
                    <button className="p-4 rounded-2xl bg-[#13151A] border border-white/5 hover:bg-white/5 transition-colors text-left group">
                        <div className="w-10 h-10 rounded-full bg-red-500/10 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                            <AlertCircle className="w-5 h-5 text-red-400" />
                        </div>
                        <h4 className="text-sm font-bold text-white">Complaint</h4>
                        <p className="text-[10px] text-gray-500 mt-1">Report maintenance issues</p>
                    </button>
                </div>

                {/* Warden Contact */}
                <div className="p-4 rounded-xl bg-white/5 border border-white/5 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center">👮‍♂️</div>
                        <div>
                            <p className="text-sm font-bold text-white">Mr. S.P. Singh</p>
                            <p className="text-xs text-gray-500">Chief Warden</p>
                        </div>
                    </div>
                    <button className="p-2 rounded-full bg-green-500/10 hover:bg-green-500/20 text-green-500 transition-colors">
                        <Phone className="w-5 h-5" />
                    </button>
                </div>

            </div>
        </main>
    );
}
