"use client";

/**
 * Site Search Component (Knowledge Lead requirement)
 * Provides site-wide search functionality across glossary and pages
 */

import { useState, useCallback, useRef, useEffect } from "react";
import { Search, X, BookOpen, FileText, Zap, MapPin } from "lucide-react";
import Link from "next/link";

interface SearchResult {
    title: string;
    description: string;
    href: string;
    type: "page" | "glossary" | "case-study";
}

// Static search index (would be generated at build time in production)
const searchIndex: SearchResult[] = [
    // Pages
    { title: "Grid Challenge", description: "Understanding traditional grids and the Duck Curve", href: "/grid-challenge", type: "page" },
    { title: "Battery Solutions", description: "Deep-dive into battery technologies and chemistries", href: "/battery-solutions", type: "page" },
    { title: "Grid Simulator", description: "Build your own grid with drag-and-drop", href: "/simulator", type: "page" },
    { title: "Live Grid Dashboard", description: "Real-time grid data from CAISO, ERCOT, PJM, NYISO", href: "/live", type: "page" },
    { title: "API Documentation", description: "Developer API for grid data access", href: "/api-docs", type: "page" },
    { title: "Vehicle-to-Grid (V2G)", description: "Learn how EVs can power your home and the grid", href: "/v2g", type: "page" },
    { title: "V2G Simulator", description: "Interactive V2G simulation with compatible vehicles", href: "/v2g#simulator", type: "page" },
    { title: "Bidirectional Charging", description: "How V2G and V2H technology works", href: "/v2g", type: "page" },
    { title: "Learning Dashboard", description: "Track your progress and take quizzes", href: "/learn", type: "page" },
    { title: "Module Quizzes", description: "Test your knowledge with interactive quizzes", href: "/learn", type: "page" },
    { title: "Completion Certificate", description: "Earn your certificate upon course completion", href: "/learn", type: "page" },
    { title: "Policy Landscape", description: "Key energy policies and regulatory frameworks", href: "/policy", type: "page" },
    { title: "Glossary", description: "Energy storage and grid terminology", href: "/glossary", type: "page" },
    { title: "Resources", description: "Data sources and further learning", href: "/resources", type: "page" },

    // Case Studies
    { title: "South Australia Big Battery", description: "How Hornsdale changed grid storage", href: "/case-studies/south-australia", type: "case-study" },
    { title: "Texas Freeze 2021", description: "Grid failure and lessons learned", href: "/case-studies/texas-freeze", type: "case-study" },
    { title: "California Storage Mandate", description: "Policy-driven storage deployment", href: "/case-studies/california-mandate", type: "case-study" },

    // Glossary Terms
    { title: "LCOE (Levelized Cost of Energy)", description: "The total cost of building and operating a power plant over its lifetime", href: "/glossary#lcoe", type: "glossary" },
    { title: "Duck Curve", description: "The shape of net demand when solar penetration is high", href: "/glossary#duck-curve", type: "glossary" },
    { title: "Capacity Factor", description: "How often a generator produces at full capacity", href: "/glossary#capacity-factor", type: "glossary" },
    { title: "Frequency Regulation", description: "Maintaining grid frequency at 60 Hz (US) or 50 Hz (EU)", href: "/glossary#frequency-regulation", type: "glossary" },
    { title: "Energy Arbitrage", description: "Buying energy cheap and selling when prices are high", href: "/glossary#energy-arbitrage", type: "glossary" },
    { title: "LFP (Lithium Iron Phosphate)", description: "Safe, long-lasting battery chemistry", href: "/glossary#lfp", type: "glossary" },
    { title: "NMC (Nickel Manganese Cobalt)", description: "High energy density battery chemistry", href: "/glossary#nmc", type: "glossary" },
    { title: "IRA (Inflation Reduction Act)", description: "US climate law with $369B in clean energy incentives", href: "/glossary#ira", type: "glossary" },
];

function getIcon(type: SearchResult["type"]) {
    switch (type) {
        case "page":
            return <FileText className="w-4 h-4" />;
        case "glossary":
            return <BookOpen className="w-4 h-4" />;
        case "case-study":
            return <MapPin className="w-4 h-4" />;
        default:
            return <Zap className="w-4 h-4" />;
    }
}

interface SiteSearchProps {
    className?: string;
}

