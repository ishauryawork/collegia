"use client";

import { useState } from "react";
import { Sparkles, ArrowRight, Clock, AlertTriangle, CheckCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function MailSummarizer() {
    const [input, setInput] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [result, setResult] = useState<{ summary: string; deadline: string | null; priority: string } | null>(null);

    const handleSummarize = async () => {
        if (!input) return;
        setIsLoading(true);
        setResult(null);

        try {
            const res = await fetch("/api/summarize", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ text: input, type: "mail" }),
            });
            const data = await res.json();
            setResult(data);
        } catch (error) {
            console.error(error);
        } finally {
            setIsLoading(false);
        }
    };

    const fillMockData = () => {
        setInput(
            "Dear Students, This is to inform you that the mid-term examination for CS301 Data Structures scheduled for next Tuesday has been postponed. The new date is February 15th at 2:00 PM in LT-3. Please ensure you submit your assignment 3 by February 12th before midnight as it carries 20% weightage. This is urgent and mandatory for all registered students. Regards, Prof. Sharma"
        );
    };

    return (
        <div className="glass-card p-6 rounded-2xl w-full max-w-2xl mx-auto">
            <div className="flex items-center gap-2 mb-4">
                <Sparkles className="w-5 h-5 text-accent" />
                <h2 className="text-xl font-bold font-outfit">AI Mail Intelligence</h2>
            </div>

            <div className="space-y-4">
                <textarea
                    className="w-full bg-surface/50 border border-white/10 rounded-xl p-4 min-h-[150px] focus:ring-2 focus:ring-accent/50 outline-none transition-all placeholder:text-text-muted"
                    placeholder="Paste long announcements or emails here..."
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                />

                <div className="flex justify-between items-center">
                    <button
                        onClick={fillMockData}
                        className="text-sm text-text-secondary hover:text-primary transition-colors"
                    >
                        Auto-fill Sample
                    </button>

                    <button
                        onClick={handleSummarize}
                        disabled={isLoading || !input}
                        className="px-6 py-2 bg-accent hover:bg-accent/90 disabled:opacity-50 text-white rounded-lg font-medium transition-all flex items-center gap-2"
                    >
                        {isLoading ? "Analyzing..." : "Summarize"}
                        {!isLoading && <ArrowRight className="w-4 h-4" />}
                    </button>
                </div>
            </div>

            <AnimatePresence>
                {result && (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="mt-6 space-y-3"
                    >
                        <div className="p-4 bg-surface rounded-xl border border-white/5 relative overflow-hidden">
                            <div className="absolute top-0 left-0 w-1 h-full bg-nexus-gradient" />
                            <h3 className="text-sm font-bold text-text-secondary uppercase tracking-wider mb-2">Smart Summary</h3>
                            <p className="text-lg leading-relaxed">{result.summary}</p>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                            {result.deadline && (
                                <div className="p-3 bg-warning/10 border border-warning/20 rounded-lg flex items-center gap-3">
                                    <Clock className="w-5 h-5 text-warning" />
                                    <div>
                                        <span className="text-xs text-warning/80 uppercase font-bold">Deadline Detected</span>
                                        <p className="font-semibold text-warning">{result.deadline}</p>
                                    </div>
                                </div>
                            )}

                            <div className={`p-3 border rounded-lg flex items-center gap-3 ${result.priority === 'High'
                                    ? 'bg-error/10 border-error/20'
                                    : 'bg-success/10 border-success/20'
                                }`}>
                                {result.priority === 'High' ? (
                                    <AlertTriangle className="w-5 h-5 text-error" />
                                ) : (
                                    <CheckCircle className="w-5 h-5 text-success" />
                                )}
                                <div>
                                    <span className={`text-xs uppercase font-bold ${result.priority === 'High' ? 'text-error/80' : 'text-success/80'
                                        }`}>Priority</span>
                                    <p className={`font-semibold ${result.priority === 'High' ? 'text-error' : 'text-success'
                                        }`}>{result.priority}</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
