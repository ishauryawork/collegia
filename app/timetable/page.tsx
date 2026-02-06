"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, MoreVertical, Calendar, Clock, MapPin, User, ChevronRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

// Mock Data for the Timetable
const timeTableData: Record<string, Array<{ id: number; subject: string; time: string; code: string; room: string; teacher: string; type: "Lecture" | "Lab" | "Tutorial" }>> = {
    "Mon": [
        { id: 1, subject: "Artificial Intelligence", time: "09:00 - 10:00", code: "CS-304", room: "LH-204", teacher: "Dr. Rakesh", type: "Lecture" },
        { id: 2, subject: "Computer Networks", time: "10:00 - 11:00", code: "CS-302", room: "LH-101", teacher: "Prof. Suman", type: "Lecture" },
        { id: 3, subject: "Machine Learning", time: "11:00 - 12:00", code: "CS-310", room: "LH-205", teacher: "Dr. Anjali", type: "Lecture" },
        { id: 4, subject: "Soft Skills", time: "12:00 - 13:00", code: "HS-201", room: "LH-105", teacher: "Dr. Meera", type: "Tutorial" },
        { id: 5, subject: "Cloud Computing", time: "14:00 - 15:00", code: "CS-312", room: "LH-203", teacher: "Mr. Amit", type: "Lecture" },
        { id: 6, subject: "AI Lab", time: "15:00 - 17:00", code: "CS-304P", room: "LAB-4", teacher: "Dr. Rakesh", type: "Lab" },
    ],
    "Tue": [
        { id: 1, subject: "Machine Learning", time: "09:00 - 10:00", code: "CS-310", room: "LH-205", teacher: "Dr. Anjali", type: "Lecture" },
        { id: 2, subject: "Operating Systems", time: "10:00 - 11:00", code: "CS-306", room: "LH-201", teacher: "Ms. Neha", type: "Lecture" },
        { id: 3, subject: "Compiler Design", time: "11:00 - 12:00", code: "CS-315", room: "LH-202", teacher: "Prof. Vikram", type: "Lecture" },
        { id: 4, subject: "DBMS", time: "12:00 - 13:00", code: "CS-308", room: "LH-206", teacher: "Dr. Kavita", type: "Lecture" },
        { id: 5, subject: "Web Dev Lab", time: "14:00 - 16:00", code: "CS-320P", room: "LAB-2", teacher: "Ms. Priya", type: "Lab" },
        { id: 6, subject: "Cyber Security", time: "16:00 - 17:00", code: "CS-318", room: "LH-208", teacher: "Mr. Rahul", type: "Lecture" },
    ],
    "Wed": [
        { id: 1, subject: "Computer Networks", time: "09:00 - 10:00", code: "CS-302", room: "LH-101", teacher: "Prof. Suman", type: "Lecture" },
        { id: 2, subject: "Artificial Intelligence", time: "10:00 - 11:00", code: "CS-304", room: "LH-204", teacher: "Dr. Rakesh", type: "Lecture" },
        { id: 3, subject: "ML Lab", time: "11:00 - 13:00", code: "CS-310P", room: "LAB-5", teacher: "Dr. Anjali", type: "Lab" },
        { id: 4, subject: "Operating Systems", time: "14:00 - 15:00", code: "CS-306", room: "LH-201", teacher: "Ms. Neha", type: "Lecture" },
        { id: 5, subject: "DBMS", time: "15:00 - 16:00", code: "CS-308", room: "LH-206", teacher: "Dr. Kavita", type: "Lecture" },
        { id: 6, subject: "Mentor Meeting", time: "16:00 - 17:00", code: "GP-101", room: "LH-100", teacher: "Ms. Sejal", type: "Tutorial" },
    ],
    "Thu": [
        { id: 1, subject: "Computer Networks", time: "09:00 - 10:00", code: "CS-302", room: "LH-101", teacher: "Prof. Suman", type: "Lecture" },
        { id: 2, subject: "Compiler Design", time: "10:00 - 11:00", code: "CS-315", room: "LH-202", teacher: "Prof. Vikram", type: "Lecture" },
        { id: 3, subject: "Cyber Security", time: "11:00 - 12:00", code: "CS-318", room: "LH-208", teacher: "Mr. Rahul", type: "Lecture" },
        { id: 4, subject: "Soft Skills", time: "12:00 - 13:00", code: "HS-201", room: "LH-105", teacher: "Dr. Meera", type: "Tutorial" },
        { id: 5, subject: "Web Development", time: "14:00 - 15:00", code: "CS-320", room: "LH-205", teacher: "Ms. Priya", type: "Lecture" },
        { id: 6, subject: "Minor Project", time: "15:00 - 17:00", code: "CS-399", room: "LAB-1", teacher: "Eval Team", type: "Lab" },
    ],
    "Fri": [
        { id: 1, subject: "Cloud Computing Lab", time: "09:00 - 11:00", code: "CS-312P", room: "LAB-3", teacher: "Mr. Amit", type: "Lab" },
        { id: 2, subject: "Operating Systems", time: "11:00 - 12:00", code: "CS-306", room: "LH-201", teacher: "Ms. Neha", type: "Lecture" },
        { id: 3, subject: "DBMS", time: "12:00 - 13:00", code: "CS-308", room: "LH-206", teacher: "Dr. Kavita", type: "Lecture" },
        { id: 4, subject: "AI Tutorial", time: "14:00 - 15:00", code: "CS-304T", room: "LH-204", teacher: "Dr. Rakesh", type: "Tutorial" },
        { id: 5, subject: "General Proficiency", time: "15:00 - 16:00", code: "GP-301", room: "AUDI", teacher: "Dean SW", type: "Lecture" },
        { id: 6, subject: "Sports/Activity", time: "16:00 - 17:00", code: "ACT-101", room: "GROUND", teacher: "Coach", type: "Tutorial" },
    ],
};

