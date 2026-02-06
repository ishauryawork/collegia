import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                // Luxury Dark Palette
                background: "#0B0E14", // Deep Black
                surface: "#151A23",    // Graphite Grey
                "surface-highlight": "#1E2430", // Slate Grey
                "surface-acting": "#2A3242",    // Soft Steel Grey

                // Brand Accents
                primary: "#3B82F6", // Electric Blue
                "primary-light": "#60A5FA", // Soft Neon Blue

                // Text Colors
                "text-primary": "#E5E7EB", // Primary White
                "text-secondary": "#9CA3AF", // Muted Grey

                // Status Colors
                success: "#22C55E", // Soft Green
                warning: "#F59E0B", // Soft Amber
                error: "#EF4444",   // Muted Red
            },
            fontFamily: {
                sans: ["var(--font-inter)"],
                outfit: ["var(--font-outfit)"],
            },
            backgroundImage: {
                "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
                "gradient-conic":
                    "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
                "nexus-gradient": "linear-gradient(to right, #6366f1, #a855f7, #ec4899)",
            },
        },
    },
    plugins: [],
};
export default config;