export default function SiteSearch({ className = "" }: SiteSearchProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [query, setQuery] = useState("");
    const [results, setResults] = useState<SearchResult[]>([]);
    const inputRef = useRef<HTMLInputElement>(null);

    const search = useCallback((q: string) => {
        if (!q.trim()) {
            setResults([]);
            return;
        }

        const lowerQuery = q.toLowerCase();
        const filtered = searchIndex.filter(
            (item) =>
                item.title.toLowerCase().includes(lowerQuery) ||
                item.description.toLowerCase().includes(lowerQuery)
        );
        setResults(filtered.slice(0, 8)); // Limit to 8 results
    }, []);

    useEffect(() => {
        search(query);
    }, [query, search]);

    useEffect(() => {
        if (isOpen && inputRef.current) {
            inputRef.current.focus();
        }
    }, [isOpen]);

    // Close on Escape
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                setIsOpen(false);
            }
            // Cmd/Ctrl + K to open
            if ((e.metaKey || e.ctrlKey) && e.key === "k") {
                e.preventDefault();
                setIsOpen(true);
            }
        };

        document.addEventListener("keydown", handleKeyDown);
        return () => document.removeEventListener("keydown", handleKeyDown);
    }, []);

    return (
        <>
            {/* Trigger Button */}
            <button
                onClick={() => setIsOpen(true)}
                className={`flex items-center gap-2 px-3 py-2 text-sm text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors ${className}`}
                aria-label="Search site"
            >
                <Search className="w-4 h-4" />
                <span className="hidden sm:inline">Search...</span>
                <kbd className="hidden sm:inline-flex items-center gap-1 px-1.5 py-0.5 text-xs bg-slate-200 dark:bg-slate-700 rounded">
                    ⌘K
                </kbd>
            </button>

            {/* Search Modal */}
            {isOpen && (
                <div className="fixed inset-0 z-50 overflow-y-auto">
                    {/* Backdrop */}
                    <div
                        className="fixed inset-0 bg-black/50 backdrop-blur-sm"
                        onClick={() => setIsOpen(false)}
                    />

                    {/* Modal */}
                    <div className="relative min-h-screen flex items-start justify-center pt-[10vh] px-4">
                        <div className="w-full max-w-xl bg-white dark:bg-slate-900 rounded-xl shadow-2xl border border-slate-200 dark:border-slate-700 overflow-hidden">
                            {/* Search Input */}
                            <div className="flex items-center gap-3 px-4 py-3 border-b border-slate-200 dark:border-slate-700">
                                <Search className="w-5 h-5 text-slate-400" />
                                <input
                                    ref={inputRef}
                                    type="text"
                                    value={query}
                                    onChange={(e) => setQuery(e.target.value)}
                                    placeholder="Search pages, glossary, case studies..."
                                    className="flex-1 bg-transparent text-lg outline-none placeholder:text-slate-400"
                                    aria-label="Search"
                                />
                                <button
                                    onClick={() => setIsOpen(false)}
                                    className="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded"
                                    aria-label="Close search"
                                >
                                    <X className="w-5 h-5 text-slate-400" />
                                </button>
                            </div>

                            {/* Results */}
                            <div className="max-h-[60vh] overflow-y-auto">
                                {results.length > 0 ? (
                                    <ul className="py-2">
                                        {results.map((result, index) => (
                                            <li key={index}>
                                                <Link
                                                    href={result.href}
                                                    onClick={() => {
                                                        setIsOpen(false);
                                                        setQuery("");
                                                    }}
                                                    className="flex items-start gap-3 px-4 py-3 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                                                >
                                                    <div className="w-8 h-8 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 flex-shrink-0">
                                                        {getIcon(result.type)}
                                                    </div>
                                                    <div>
                                                        <div className="font-medium">{result.title}</div>
                                                        <div className="text-sm text-slate-500 dark:text-slate-400">
                                                            {result.description}
                                                        </div>
                                                        <div className="text-xs text-slate-400 mt-1 capitalize">
                                                            {result.type.replace("-", " ")}
                                                        </div>
                                                    </div>
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                ) : query ? (
                                    <div className="py-12 text-center text-slate-500">
                                        No results for "{query}"
                                    </div>
                                ) : (
                                    <div className="py-12 text-center text-slate-500">
                                        Start typing to search...
                                    </div>
                                )}
                            </div>

                            {/* Footer */}
                            <div className="px-4 py-2 border-t border-slate-200 dark:border-slate-700 text-xs text-slate-400 flex items-center gap-4">
                                <span>
                                    <kbd className="px-1.5 py-0.5 bg-slate-100 dark:bg-slate-800 rounded">↑</kbd>
                                    <kbd className="px-1.5 py-0.5 bg-slate-100 dark:bg-slate-800 rounded ml-1">↓</kbd>
                                    to navigate
                                </span>
                                <span>
                                    <kbd className="px-1.5 py-0.5 bg-slate-100 dark:bg-slate-800 rounded">Enter</kbd>
                                    to select
                                </span>
                                <span>
                                    <kbd className="px-1.5 py-0.5 bg-slate-100 dark:bg-slate-800 rounded">Esc</kbd>
                                    to close
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
