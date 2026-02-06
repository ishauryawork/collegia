"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
    ChevronLeft, Moon, EyeOff, UtensilsCrossed, Calendar,
    RefreshCw, FileText, Percent, List, LogOut, ChevronRight
} from "lucide-react";
import Link from "next/link";

// Custom Switch Component
const Switch = ({ checked, onCheckedChange }: { checked: boolean; onCheckedChange: (c: boolean) => void }) => (
    <button
        onClick={() => onCheckedChange(!checked)}
        className={`w-14 h-8 rounded-full p-1 transition-colors relative ${checked ? "bg-green-500" : "bg-gray-600"}`}
    >
        <motion.div
            layout
            transition={{ type: "spring", stiffness: 500, damping: 30 }}
            className={`w-6 h-6 bg-white rounded-full shadow-md ${checked ? "ml-auto" : "ml-0"}`}
        />
    </button>
);

// Section Component
const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <div className="mb-8">
        <h3 className="text-gray-500 text-xs uppercase font-bold tracking-wider mb-3 px-1">{title}</h3>
        <div className="bg-[#1C1C1E] rounded-xl overflow-hidden divide-y divide-white/5 border border-white/5">
            {children}
        </div>
    </div>
);

// Row Component
const Row = ({ icon: Icon, color, label, children, onClick, warning = false }: any) => (
    <div
        onClick={onClick}
        className={`flex items-center justify-between p-4 ${onClick ? 'cursor-pointer active:bg-white/5' : ''} transition-colors`}
    >
        <div className="flex items-center gap-3">
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${warning ? 'bg-red-500/10' : 'bg-gray-800'}`}>
                <Icon size={18} className={warning ? "text-red-500" : color} />
            </div>
            <span className={`text-sm font-medium ${warning ? 'text-red-500' : 'text-white'}`}>{label}</span>
        </div>
        <div>{children}</div>
    </div>
);

export default function SettingsPage() {
    // State for toggles
    const [darkTheme, setDarkTheme] = useState(true);
    const [hideCGPA, setHideCGPA] = useState(true);
    const [hideMess, setHideMess] = useState(false);
    const [simpleTimetable, setSimpleTimetable] = useState(true);
    const [forceResult, setForceResult] = useState(false);
    const [forceCourse, setForceCourse] = useState(false);

    return (
        <main className="min-h-screen bg-black text-white pb-20 font-sans">
            {/* Header */}
            <div className="sticky top-0 z-50 bg-black/80 backdrop-blur-xl border-b border-white/10">
                <div className="max-w-lg mx-auto flex items-center p-4 relative">
                    <Link href="/" className="absolute left-4 p-2 -ml-2 text-blue-500 hover:text-blue-400">
                        <ChevronLeft size={24} />
                    </Link>
                    <h1 className="flex-1 text-center text-lg font-bold">Collegia Settings</h1>
                </div>
            </div>

            <div className="max-w-lg mx-auto p-4 pt-6">

                {/* Appearance */}
                <Section title="Appearance">
                    <Row icon={Moon} color="text-indigo-400" label="Dark Theme">
                        <Switch checked={darkTheme} onCheckedChange={setDarkTheme} />
                    </Row>
                    <Row icon={EyeOff} color="text-orange-400" label="Hide CGPA">
                        <Switch checked={hideCGPA} onCheckedChange={setHideCGPA} />
                    </Row>
                    <Row icon={UtensilsCrossed} color="text-purple-400" label="Hide Mess Menu">
                        <Switch checked={hideMess} onCheckedChange={setHideMess} />
                    </Row>
                </Section>

                <p className="text-[10px] text-gray-500 px-2 -mt-6 mb-8">
                    Only show next session on home, Requires app restart
                </p>

                {/* Timetable */}
                <Section title="">
                    <Row icon={Calendar} color="text-blue-400" label="Simple Timetable">
                        <Switch checked={simpleTimetable} onCheckedChange={setSimpleTimetable} />
                    </Row>
                </Section>
                <p className="text-[10px] text-gray-500 px-2 -mt-6 mb-8">
                    Requires app restart
                </p>

                {/* Data & Sync */}
                <Section title="Data & Sync">
                    <Row icon={RefreshCw} color="text-green-500" label="Force Result Refresh">
                        <Switch checked={forceResult} onCheckedChange={setForceResult} />
                    </Row>
                    <Row icon={FileText} color="text-blue-500" label="Force Course Plan Refresh">
                        <Switch checked={forceCourse} onCheckedChange={setForceCourse} />
                    </Row>
                </Section>

                {/* Subject Management */}
                <Section title="Subject Management">
                    <Row icon={Percent} color="text-pink-500" label="Attendance Goals" onClick={() => { }}>
                        <div className="flex items-center gap-2 text-gray-500">
                            <span className="text-xs">Per-subject %</span>
                            <ChevronRight size={16} />
                        </div>
                    </Row>
                    <Row icon={List} color="text-yellow-500" label="Manage Subjects" onClick={() => { }}>
                        <div className="flex items-center gap-2 text-gray-500">
                            <span className="text-xs">Show/Hide</span>
                            <ChevronRight size={16} />
                        </div>
                    </Row>
                </Section>

                {/* Security */}
                <Section title="Security">
                    <Row icon={LogOut} warning label="Sign Out - Remove Account" onClick={() => { }}>
                        <ChevronRight size={16} className="text-gray-600" />
                    </Row>
                </Section>

                <p className="text-[10px] text-gray-500 px-2 text-center mt-8">
                    This completely deletes your Collegia Account as well.
                </p>
            </div>
        </main>
    );
}
