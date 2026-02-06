"use client";

import {
    Settings, Menu, Book, CreditCard,
    MessageCircle, TrendingUp, Calendar, UserMinus,
    Volume2, IndianRupee, Building, Box, ChevronRight, Filter, Sparkles,
    Zap, Search
} from "lucide-react";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect, useState, MouseEvent } from "react";
import { getStudentAttendance } from "./actions/attendance";
import PerformanceRadar from "../components/PerformanceRadar";
import AcademicSummaryCard from "../components/AcademicSummaryCard";

// Helper for Magnetic Effect on Cards (Kept same for UX)
function MagneticCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseX = useSpring(x, { stiffness: 150, damping: 15 });
    const mouseY = useSpring(y, { stiffness: 150, damping: 15 });

    function handleMouseMove({ currentTarget, clientX, clientY }: MouseEvent) {
        const { left, top, width, height } = currentTarget.getBoundingClientRect();
        const centerX = left + width / 2;
        const centerY = top + height / 2;
        x.set((clientX - centerX) / 25);
        y.set((clientY - centerY) / 25);
    }

    function handleMouseLeave() {
        x.set(0);
        y.set(0);
    }

    const rotateX = useTransform(mouseY, [-10, 10], [3, -3]);
    const rotateY = useTransform(mouseX, [-10, 10], [-3, 3]);

    return (
        <motion.div
            style={{ rotateX, rotateY, perspective: 1000 }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className={className}
        >
            {children}
        </motion.div>
    );
}

