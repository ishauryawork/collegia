"use client";

import { useState, useRef, useEffect } from "react";
import { Radio, X, Send, Sparkles, User, Bot, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function NexusChat() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<{ role: 'user' | 'bot'; content: string }[]>([
        { role: 'bot', content: "Hi Shaurya! I'm Nexus. How can I help you dominate campus life today?" }
    ]);
    const [input, setInput] = useState("");
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages, isOpen]);

    const handleSend = async () => {
        if (!input.trim()) return;

        const userMsg = input;
        setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
        setInput("");

        // Simulate AI thinking
        setTimeout(() => {
            let response = "I'm processing that request...";

            const lowerInput = userMsg.toLowerCase();
            if (lowerInput.includes("eat") || lowerInput.includes("feed")) {
                response = "For lunch, the Mess is serving Rajma Chawal which has a 4.2-star rating. Alternatively, 'Third Wave Coffee' is trending for a quick bite.";
            } else if (lowerInput.includes("exam") || lowerInput.includes("study")) {
                response = "You have a Data Structures exam next Tuesday. I've blocked out 2 hours tonight for revision.";
            } else if (lowerInput.includes("cab") || lowerInput.includes("ride")) {
                response = "I found 2 students heading to Chandigarh at 5 PM. Would you like to join their pool for ₹150?";
            }

            setMessages(prev => [...prev, { role: 'bot', content: response }]);
        }, 1000);
    };

    return (
        <>
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.9 }}
                        className="fixed bottom-24 right-6 w-[350px] h-[500px] bg-surface glass-card rounded-2xl flex flex-col shadow-2xl z-50 overflow-hidden border border-white/10"
                    >
                        {/* Header */}
                        <div className="p-4 bg-nexus-gradient flex justify-between items-center text-white">
                            <div className="flex items-center gap-2">
                                <Sparkles className="w-5 h-5" />
                                <span className="font-bold text-lg font-outfit">Nexus AI</span>
                            </div>
                            <button onClick={() => setIsOpen(false)} className="hover:bg-white/20 p-1 rounded-full text-white/80 hover:text-white transition-colors">
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        {/* Messages */}
                        <div ref={scrollRef} className="flex-1 p-4 overflow-y-auto space-y-4 scrollbar-hide">
                            {messages.map((msg, i) => (
                                <div key={i} className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${msg.role === 'bot' ? 'bg-primary/20 text-primary' : 'bg-surface border text-text-secondary'
                                        }`}>
                                        {msg.role === 'bot' ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
                                    </div>
                                    <div className={`p-3 rounded-2xl max-w-[80%] text-sm ${msg.role === 'bot'
                                            ? 'bg-surface/50 border border-white/5 text-text-primary rounded-tl-none'
                                            : 'bg-primary text-white rounded-tr-none'
                                        }`}>
                                        {msg.content}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Input */}
                        <div className="p-4 bg-surface/80 border-t border-white/5">
                            <div className="bg-background rounded-full flex items-center px-4 py-2 border border-white/10 focus-within:ring-2 focus-within:ring-primary/50 transition-all">
                                <input
                                    type="text"
                                    placeholder="Ask Nexus..."
                                    className="bg-transparent flex-1 text-sm outline-none placeholder:text-text-muted"
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                                />
                                <button
                                    onClick={handleSend}
                                    disabled={!input.trim()}
                                    className="bg-primary p-1.5 rounded-full text-white disabled:opacity-50 disabled:cursor-not-allowed hover:scale-110 transition-transform"
                                >
                                    <Send className="w-3.5 h-3.5" />
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsOpen(!isOpen)}
                className="fixed bottom-6 right-6 h-14 w-14 bg-nexus-gradient rounded-full shadow-lg shadow-purple-500/30 flex items-center justify-center text-white z-50 group border border-white/20"
            >
                <AnimatePresence mode="wait">
                    {!isOpen ? (
                        <motion.div
                            key="open"
                            initial={{ rotate: -90, opacity: 0 }}
                            animate={{ rotate: 0, opacity: 1 }}
                            exit={{ rotate: 90, opacity: 0 }}
                        >
                            <Radio className="w-6 h-6 animate-pulse" />
                        </motion.div>
                    ) : (
                        <motion.div
                            key="close"
                            initial={{ rotate: 90, opacity: 0 }}
                            animate={{ rotate: 0, opacity: 1 }}
                            exit={{ rotate: -90, opacity: 0 }}
                        >
                            <ChevronRight className="w-8 h-8 rotate-90" />
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.button>
        </>
    );
}
