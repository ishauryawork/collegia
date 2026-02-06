import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import MailSummarizer from "@/components/pulse/MailSummarizer";

export default function PulsePage() {
    return (
        <main className="min-h-screen p-6 md:p-12 max-w-4xl mx-auto">
            <header className="mb-8">
                <Link href="/" className="inline-flex items-center gap-2 text-text-secondary hover:text-text-primary transition-colors mb-4">
                    <ArrowLeft className="w-4 h-4" /> Back to Dashboard
                </Link>
                <h1 className="text-3xl font-bold font-outfit bg-clip-text text-transparent bg-nexus-gradient w-fit">Daily Pulse</h1>
                <p className="text-text-secondary mt-2">Real-time campus intelligence and AI utilities.</p>
            </header>

            <section className="space-y-8">
                {/* Mess Menu Module (Mock) */}
                <div className="glass p-6 rounded-2xl relative overflow-hidden">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-xl font-bold">🍗 Live Mess Menu</h2>
                        <span className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-xs font-bold uppercase animate-pulse">Live Now</span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="p-4 bg-surface/50 rounded-xl">
                            <span className="text-xs text-text-muted uppercase">Lunch (12:30 - 14:30)</span>
                            <p className="text-lg font-medium mt-1">Butter Chicken / Paneer Butter Masala</p>
                            <p className="text-text-secondary">with Garlic Naan & Jeera Rice</p>
                        </div>
                        <div className="p-4 bg-surface/50 rounded-xl border border-dashed border-white/10 flex items-center justify-center text-text-muted">
                            <p>Dinner Menu unlocks in 3h</p>
                        </div>
                    </div>
                </div>

                {/* AI Mail Intelligence */}
                <MailSummarizer />
            </section>
        </main>
    );
}
