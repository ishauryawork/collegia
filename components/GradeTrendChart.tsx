"use client";

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { motion } from 'framer-motion';

const data = [
    { semester: 'Sem 1', cgpa: 8.2 },
    { semester: 'Sem 2', cgpa: 8.5 },
    { semester: 'Sem 3', cgpa: 8.8 },
    { semester: 'Sem 4', cgpa: 8.6 },
    { semester: 'Sem 5', cgpa: 9.2 },
];

export default function GradeTrendChart() {
    const CustomTooltip = ({ active, payload, label }: any) => {
        if (active && payload && payload.length) {
            return (
                <div className="bg-[#13151A]/90 border border-white/10 p-3 rounded-xl backdrop-blur-xl shadow-xl">
                    <p className="text-white font-bold text-sm mb-1">{label}</p>
                    <p className="text-emerald-400 text-xs font-mono">
                        CGPA: <span className="font-bold">{payload[0].value}</span>
                    </p>
                </div>
            );
        }
        return null;
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="w-full h-[300px] relative"
        >
            <div className="absolute top-0 right-0 px-2 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-lg text-[10px] text-emerald-400 font-bold uppercase">
                Consistent Growth
            </div>
            <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                    <XAxis
                        dataKey="semester"
                        stroke="#9ca3af"
                        fontSize={12}
                        tickLine={false}
                        axisLine={false}
                    />
                    <YAxis
                        domain={[0, 10]}
                        stroke="#9ca3af"
                        fontSize={12}
                        tickLine={false}
                        axisLine={false}
                        hide
                    />
                    <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#ffffff20', strokeWidth: 2 }} />
                    <defs>
                        <linearGradient id="lineColors" x1="0" y1="0" x2="1" y2="0">
                            <stop offset="0%" stopColor="#3b82f6" />
                            <stop offset="100%" stopColor="#10b981" />
                        </linearGradient>
                    </defs>
                    <Line
                        type="monotone"
                        dataKey="cgpa"
                        stroke="url(#lineColors)"
                        strokeWidth={4}
                        dot={{ r: 4, strokeWidth: 2, fill: '#13151A', stroke: '#10b981' }}
                        activeDot={{ r: 8, strokeWidth: 0, fill: '#10b981' }}
                    />
                </LineChart>
            </ResponsiveContainer>
        </motion.div>
    );
}
