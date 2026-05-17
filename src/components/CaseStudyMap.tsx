"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { MapPin, Battery, Zap, Calendar, Building2, X, ArrowRight, DollarSign, Flame } from "lucide-react";

interface Project {
    id: string;
    name: string;
    location: string;
    country: string;
    coordinates: { lat: number; lng: number };
    capacity: string;
    energy: string;
    chemistry: string;
    year: number;
    operator: string;
    description: string;
    slug?: string;
    highlight?: boolean;
    revenueModel?: string;
    ppaPrice?: string;
    thermalNote?: string;
}

const projects: Project[] = [
    {
        id: "hornsdale",
        name: "Hornsdale Power Reserve",
        location: "South Australia",
        country: "Australia",
        coordinates: { lat: -33.0, lng: 138.5 },
        capacity: "150 MW",
        energy: "194 MWh",
        chemistry: "Lithium-ion (NMC)",
        year: 2017,
        operator: "Neoen / Tesla",
        description: "The 'Big Battery' that proved grid-scale storage works. Built in 100 days after a statewide blackout.",
        slug: "south-australia",
        highlight: true,
        revenueModel: "FCAS (Frequency Control) + Energy Arbitrage",
        ppaPrice: "~$100/MWh equivalent",
    },
    {
        id: "moss-landing",
        name: "Moss Landing",
        location: "California, USA",
        country: "USA",
        coordinates: { lat: 36.8, lng: -121.8 },
        capacity: "750 MW",
        energy: "3,000 MWh",
        chemistry: "Lithium-ion (LFP)",
        year: 2021,
        operator: "Vistra Energy",
        description: "World's largest battery storage facility. Converted from a natural gas plant site.",
        highlight: true,
        revenueModel: "Resource Adequacy + Energy Arbitrage",
        ppaPrice: "$65-85/MWh",
        thermalNote: "⚠️ Experienced fire incident in Sept 2022 due to thermal runaway. Enhanced safety systems installed.",
    },
    {
        id: "gateway",
        name: "Gateway Energy Storage",
        location: "California, USA",
        country: "USA",
        coordinates: { lat: 32.8, lng: -117.1 },
        capacity: "250 MW",
        energy: "1,000 MWh",
        chemistry: "Lithium-ion (LFP)",
        year: 2020,
        operator: "LS Power",
        description: "Major project supporting California's renewable energy goals and grid reliability.",
        revenueModel: "Resource Adequacy + Ancillary Services",
        ppaPrice: "$70-90/MWh",
    },
    {
        id: "victorian",
        name: "Victorian Big Battery",
        location: "Victoria",
        country: "Australia",
        coordinates: { lat: -38.2, lng: 145.5 },
        capacity: "300 MW",
        energy: "450 MWh",
        chemistry: "Tesla Megapack",
        year: 2021,
        operator: "Neoen",
        description: "Australia's largest battery, providing frequency control and emergency backup.",
        revenueModel: "FCAS + System Strength Services",
        thermalNote: "Fire incident during testing in 2021. Enhanced firebreaks now standard.",
    },
    {
        id: "dalian",
        name: "Dalian Flow Battery",
        location: "Liaoning Province",
        country: "China",
        coordinates: { lat: 38.9, lng: 121.6 },
        capacity: "100 MW",
        energy: "400 MWh",
        chemistry: "Vanadium Redox Flow",
        year: 2022,
        operator: "Rongke Power",
        description: "World's largest flow battery. 8-hour duration, 10,000+ cycle life. Non-flammable electrolyte.",
        highlight: true,
        revenueModel: "Peak Shaving + Grid Services",
        thermalNote: "✅ Flow batteries are inherently safer—no thermal runaway risk.",
    },
    {
        id: "hornsea",
        name: "Hornsea Two BESS",
        location: "East Yorkshire",
        country: "UK",
        coordinates: { lat: 53.9, lng: -0.1 },
        capacity: "100 MW",
        energy: "100 MWh",
        chemistry: "Lithium-ion",
        year: 2023,
        operator: "Ørsted",
        description: "Supporting the world's largest offshore wind farm with battery storage.",
        revenueModel: "Contracts for Difference + Balancing Market",
    },
    {
        id: "manatee",
        name: "Manatee Energy Storage",
        location: "Florida, USA",
        country: "USA",
        coordinates: { lat: 27.5, lng: -82.4 },
        capacity: "409 MW",
        energy: "900 MWh",
        chemistry: "Lithium-ion (LFP)",
        year: 2021,
        operator: "Florida Power & Light",
        description: "World's largest solar-powered battery. Paired with 74.5 MW solar plant.",
        revenueModel: "Rate Base (utility-owned)",
        ppaPrice: "Internal utility economics",
        thermalNote: "LFP chemistry chosen for enhanced thermal safety in Florida heat.",
    },
    {
        id: "edwards",
        name: "Edwards & Sanborn",
        location: "California, USA",
        country: "USA",
        coordinates: { lat: 35.0, lng: -117.9 },
        capacity: "875 MW",
        energy: "3,500 MWh",
        chemistry: "Lithium-ion",
        year: 2023,
        operator: "Terra-Gen",
        description: "One of the world's largest solar+storage projects at 875 MW.",
        revenueModel: "PPA with utilities + Merchant",
        ppaPrice: "$25-35/MWh (solar), $65-75/MWh (storage)",
    },
    {
        id: "kauai",
        name: "Kauai Solar + Storage",
        location: "Hawaii, USA",
        country: "USA",
        coordinates: { lat: 22.0, lng: -159.5 },
        capacity: "13 MW",
        energy: "52 MWh",
        chemistry: "Tesla Powerpack",
        year: 2017,
        operator: "Tesla / KIUC",
        description: "Pioneering island grid project. 100% solar-powered after sunset.",
        revenueModel: "20-year PPA",
        ppaPrice: "$139/MWh (2017, competitive for island grid)",
    },
    {
        id: "pillswood",
        name: "Pillswood Battery",
        location: "East Yorkshire",
        country: "UK",
        coordinates: { lat: 53.8, lng: -0.4 },
        capacity: "196 MW",
        energy: "392 MWh",
        chemistry: "Lithium-ion",
        year: 2023,
        operator: "Harmony Energy",
        description: "UK's largest battery, providing grid balancing services.",
        revenueModel: "Frequency Response + Capacity Market",
    },
];