export default function Home() {
    const [isClient, setIsClient] = useState(false);

    const [attendanceData, setAttendanceData] = useState<any>(null);

    useEffect(() => {
        setIsClient(true);
        const fetchData = async () => {
            const data = await getStudentAttendance();
            setAttendanceData(data);
        };
        fetchData();
    }, []);

    const containerVariants = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: { staggerChildren: 0.05, delayChildren: 0.1 },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, scale: 0.9, y: 20 },
        show: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 200, damping: 20 } },
    };

    // Updated Icons for Cyber Look
    const QuickAccessIcons = [
        { label: "Messages", icon: MessageCircle, gradient: "from-blue-500 to-cyan-500" },
        { label: "Prediction", icon: TrendingUp, gradient: "from-emerald-500 to-green-500" },
        { label: "Date Sheet", icon: Calendar, gradient: "from-red-500 to-pink-500" },
        { label: "Leaves", icon: UserMinus, gradient: "from-purple-500 to-violet-500" },
        { label: "Notices", icon: Volume2, gradient: "from-orange-500 to-yellow-500" },
        { label: "Fees", icon: IndianRupee, gradient: "from-cyan-500 to-blue-500" },
        { label: "Hostel", icon: Building, gradient: "from-indigo-500 to-purple-500" },
        { label: "ID Card", icon: CreditCard, gradient: "from-pink-500 to-rose-500" },
    ];

    return (
        <main className="min-h-screen w-full relative overflow-hidden bg-[#050608] text-gray-200 font-sans p-6 pb-28 md:p-12 md:pb-32 selection:bg-cyan-500/30">
            {/* Cyber Grid Background */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-lg h-[400px] bg-blue-500/10 blur-[120px] rounded-full" />
                <div className="absolute top-[30%] right-0 w-[300px] h-[300px] bg-purple-500/10 blur-[100px] rounded-full mix-blend-screen" />
            </div>

            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="show"
                className="relative z-10 max-w-lg mx-auto space-y-8"
            >
                {/* Header */}
                <header className="flex justify-between items-center pt-4">
                    <div className="flex items-center gap-4">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="h-12 w-12 rounded-2xl bg-gradient-to-br from-gray-800 to-black border border-white/10 flex items-center justify-center text-xl relative group overflow-hidden"
                        >
                            <span className="relative z-10">👨🏻‍🎓</span>
                            <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </motion.button>
                        <div>
                            <h1 className="text-xl font-bold text-white leading-tight tracking-tight">
                                Hello, <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">Shaurya</span>
                            </h1>
                            <p className="text-gray-500 text-xs font-mono tracking-wide mt-0.5 flex items-center gap-1.5">
                                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                                ONLINE • 25BCS-420
                            </p>
                        </div>
                    </div>
                    <div className="flex gap-3">
                        <Link href="/settings">
                            <motion.button
                                whileHover={{ scale: 1.1, rotate: 180 }}
                                className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 transition-colors"
                            >
                                <Settings className="w-5 h-5 text-gray-400 group-hover:text-white" />
                            </motion.button>
                        </Link>
                        <motion.button
                            whileHover={{ scale: 1.1 }}
                            className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 transition-colors"
                        >
                            <Menu className="w-5 h-5 text-gray-400 group-hover:text-white" />
                        </motion.button>
                    </div>
                </header>

                {/* Search Bar (New Visual Polish) */}
                <motion.div variants={itemVariants} className="relative group">
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-2xl blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="relative flex items-center px-4 py-3.5 bg-[#0F1115]/80 backdrop-blur-xl border border-white/10 rounded-2xl focus-within:border-blue-500/50 transition-colors">
                        <Search className="w-5 h-5 text-gray-500 mr-3" />
                        <input
                            type="text"
                            placeholder="Find anything..."
                            className="bg-transparent border-none outline-none text-sm text-white w-full placeholder:text-gray-600"
                        />
                        <div className="flex gap-1">
                            <span className="px-1.5 py-0.5 rounded-md bg-white/5 border border-white/5 text-[10px] text-gray-500 font-mono">⌘</span>
                            <span className="px-1.5 py-0.5 rounded-md bg-white/5 border border-white/5 text-[10px] text-gray-500 font-mono">K</span>
                        </div>
                    </div>
                </motion.div>

                {/* Student Info Card (Holographic Redesign) */}
                <MagneticCard className="glass-card holographic p-0 group">
                    <div className="p-6 relative z-10 bg-gradient-to-br from-[#1C1C1E]/90 to-[#0F1115]/90">
                        <div className="flex justify-between items-start mb-6">
                            <div className="space-y-1">
                                <span className="px-2 py-0.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[10px] font-bold uppercase tracking-wider">
                                    Student
                                </span>
                                <h2 className="text-lg font-bold text-white w-[90%] leading-snug">
                                    Bachelor of Engineering <br />
                                    <span className="text-gray-400 font-light text-sm">Computer Science & Eng.</span>
                                </h2>
                            </div>
                            <div className="text-right">
                                <p className="text-[10px] text-gray-500 uppercase font-bold mb-0.5">CGPA</p>
                                <div className="text-2xl font-bold text-white flex items-center justify-end gap-1">
                                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">9.2</span>
                                    <TrendingUp className="w-4 h-4 text-green-500" />
                                </div>
                            </div>
                        </div>

                        {/* Divider */}
                        <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent mb-4" />

                        <div className="flex justify-between items-center">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-purple-500/10 flex items-center justify-center border border-purple-500/20">
                                    <span className="text-xs">👩‍🏫</span>
                                </div>
                                <div>
                                    <p className="text-xs text-gray-300 font-medium">Sejal Mishra</p>
                                    <p className="text-[10px] text-gray-500">Mentor • E19563</p>
                                </div>
                            </div>
                            <button className="text-[10px] font-medium text-white bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded-lg transition-colors border border-white/5">
                                View Profile
                            </button>
                        </div>
                    </div>
                </MagneticCard>

                {/* Quick Access Icons (Glass Tiles) */}
                <motion.div variants={itemVariants} className="grid grid-cols-4 gap-4">
                    {QuickAccessIcons.map((item, idx) => (
                        <motion.div
                            key={idx}
                            whileHover={{ y: -3, scale: 1.02 }}
                            whileTap={{ scale: 0.95 }}
                            className="flex flex-col items-center gap-2 cursor-pointer group"
                        >
                            <div className="relative w-full aspect-square rounded-2xl bg-[#13151A] border border-white/5 flex flex-col items-center justify-center gap-2 overflow-hidden group-hover:border-white/10 transition-colors">
                                <div className={`absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity bg-gradient-to-tr ${item.gradient}`} />
                                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${item.gradient} flex items-center justify-center shadow-lg`}>
                                    <item.icon className="w-5 h-5 text-white" />
                                </div>
                            </div>
                            <span className="text-[10px] text-gray-400 font-medium text-center leading-tight group-hover:text-white transition-colors">
                                {item.label}
                            </span>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Academic Summary Card */}
                {attendanceData && (
                    <motion.div variants={itemVariants}>
                        <AcademicSummaryCard overallAttendance={attendanceData.overall} />
                    </motion.div>
                )}

                {/* Academic Performance Radar Chart */}
                {attendanceData && (
                    <motion.div
                        variants={itemVariants}
                        className="glass-card p-6 holographic"
                    >
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-base font-bold text-white flex items-center gap-2">
                                <TrendingUp className="w-4 h-4 text-cyan-400" />
                                Performance Analysis
                            </h3>
                            <span className="px-2 py-1 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-[10px] text-cyan-400 font-bold uppercase">
                                Live Stats
                            </span>
                        </div>
                        <PerformanceRadar data={attendanceData.subjects} />
                    </motion.div>
                )}

                {/* Live Mess Card (Cyber Polish) */}
                <motion.div
                    variants={itemVariants}
                    whileHover={{ scale: 1.01 }}
                    className="glass-card p-5 holographic cursor-pointer group border-l-4 border-l-purple-500"
                >
                    <div className="flex justify-between items-start mb-4">
                        <div className="flex items-center gap-3">
                            <div className="p-2 rounded-lg bg-gradient-to-br from-purple-500/20 to-indigo-500/20 border border-purple-500/30">
                                <Box className="w-5 h-5 text-purple-400" />
                            </div>
                            <div>
                                <h3 className="text-base font-bold text-white flex items-center gap-2">
                                    Evening Snacks
                                    <span className="flex h-2 w-2 relative">
                                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                                        <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                                    </span>
                                </h3>
                                <p className="text-[10px] text-gray-400 font-mono">CLOSING IN 25 MIN</p>
                            </div>
                        </div>
                        <ChevronRight className="w-5 h-5 text-gray-600 group-hover:text-white transition-colors" />
                    </div>

                    <div className="space-y-3">
                        <div className="flex items-center justify-between text-xs text-gray-300 bg-white/5 p-2 rounded-lg border border-white/5">
                            <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-blue-400" /> Aloo Bonda</span>
                            <span className="font-mono opacity-50">BOYS</span>
                        </div>
                        <div className="flex items-center justify-between text-xs text-gray-300 bg-white/5 p-2 rounded-lg border border-white/5">
                            <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-pink-400" /> Tea Cake</span>
                            <span className="font-mono opacity-50">GIRLS</span>
                        </div>
                    </div>
                </motion.div>

                {/* Timetable Widget (Up Next) */}
                <motion.div
                    variants={itemVariants}
                    whileHover={{ scale: 1.01 }}
                    className="glass-card p-5 holographic relative overflow-hidden group cursor-pointer"
                >
                    <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-cyan-500 to-blue-500" />
                    <div className="flex justify-between items-start mb-3 pl-2">
                        <div>
                            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider flex items-center gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 animate-pulse"></span>
                                Up Next
                            </h3>
                            <h2 className="text-xl font-bold text-white mt-1 leading-tight">
                                Artificial Intelligence
                            </h2>
                            <p className="text-xs text-blue-400 font-mono mt-0.5">LH-204 • Dr. Rakesh Kumar</p>
                        </div>
                        <div className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-center">
                            <span className="block text-[10px] text-gray-500 font-bold uppercase">Starts In</span>
                            <span className="text-sm font-mono text-white">10m</span>
                        </div>
                    </div>

                    <div className="flex items-center gap-2 pl-2 mt-4">
                        <div className="h-1 flex-1 bg-gray-800 rounded-full overflow-hidden">
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: "85%" }}
                                transition={{ duration: 1, delay: 0.2 }}
                                className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full"
                            />
                        </div>
                    </div>
                </motion.div>

                {/* Subject List (Minimal Cyber) */}
                <motion.div variants={itemVariants} className="space-y-4">
                    <div className="flex justify-between items-center px-1">
                        <h2 className="text-sm font-bold text-white uppercase tracking-wider opacity-80">Academic Status</h2>
                        <Link href="/attendance">
                            <button className="text-xs text-blue-400 hover:text-blue-300 transition-colors">View All</button>
                        </Link>
                    </div>

                    {attendanceData ? (
                        attendanceData.subjects.map((sub: any) => (
                            <Link href="/attendance" key={sub.code}>
                                <motion.div
                                    whileHover={{ x: 4 }}
                                    className="bg-[#13151A] rounded-xl p-4 border border-white/5 flex items-center justify-between group hover:border-blue-500/30 transition-colors mb-3"
                                >
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-full border-2 border-gray-800 flex items-center justify-center relative">
                                            <div
                                                className={`absolute inset-0 border-2 rounded-full border-t-transparent border-l-transparent rotate-45 ${sub.percentage < 75 ? 'border-red-500' : 'border-green-500'
                                                    }`}
                                            />
                                            <span className={`text-[10px] font-bold ${sub.percentage < 75 ? 'text-red-400' : 'text-green-400'
                                                }`}>
                                                {Math.round(sub.percentage)}%
                                            </span>
                                        </div>
                                        <div>
                                            <h3 className="text-sm font-bold text-white group-hover:text-blue-400 transition-colors">{sub.name}</h3>
                                            <div className="flex items-center gap-2 mt-0.5">
                                                <span className={`text-[10px] font-medium ${sub.percentage < 75 ? 'text-red-400' : 'text-gray-500'}`}>
                                                    {sub.percentage < 75 ? '⚠️ Low Attendance' : '✅ Good Standing'}
                                                </span>
                                                <span className="w-1 h-1 rounded-full bg-gray-600" />
                                                <span className="text-[10px] text-cyan-400">Score: {sub.performance}/100</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center group-hover:bg-blue-500/10 transition-colors">
                                        <ChevronRight className="w-4 h-4 text-gray-500 group-hover:text-blue-400" />
                                    </div>
                                </motion.div>
                            </Link>
                        ))
                    ) : (
                        <div className="p-4 text-center text-gray-500 text-xs">Loading academic data...</div>
                    )}
                </motion.div>

            </motion.div>
        </main>
    );
}