const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];

export default function TimetablePage() {
    const [selectedDay, setSelectedDay] = useState("Mon");

    return (
        <main className="min-h-screen w-full relative overflow-hidden bg-[#050608] text-gray-200 font-sans p-6 pb-24">
            {/* Cyber Grid Background */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
                <div className="absolute top-0 right-0 w-[50%] h-[50%] bg-blue-500/10 blur-[120px] rounded-full mix-blend-screen" />
            </div>

            <header className="relative z-10 flex items-center justify-between mb-8 pt-2">
                <Link href="/">
                    <motion.div whileTap={{ scale: 0.9 }} className="p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 text-white transition-colors">
                        <ArrowLeft size={20} />
                    </motion.div>
                </Link>
                <h1 className="text-xl font-bold font-sans text-white tracking-wide">Timetable</h1>
                <div className="p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 text-white">
                    <MoreVertical size={20} />
                </div>
            </header>

            {/* Day Selector */}
            <div className="relative z-10 flex justify-between bg-[#13151A] p-2 rounded-2xl border border-white/5 mb-8">
                {days.map((day) => (
                    <motion.button
                        key={day}
                        onClick={() => setSelectedDay(day)}
                        className={`flex-1 py-2.5 rounded-xl text-sm font-medium transition-all relative ${selectedDay === day ? "text-white" : "text-gray-500 hover:text-gray-300"
                            }`}
                    >
                        {selectedDay === day && (
                            <motion.div
                                layoutId="activeDay"
                                className="absolute inset-0 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-xl shadow-lg shadow-blue-500/20"
                            />
                        )}
                        <span className="relative z-10">{day}</span>
                    </motion.button>
                ))}
            </div>

            {/* Timetable List */}
            <div className="relative z-10 space-y-4">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={selectedDay}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                        className="space-y-4"
                    >
                        {timeTableData[selectedDay]?.length > 0 ? (
                            timeTableData[selectedDay].map((item, idx) => (
                                <motion.div
                                    key={item.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: idx * 0.1 }}
                                    className="bg-[#13151A]/80 backdrop-blur-md border border-white/5 p-5 rounded-2xl relative overflow-hidden group hover:border-blue-500/30 transition-colors"
                                >
                                    {/* Left Accent Bar based on type */}
                                    <div className={`absolute left-0 top-0 bottom-0 w-1 ${item.type === 'Lab' ? 'bg-purple-500' : item.type === 'Tutorial' ? 'bg-green-500' : 'bg-blue-500'
                                        }`} />

                                    <div className="flex justify-between items-start mb-2 pl-3">
                                        <div>
                                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md uppercase tracking-wider mb-1 inline-block ${item.type === 'Lab' ? 'bg-purple-500/10 text-purple-400' : item.type === 'Tutorial' ? 'bg-green-500/10 text-green-400' : 'bg-blue-500/10 text-blue-400'
                                                }`}>
                                                {item.type}
                                            </span>
                                            <h3 className="text-lg font-bold text-white leading-tight">{item.subject}</h3>
                                            <p className="text-xs text-gray-500 font-mono mt-0.5">{item.code}</p>
                                        </div>
                                        <div className="text-right">
                                            <div className="flex items-center gap-1.5 text-white font-medium bg-white/5 px-2.5 py-1 rounded-lg border border-white/5">
                                                <Clock size={14} className="text-gray-400" />
                                                <span className="text-xs">{item.time}</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-4 mt-4 pl-3 border-t border-white/5 pt-3">
                                        <div className="flex items-center gap-2 text-xs text-gray-400">
                                            <MapPin size={14} className="text-gray-500" />
                                            {item.room}
                                        </div>
                                        <div className="flex items-center gap-2 text-xs text-gray-400">
                                            <User size={14} className="text-gray-500" />
                                            {item.teacher}
                                        </div>
                                    </div>
                                </motion.div>
                            ))
                        ) : (
                            <div className="text-center py-20 opacity-50">
                                <Calendar className="w-12 h-12 text-gray-600 mx-auto mb-3" />
                                <p className="text-gray-400">No classes scheduled for today.</p>
                            </div>
                        )}
                    </motion.div>
                </AnimatePresence>
            </div>
        </main>
    );
}
