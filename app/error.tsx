"use client";

import { useEffect } from "react";
import { AlertCircle, RefreshCw } from "lucide-react";

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        console.error(error);
    }, [error]);

    return (
        <div className="flex h-screen w-full flex-col items-center justify-center bg-[#0B0E14] text-white p-4">
            <div className="bg-[#1C1C1E] p-8 rounded-2xl border border-red-500/20 shadow-2xl max-w-md w-full text-center">
                <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center mx-auto mb-4 border border-red-500/20">
                    <AlertCircle className="w-8 h-8 text-red-500" />
                </div>

                <h2 className="text-xl font-bold mb-2">Something went wrong!</h2>
                <p className="text-gray-400 text-sm mb-6">
                    We encountered an unexpected error. Our team has been notified.
                </p>

                <div className="bg-black/30 p-3 rounded-lg border border-white/5 mb-6 text-left overflow-hidden">
                    <p className="text-xs font-mono text-red-400 truncate">
                        {error.message || "Unknown Error"}
                    </p>
                </div>

                <button
                    onClick={() => reset()}
                    className="w-full py-3 bg-white text-black font-bold rounded-xl hover:bg-gray-200 transition-colors flex items-center justify-center gap-2"
                >
                    <RefreshCw className="w-4 h-4" />
                    Try again
                </button>
            </div>
        </div>
    );
}
