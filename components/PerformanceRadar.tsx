"use client";

import { useMemo } from "react";
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip } from "recharts";
import { motion } from "framer-motion";

interface SubjectData {
    code: string;
    name: string;
    performance: number; // 0-100
    attended: number;
    total: number;
}

interface PerformanceRadarProps {
    data: SubjectData[];
}

export default function PerformanceRadar({ data }: PerformanceRadarProps) {
    // Format data for the radar chart
    const chartData = useMemo(() => {
        return data.map(subject => ({
            subject: subject.code,
            performance: subject.performance,
            fullMark: 100,
            name: subject.name
        }));
    }, [data]);

    const CustomTooltip = ({ active, payload, label }: any) => {
        if (active && payload && payload.length) {
            return (
                <div className="bg-[#13151A]/90 border border-white/10 p-3 rounded-xl backdrop-blur-xl shadow-xl">
                    <p className="text-white font-bold text-sm mb-1">{payload[0].payload.name}</p>
                    <p className="text-cyan-400 text-xs font-mono">
                        Performance: <span className="font-bold">{payload[0].value}%</span>
                    </p>
                </div>
            );
        }
        return null;
    };

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full h-[300px] relative"
        >
            <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="70%" data={chartData}>
                    <PolarGrid stroke="#ffffff10" />
                    <PolarAngleAxis
                        dataKey="subject"
                        tick={{ fill: "#9ca3af", fontSize: 10, fontWeight: 600 }}
                    />
                    <PolarRadiusAxis
                        angle={30}
                        domain={[0, 100]}
                        tick={false}
                        axisLine={false}
                    />
                    <Radar
                        name="Performance"
                        dataKey="performance"
                        stroke="#06b6d4" // cyan-500
                        strokeWidth={2}
                        fill="#06b6d4"
                        fillOpacity={0.3}
                    />
                    <Tooltip content={<CustomTooltip />} cursor={false} />
                </RadarChart>
            </ResponsiveContainer>

            {/* Ambient Background Glow */}
            <div className="absolute inset-0 bg-cyan-500/5 blur-[50px] rounded-full pointer-events-none" />
        </motion.div>
    );
}