export default function CaseStudyMap() {
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);
    const [focusedIndex, setFocusedIndex] = useState(0);
    const [filter, setFilter] = useState<"all" | "usa" | "australia" | "europe" | "asia">("all");
    const mapRef = useRef<HTMLDivElement>(null);

    const filteredProjects = projects.filter((p) => {
        if (filter === "all") return true;
        if (filter === "usa") return p.country === "USA";
        if (filter === "australia") return p.country === "Australia";
        if (filter === "europe") return p.country === "UK";
        if (filter === "asia") return p.country === "China";
        return true;
    });

    // Keyboard navigation handler
    const handleKeyDown = useCallback((e: KeyboardEvent) => {
        if (e.key === "ArrowRight" || e.key === "ArrowDown") {
            e.preventDefault();
            setFocusedIndex(prev => (prev + 1) % filteredProjects.length);
        } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
            e.preventDefault();
            setFocusedIndex(prev => (prev - 1 + filteredProjects.length) % filteredProjects.length);
        } else if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setSelectedProject(filteredProjects[focusedIndex]);
        }
    }, [filteredProjects, focusedIndex]);

    useEffect(() => {
        const mapElement = mapRef.current;
        if (mapElement) {
            mapElement.addEventListener("keydown", handleKeyDown);
            return () => mapElement.removeEventListener("keydown", handleKeyDown);
        }
    }, [handleKeyDown]);

    const getMarkerPosition = (lat: number, lng: number) => {
        const x = ((lng + 180) / 360) * 100;
        const y = ((90 - lat) / 180) * 100;
        return { x: `${x}%`, y: `${y}%` };
    };

    return (
        <div className="space-y-6">
            {/* Skip to Projects Link - Accessibility */}
            <a
                href="#project-list"
                className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-blue-500 focus:text-white focus:px-4 focus:py-2 focus:rounded-lg"
            >
                Skip to project list
            </a>

            {/* Filters */}
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by region">
                {[
                    { value: "all", label: "All Projects" },
                    { value: "usa", label: "🇺🇸 USA" },
                    { value: "australia", label: "🇦🇺 Australia" },
                    { value: "europe", label: "🇬🇧 Europe" },
                    { value: "asia", label: "🇨🇳 Asia" },
                ].map((f) => (
                    <button
                        key={f.value}
                        onClick={() => { setFilter(f.value as typeof filter); setFocusedIndex(0); }}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${filter === f.value
                                ? "bg-blue-500 text-white"
                                : "bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700"
                            }`}
                        aria-pressed={filter === f.value}
                    >
                        {f.label}
                    </button>
                ))}
            </div>

            {/* Map Container */}
            <div
                ref={mapRef}
                className="relative bg-slate-100 dark:bg-slate-800 rounded-2xl overflow-hidden aspect-[2/1] min-h-[400px] focus:outline-none focus:ring-2 focus:ring-blue-500"
                role="application"
                aria-label="Interactive project map. Use arrow keys to navigate between projects, Enter to select."
                tabIndex={0}
            >
                {/* Keyboard instructions */}
                <div className="absolute top-4 left-4 bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm rounded-lg px-3 py-2 text-xs z-20">
                    Use arrow keys to navigate • Enter to select
                </div>

                {/* Simplified World Map Background */}
                <div className="absolute inset-0 opacity-20" aria-hidden="true">
                    <svg viewBox="0 0 100 50" className="w-full h-full" preserveAspectRatio="none">
                        <ellipse cx="25" cy="20" rx="10" ry="8" fill="currentColor" />
                        <ellipse cx="28" cy="32" rx="5" ry="8" fill="currentColor" />
                        <ellipse cx="50" cy="18" rx="8" ry="10" fill="currentColor" />
                        <ellipse cx="70" cy="20" rx="12" ry="10" fill="currentColor" />
                        <ellipse cx="80" cy="35" rx="6" ry="5" fill="currentColor" />
                    </svg>
                </div>

                {/* Project Markers */}
                {filteredProjects.map((project, index) => {
                    const pos = getMarkerPosition(project.coordinates.lat, project.coordinates.lng);
                    const isFocused = index === focusedIndex;
                    return (
                        <motion.button
                            key={project.id}
                            initial={{ scale: 0 }}
                            animate={{ scale: isFocused ? 1.3 : 1 }}
                            whileHover={{ scale: 1.2 }}
                            onClick={() => setSelectedProject(project)}
                            className={`absolute transform -translate-x-1/2 -translate-y-1/2 z-10 ${project.highlight ? "text-blue-500" : "text-emerald-500"
                                } ${isFocused ? "ring-2 ring-yellow-400 ring-offset-2" : ""}`}
                            style={{ left: pos.x, top: pos.y }}
                            aria-label={`${project.name}, ${project.capacity}`}
                            tabIndex={-1}
                        >
                            <div className={`w-4 h-4 rounded-full ${project.highlight ? "bg-blue-500" : "bg-emerald-500"} ${isFocused ? "" : "animate-pulse"}`} />
                            <MapPin className="w-6 h-6 absolute -top-4 left-1/2 -translate-x-1/2" aria-hidden="true" />
                        </motion.button>
                    );
                })}

                {/* Focused Project Info */}
                {filteredProjects[focusedIndex] && (
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm rounded-lg px-4 py-2 text-sm font-medium z-20">
                        {filteredProjects[focusedIndex].name} • {filteredProjects[focusedIndex].capacity}
                    </div>
                )}

                {/* Legend */}
                <div className="absolute bottom-4 left-4 bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm rounded-lg p-3 text-xs">
                    <div className="flex items-center gap-4">
                        <span className="flex items-center gap-1">
                            <div className="w-3 h-3 rounded-full bg-blue-500" aria-hidden="true" />
                            Featured
                        </span>
                        <span className="flex items-center gap-1">
                            <div className="w-3 h-3 rounded-full bg-emerald-500" aria-hidden="true" />
                            All Projects
                        </span>
                    </div>
                </div>

                {/* Project Count */}
                <div className="absolute top-4 right-4 bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm rounded-lg px-3 py-2 text-sm font-medium">
                    {filteredProjects.length} Projects
                </div>
            </div>

            {/* Project Cards Grid */}
            <div id="project-list" className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredProjects.map((project, i) => (
                    <motion.div
                        key={project.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.05 }}
                        onClick={() => setSelectedProject(project)}
                        className={`bg-white dark:bg-slate-900 rounded-xl p-4 border cursor-pointer transition-all hover:shadow-lg ${project.highlight
                                ? "border-blue-200 dark:border-blue-800"
                                : "border-slate-200 dark:border-slate-700"
                            } ${focusedIndex === i ? "ring-2 ring-blue-500" : ""}`}
                    >
                        <div className="flex items-start justify-between mb-2">
                            <h3 className="font-semibold">{project.name}</h3>
                            {project.slug && (
                                <span className="text-xs px-2 py-0.5 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded">
                                    Case Study
                                </span>
                            )}
                        </div>
                        <p className="text-sm text-slate-500 mb-3">{project.location}</p>
                        <div className="grid grid-cols-2 gap-2 text-xs">
                            <div className="flex items-center gap-1 text-slate-600 dark:text-slate-400">
                                <Zap className="w-3 h-3" aria-hidden="true" />
                                {project.capacity}
                            </div>
                            <div className="flex items-center gap-1 text-slate-600 dark:text-slate-400">
                                <Battery className="w-3 h-3" aria-hidden="true" />
                                {project.energy}
                            </div>
                            <div className="flex items-center gap-1 text-slate-600 dark:text-slate-400">
                                <Calendar className="w-3 h-3" aria-hidden="true" />
                                {project.year}
                            </div>
                            <div className="flex items-center gap-1 text-slate-600 dark:text-slate-400">
                                <Building2 className="w-3 h-3" aria-hidden="true" />
                                {project.operator.split("/")[0]}
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Project Detail Modal */}
            <AnimatePresence>
                {selectedProject && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
                        onClick={() => setSelectedProject(null)}
                        role="dialog"
                        aria-labelledby="project-title"
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="bg-white dark:bg-slate-800 rounded-2xl max-w-lg w-full p-6 max-h-[80vh] overflow-y-auto"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="flex items-start justify-between mb-4">
                                <div>
                                    <h2 id="project-title" className="text-xl font-bold">{selectedProject.name}</h2>
                                    <p className="text-slate-500">{selectedProject.location}</p>
                                </div>
                                <button
                                    onClick={() => setSelectedProject(null)}
                                    className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg"
                                    aria-label="Close dialog"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            <p className="text-slate-600 dark:text-slate-400 mb-4">{selectedProject.description}</p>

                            {/* Thermal Note */}
                            {selectedProject.thermalNote && (
                                <div className={`p-3 rounded-lg mb-4 text-sm ${selectedProject.thermalNote.startsWith("⚠️")
                                        ? "bg-yellow-50 dark:bg-yellow-900/20 text-yellow-700 dark:text-yellow-300"
                                        : "bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300"
                                    }`}>
                                    <Flame className="w-4 h-4 inline mr-1" aria-hidden="true" />
                                    {selectedProject.thermalNote}
                                </div>
                            )}

                            <div className="grid grid-cols-2 gap-4 mb-4">
                                <div className="bg-slate-50 dark:bg-slate-900 rounded-lg p-3">
                                    <div className="text-xs text-slate-500 mb-1">Capacity</div>
                                    <div className="font-bold">{selectedProject.capacity}</div>
                                </div>
                                <div className="bg-slate-50 dark:bg-slate-900 rounded-lg p-3">
                                    <div className="text-xs text-slate-500 mb-1">Energy</div>
                                    <div className="font-bold">{selectedProject.energy}</div>
                                </div>
                                <div className="bg-slate-50 dark:bg-slate-900 rounded-lg p-3">
                                    <div className="text-xs text-slate-500 mb-1">Chemistry</div>
                                    <div className="font-bold text-sm">{selectedProject.chemistry}</div>
                                </div>
                                <div className="bg-slate-50 dark:bg-slate-900 rounded-lg p-3">
                                    <div className="text-xs text-slate-500 mb-1">Online</div>
                                    <div className="font-bold">{selectedProject.year}</div>
                                </div>
                            </div>

                            {/* Revenue Model - Infrastructure Engineer request */}
                            {selectedProject.revenueModel && (
                                <div className="bg-emerald-50 dark:bg-emerald-900/20 rounded-lg p-3 mb-4">
                                    <div className="flex items-center gap-2 text-xs text-emerald-600 dark:text-emerald-400 mb-1">
                                        <DollarSign className="w-3 h-3" aria-hidden="true" />
                                        Revenue Model
                                    </div>
                                    <div className="font-medium text-sm">{selectedProject.revenueModel}</div>
                                    {selectedProject.ppaPrice && (
                                        <div className="text-xs text-slate-500 mt-1">PPA: {selectedProject.ppaPrice}</div>
                                    )}
                                </div>
                            )}

                            <div className="bg-slate-50 dark:bg-slate-900 rounded-lg p-3 mb-6">
                                <div className="text-xs text-slate-500 mb-1">Operator</div>
                                <div className="font-bold">{selectedProject.operator}</div>
                            </div>

                            {selectedProject.slug ? (
                                <Link
                                    href={`/case-studies/${selectedProject.slug}`}
                                    className="flex items-center justify-center gap-2 w-full py-3 bg-blue-500 text-white rounded-xl font-medium hover:bg-blue-600 transition-colors"
                                >
                                    Read Full Case Study
                                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                                </Link>
                            ) : (
                                <div className="text-center text-sm text-slate-500 py-3">
                                    Detailed case study coming soon
                                </div>
                            )}
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
