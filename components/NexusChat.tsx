"use client";

import { useState, useRef, useEffect } from "react";
import {
    Radio, X, Send, Sparkles, User, Bot,
    ChevronRight, Mic, Mail, ShoppingBag,
    Compass, BookOpen, Activity, Shield
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// --- Types ---
type Message = {
    role: 'user' | 'bot';
    content: string;
    type?: 'default' | 'card';
    moduleId?: 'mail' | 'market' | 'explorer' | 'academic' | 'wellness' | 'safety';
};

type Suggestion = {
    id: string;
    text: string;
    moduleId: Message['moduleId'];
};

// --- Assets & Data ---
const MODULE_ICONS = {
    mail: <Mail className="w-4 h-4" />,
    market: <ShoppingBag className="w-4 h-4" />,
    explorer: <Compass className="w-4 h-4" />,
    academic: <BookOpen className="w-4 h-4" />,
    wellness: <Activity className="w-4 h-4" />,
    safety: <Shield className="w-4 h-4" />,
};

const PROACTIVE_SUGGESTIONS: Suggestion[] = [
    { id: '1', text: "Calculus Class in 15 mins at LT-3", moduleId: 'academic' },
    { id: '2', text: "New: 'Draven Drafter' listed for ₹250", moduleId: 'market' },
    { id: '3', text: "Rain predicted. Safe Walk route ready.", moduleId: 'safety' },
];

export default function NexusChat() {
    // State
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([
        { role: 'bot', content: "Systems Online. I am Nexus. Your campus co-pilot is ready." }
    ]);
    const [input, setInput] = useState("");
    const [isThinking, setIsThinking] = useState(false);
    const [activeSuggestion, setActiveSuggestion] = useState<Suggestion | null>(null);
    const scrollRef = useRef<HTMLDivElement>(null);

    // --- Effects ---

    // 1. Auto-scroll
    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages, isOpen, isThinking]);

    // 2. Proactive Suggestions Simulation
    useEffect(() => {
        const timer = setTimeout(() => {
            setActiveSuggestion(PROACTIVE_SUGGESTIONS[0]);
        }, 5000); // Show first suggestion after 5s

        return () => clearTimeout(timer);
    }, []);

    // --- Handlers ---

    const handleSend = async () => {
        if (!input.trim()) return;

        const userMsg = input;
        setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
        setInput("");
        setIsThinking(true);

        // Simulate AI Brain Processing
        setTimeout(() => {
            const response = generateAIResponse(userMsg);
            setMessages(prev => [...prev, response]);
            setIsThinking(false);
        }, 1500);
    };

    const handleSuggestionClick = (suggestion: Suggestion) => {
        setActiveSuggestion(null);
        setIsOpen(true);
        setMessages(prev => [...prev, {
            role: 'bot',
            content: `Suggestion: ${suggestion.text}`,
            moduleId: suggestion.moduleId
        }]);
    };

    // Mock AI Logic
    const generateAIResponse = (text: string): Message => {
        const lower = text.toLowerCase();

        if (lower.includes("mail") || lower.includes("email")) {
            return {
                role: 'bot',
                content: "I've analyzed your inbox. You have a deadline from Prof. Sharma next Tuesday (Critical).",
                moduleId: 'mail'
            };
        }
        if (lower.includes("market") || lower.includes("buy") || lower.includes("sell")) {
            return {
                role: 'bot',
                content: "Marketplace Update: 'Scientific Calculator' prices dropped by 15% this week.",
                moduleId: 'market'
            };
        }
        if (lower.includes("food") || lower.includes("mess")) {
            return {
                role: 'bot',
                content: "Mess Menu: Lunch is Rajma Chawal. Crowd level is High (85%). Suggest waiting 20 mins.",
                moduleId: 'wellness'
            };
        }

        return { role: 'bot', content: "I can help with Academics, Campus Life, or Safety. Just ask!" };
    };

    // --- Animations ---
    const floatVariant = {
        animate: {
            y: [0, -10, 0],
            transition: { duration: 4, repeat: Infinity, ease: "easeInOut" }
        }
    };

    return (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end pointer-events-none">

            {/* Proactive Suggestion Bubble (Floating outside) */}
            <AnimatePresence>
                {!isOpen && activeSuggestion && (
                    <motion.div
                        initial={{ opacity: 0, x: 20, scale: 0.8 }}
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        exit={{ opacity: 0, x: 20, scale: 0.8 }}
                        whileHover={{ scale: 1.05 }}
                        className="mb-4 pointer-events-auto cursor-pointer"
                        onClick={() => handleSuggestionClick(activeSuggestion)}
                    >
                        <div className="bg-surface/90 glass-card backdrop-blur-xl border border-primary/30 p-4 rounded-2xl shadow-2xl flex items-center gap-3 max-w-xs relative overflow-hidden group">
                            {/* Glow Effect */}
                            <div className="absolute inset-0 bg-primary/10 group-hover:bg-primary/20 transition-colors" />
                            <div className="absolute -left-1 top-0 bottom-0 w-1 bg-gradient-to-b from-primary to-purple-500" />

                            <div className="bg-background/50 p-2 rounded-full text-primary">
                                {MODULE_ICONS[activeSuggestion.moduleId as keyof typeof MODULE_ICONS] || <Sparkles className="w-4 h-4" />}
                            </div>
                            <div>
                                <p className="text-xs text-primary font-bold uppercase tracking-wider">Insight</p>
                                <p className="text-sm text-text-primary font-medium">{activeSuggestion.text}</p>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Chat Window */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.9, transformOrigin: "bottom right" }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.9 }}
                        className="mb-4 w-[380px] h-[600px] bg-[#0F172A]/95 glass-card backdrop-blur-3xl rounded-[32px] flex flex-col shadow-2xl overflow-hidden border border-white/10 pointer-events-auto relative"
                    >
                        {/* Background Particles (CSS/SVG) */}
                        <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
                            <div className="absolute top-10 left-10 w-32 h-32 bg-primary/30 rounded-full blur-[50px] animate-pulse" />
                            <div className="absolute bottom-10 right-10 w-40 h-40 bg-purple-500/30 rounded-full blur-[60px]" />
                        </div>

                        {/* Header */}
                        <div className="p-5 bg-gradient-to-r from-primary/10 to-transparent border-b border-white/5 flex justify-between items-center relative z-10">
                            <div className="flex items-center gap-3">
                                <div className="relative">
                                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-purple-600 flex items-center justify-center text-white shadow-lg shadow-primary/25">
                                        <Bot className="w-5 h-5" />
                                    </div>
                                    <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 border-2 border-[#0F172A] rounded-full" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg font-outfit text-white leading-tight">Nexus AI</h3>
                                    <p className="text-[10px] text-primary-light uppercase tracking-widest font-semibold flex items-center gap-1">
                                        <span className="w-1 h-1 rounded-full bg-primary-light animate-ping" /> Online
                                    </p>
                                </div>
                            </div>
                            <button onClick={() => setIsOpen(false)} className="hover:bg-white/10 p-2 rounded-full text-white/60 hover:text-white transition-colors">
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        {/* Messages Area */}
                        <div ref={scrollRef} className="flex-1 p-5 overflow-y-auto space-y-6 scrollbar-hide relative z-10">
                            {messages.map((msg, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
                                >

                                    {msg.role === 'bot' && (
                                        <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0 mt-2">
                                            {msg.moduleId ? MODULE_ICONS[msg.moduleId] : <Sparkles className="w-4 h-4 text-primary" />}
                                        </div>
                                    )}

                                    <div className={`p-4 rounded-2xl max-w-[85%] text-sm leading-relaxed shadow-sm ${msg.role === 'bot'
                                            ? 'bg-surface/80 border border-white/5 text-text-primary rounded-tl-none'
                                            : 'bg-gradient-to-br from-primary to-blue-600 text-white rounded-tr-none'
                                        }`}>
                                        {msg.content}
                                    </div>
                                </motion.div>
                            ))}
                            {isThinking && (
                                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-3">
                                    <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                                        <Bot className="w-4 h-4 text-text-secondary" />
                                    </div>
                                    <div className="flex gap-1 items-center h-10 px-4 bg-surface/50 rounded-2xl rounded-tl-none border border-white/5">
                                        <div className="w-1.5 h-1.5 bg-primary/50 rounded-full animate-bounce [animation-delay:-0.3s]" />
                                        <div className="w-1.5 h-1.5 bg-primary/50 rounded-full animate-bounce [animation-delay:-0.15s]" />
                                        <div className="w-1.5 h-1.5 bg-primary/50 rounded-full animate-bounce" />
                                    </div>
                                </motion.div>
                            )}
                        </div>

                        {/* Input Area */}
                        <div className="p-4 relative z-10">
                            <div className="bg-surface/90 backdrop-blur-md rounded-[24px] border border-white/10 p-2 pl-4 flex items-center gap-2 shadow-lg">
                                <input
                                    type="text"
                                    placeholder="Type or speak..."
                                    className="bg-transparent flex-1 text-sm text-white outline-none placeholder:text-text-muted/50 font-medium"
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                                />

                                <button className="p-2 text-text-secondary hover:text-primary transition-colors">
                                    <Mic className="w-5 h-5" />
                                </button>

                                <button
                                    onClick={handleSend}
                                    disabled={!input.trim()}
                                    className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white shadow-lg shadow-primary/30 hover:scale-105 active:scale-95 transition-all disabled:opacity-50 disabled:shadow-none"
                                >
                                    <Send className="w-4 h-4 ml-0.5" />
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Toggle Button (Floating Core) */}
            <motion.button
                variants={floatVariant}
                animate="animate"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsOpen(!isOpen)}
                className="pointer-events-auto w-16 h-16 rounded-full relative group"
            >
                {/* Glowing Aura */}
                <div className="absolute inset-0 bg-primary/40 rounded-full blur-xl group-hover:bg-primary/60 transition-colors animate-pulse" />

                {/* Core Button */}
                <div className="absolute inset-0 bg-nexus-gradient rounded-full flex items-center justify-center border border-white/20 shadow-2xl">
                    <AnimatePresence mode="wait">
                        {!isOpen ? (
                            <motion.div
                                key="open"
                                initial={{ scale: 0, rotate: -180 }}
                                animate={{ scale: 1, rotate: 0 }}
                                exit={{ scale: 0, rotate: 180 }}
                            >
                                <Bot className="w-8 h-8 text-white" />
                            </motion.div>
                        ) : (
                            <motion.div
                                key="close"
                                initial={{ scale: 0, rotate: 180 }}
                                animate={{ scale: 1, rotate: 0 }}
                                exit={{ scale: 0, rotate: -180 }}
                            >
                                <ChevronRight className="w-8 h-8 text-white rotate-90" />
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Orbiting Particle */}
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-[-4px] rounded-full border border-transparent border-t-white/50 border-r-white/20"
                />
            </motion.button>
        </div>
    );
}
