"use client";

import { useState } from "react";
import { Search, Plus, Filter, Tag, ArrowUpRight, Camera } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

// Mock Data
const MOCK_ITEMS = [
    { id: 1, title: "Scientific Calculator Casio fx-991EX", price: 800, originalPrice: 1200, seller: "Rahul (CS 2nd Yr)", image: "🧮", tag: "Electronics" },
    { id: 2, title: "Mattress (Single Bed) - Good Condition", price: 2500, originalPrice: 5000, seller: "Sneha (Arch 4th Yr)", image: "🛏️", tag: "Furniture" },
    { id: 3, title: "Introduction to Algorithms (CLRS)", price: 1500, originalPrice: 3500, seller: "Arjun (CS 3rd Yr)", image: "📚", tag: "Books" },
    { id: 4, title: "Table Fan - High Speed", price: 600, originalPrice: 1200, seller: "Vikram (Mech 1st Yr)", image: "💨", tag: "Electronics" },
];

export default function MarketplacePage() {
    const [isSelling, setIsSelling] = useState(false);
    const [sellForm, setSellForm] = useState({ title: "", description: "" });
    const [priceEstimation, setPriceEstimation] = useState<string | null>(null);
    const [isEstimating, setIsEstimating] = useState(false);

    const handleEstimatePrice = async () => {
        if (!sellForm.description) return;
        setIsEstimating(true);
        // Simulate AI call
        setTimeout(() => {
            setPriceEstimation("₹1,200 - ₹1,500 based on similar listings and condition.");
            setIsEstimating(false);
        }, 1500);
    };

    return (
        <main className="min-h-screen p-6 md:p-12 max-w-7xl mx-auto pb-24">
            <header className="flex justify-between items-end mb-8">
                <div>
                    <Link href="/" className="text-text-secondary hover:text-text-primary text-sm mb-2 block">← Back to Dashboard</Link>
                    <div className="flex items-center gap-3">
                        <h1 className="text-3xl font-bold font-outfit bg-clip-text text-transparent bg-nexus-gradient">Student Exchange</h1>
                        <span className="px-3 py-1 bg-surface border border-white/10 rounded-full text-xs font-bold text-text-secondary uppercase tracking-wider">Beta</span>
                    </div>
                    <p className="text-text-secondary mt-2">Buy, sell, and request items within campus.</p>
                </div>
                <button
                    onClick={() => setIsSelling(true)}
                    className="px-5 py-2.5 bg-primary hover:bg-primary/90 text-white rounded-xl font-medium flex items-center gap-2 transition-all shadow-lg shadow-primary/20"
                >
                    <Plus className="w-5 h-5" /> Sell Item
                </button>
            </header>

            {/* Sell Modal / Overlay (Simplified as inline expansion for hackathon) */}
            {isSelling && (
                <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="mb-10 bg-surface glass-card p-6 rounded-2xl border border-primary/20 overflow-hidden"
                >
                    <div className="flex justify-between items-start mb-6">
                        <h2 className="text-xl font-bold font-outfit flex items-center gap-2">
                            <Tag className="w-5 h-5 text-accent" /> List an Item
                        </h2>
                        <button onClick={() => setIsSelling(false)} className="text-text-secondary hover:text-text-primary">Cancel</button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-4">
                            <div>
                                <label className="text-sm text-text-muted block mb-2">Item Title</label>
                                <input
                                    type="text"
                                    className="w-full bg-background border border-white/10 rounded-lg p-3 outline-none focus:border-primary/50"
                                    placeholder="Ex: Bicycle, Kettle, Books..."
                                    value={sellForm.title}
                                    onChange={(e) => setSellForm({ ...sellForm, title: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="text-sm text-text-muted block mb-2">Description / Condition</label>
                                <textarea
                                    className="w-full bg-background border border-white/10 rounded-lg p-3 outline-none focus:border-primary/50 min-h-[100px]"
                                    placeholder="Describe the item condition, age, and features..."
                                    value={sellForm.description}
                                    onChange={(e) => setSellForm({ ...sellForm, description: e.target.value })}
                                />
                            </div>
                            <button className="flex items-center justify-center w-full py-8 border-2 border-dashed border-white/10 rounded-xl hover:border-primary/30 hover:bg-primary/5 transition-all group cursor-pointer">
                                <div className="text-center">
                                    <Camera className="w-8 h-8 text-text-muted mx-auto mb-2 group-hover:text-primary transition-colors" />
                                    <span className="text-sm text-text-secondary">Click to upload photos</span>
                                </div>
                            </button>
                        </div>

                        <div className="bg-background/50 rounded-xl p-6 border border-white/5">
                            <h3 className="font-semibold mb-4 text-text-primary">AI Price Assistant</h3>
                            <p className="text-sm text-text-secondary mb-4">Nexus AI analyzes market trends and item condition to suggest a fair price.</p>

                            {!priceEstimation ? (
                                <button
                                    onClick={handleEstimatePrice}
                                    disabled={!sellForm.description || isEstimating}
                                    className="w-full py-2 bg-surface hover:bg-surface/80 border border-white/10 rounded-lg text-sm font-medium transition-colors disabled:opacity-50 flex justify-center items-center gap-2"
                                >
                                    {isEstimating ? (
                                        <>Thinking<span className="animate-pulse">...</span></>
                                    ) : (
                                        <><Tag className="w-4 h-4" /> Estimate Price</>
                                    )}
                                </button>
                            ) : (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="p-4 bg-success/10 border border-success/20 rounded-lg"
                                >
                                    <span className="text-xs text-success font-bold uppercase tracking-wider">Recommended Price</span>
                                    <p className="text-xl font-bold text-success mt-1">{priceEstimation}</p>
                                    <p className="text-xs text-success/80 mt-1">confidence score: 92%</p>
                                </motion.div>
                            )}

                            <div className="mt-6 pt-6 border-t border-white/5">
                                <label className="text-sm text-text-muted block mb-2">Final Price (₹)</label>
                                <input type="number" className="w-full bg-surface border border-white/10 rounded-lg p-3 font-bold" placeholder="0" />
                                <button className="w-full mt-4 py-3 bg-primary text-white rounded-lg font-bold hover:bg-primary/90 transition-all">
                                    Post Listing
                                </button>
                            </div>
                        </div>
                    </div>
                </motion.div>
            )}

            {/* Filters & Search */}
            <div className="flex flex-col md:flex-row gap-4 mb-8">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                    <input type="text" placeholder="Search for books, electronics..." className="w-full bg-surface/50 border border-white/10 rounded-xl pl-10 pr-4 py-3 outline-none focus:ring-1 focus:ring-primary/50" />
                </div>
                <button className="px-4 py-3 bg-surface border border-white/10 rounded-xl flex items-center gap-2 text-sm font-medium hover:bg-surface/80">
                    <Filter className="w-4 h-4" /> Filters
                </button>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {MOCK_ITEMS.map((item) => (
                    <motion.div
                        key={item.id}
                        whileHover={{ y: -5 }}
                        className="glass-card rounded-xl overflow-hidden group cursor-pointer"
                    >
                        <div className="h-48 bg-surface/50 flex items-center justify-center text-6xl relative">
                            {item.image}
                            <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-md text-white text-xs px-2 py-1 rounded-md border border-white/10">
                                {item.tag}
                            </div>
                        </div>
                        <div className="p-4">
                            <div className="flex justify-between items-start mb-2">
                                <h3 className="font-semibold text-text-primary line-clamp-1 truncate pr-2">{item.title}</h3>
                            </div>
                            <div className="flex items-baseline gap-2 mb-3">
                                <span className="text-lg font-bold text-white">₹{item.price}</span>
                                <span className="text-sm text-text-muted line-through">₹{item.originalPrice}</span>
                            </div>
                            <div className="flex justify-between items-center text-xs text-text-secondary border-t border-white/5 pt-3">
                                <span>{item.seller}</span>
                                <span className="flex items-center gap-1 hover:text-primary transition-colors">
                                    Contact <ArrowUpRight className="w-3 h-3" />
                                </span>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </main>
    );
}
