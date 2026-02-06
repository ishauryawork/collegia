import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google"; // Using Outfit for titles for that premium feel
import "./globals.css";
import NexusChat from "@/components/NexusChat";
import BottomNav from "@/components/BottomNav";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });

export const metadata: Metadata = {
    title: "Project Nexus | Campus Super-App",
    description: "Your digital nervous system for campus life.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className={`${inter.variable} ${outfit.variable} font-sans bg-background text-text-primary antialiased`}>
                {children}
                <NexusChat />
                <BottomNav />
                {/* Placeholder for Client-side Toaster/Modals */}
            </body>
        </html>
    );
}
