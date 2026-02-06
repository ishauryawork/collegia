"use client";

import { Home, FileText, CalendarCheck, BarChart2 } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";

export default function BottomNav() {
    const pathname = usePathname();

    // Hide on login page
    if (pathname === "/login") return null;

    const tabs = [
        { id: "marks", label: "Marks", icon: FileText, href: "/marks" },
        { id: "home", label: "Home", icon: Home, href: "/" },
        { id: "timetable", label: "Timetable", icon: CalendarCheck, href: "/timetable" },
        { id: "marketplace", label: "Market", icon: BarChart2, href: "/marketplace" },
    ];

    return (
        <div className="fixed bottom-0 left-0 right-0 z-50 bg-[#0B0E14] border-t border-white/10 px-6 py-4 pb-8">
            <div className="flex items-center justify-between max-w-lg mx-auto">
                {tabs.map((tab) => {
                    const isActive = pathname === tab.href;
                    const Icon = tab.icon;

                    return (
                        <Link
                            key={tab.id}
                            href={tab.href}
                            className="relative flex items-center justify-center"
                        >
                            {isActive ? (
                                <motion.div
                                    layoutId="nav-pill"
                                    className="flex items-center gap-2 bg-[#2A2A2A] text-white px-5 py-2.5 rounded-full"
                                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                >
                                    <Icon size={20} fill="currentColor" />
                                    <span className="text-sm font-medium">{tab.label}</span>
                                </motion.div>
                            ) : (
                                <div className="p-2 text-gray-500 hover:text-gray-300">
                                    <Icon size={24} />
                                    {/* Notification Dot Mockup for some icons */}
                                    {(tab.id === "timetable" || tab.id === "marketplace") && (
                                        <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-[#0B0E14]" />
                                    )}
                                </div>
                            )}
                        </Link>
                    );
                })}
            </div>
        </div>
    );
}
