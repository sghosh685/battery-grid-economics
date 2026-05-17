"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { BookOpen, Search, ChevronRight } from "lucide-react";

const glossaryTerms = [
    // Grid Terms
    { term: "Baseload", category: "Grid", definition: "The minimum level of demand on an electrical grid over a span of time. Typically served by power plants that run continuously (nuclear, coal)." },
    { term: "Peaker Plant", category: "Grid", definition: "A power plant that operates only during periods of high demand. Usually natural gas turbines that can start quickly but are expensive to run." },
    { term: "Duck Curve", category: "Grid", definition: "A graph showing the difference between electricity demand and renewable energy production throughout the day. Named for its duck-like shape in high-solar regions." },
    { term: "Frequency Regulation", category: "Grid", definition: "The process of maintaining grid frequency at exactly 60 Hz (US) or 50 Hz (Europe). Imbalances between supply and demand cause frequency deviations." },
    { term: "Curtailment", category: "Grid", definition: "The intentional reduction of power output from a generator, usually because there's more supply than demand or transmission constraints." },
    { term: "Ancillary Services", category: "Grid", definition: "Services beyond energy supply that keep the grid stable: frequency regulation, spinning reserves, voltage support, and black start capability." },
    { term: "Capacity Factor", category: "Grid", definition: "The ratio of actual energy output to maximum possible output over a period. Nuclear: ~90%, Wind: ~35%, Solar: ~25%." },
    { term: "LCOE", category: "Grid", definition: "Levelized Cost of Energy. The total cost to build and operate a power plant divided by its lifetime energy output, expressed in $/MWh." },

    // Battery Terms
    { term: "Energy Density", category: "Battery", definition: "The amount of energy a battery can store per unit mass (Wh/kg) or volume (Wh/L). Higher is better for mobile applications." },
    { term: "Cycle Life", category: "Battery", definition: "The number of charge-discharge cycles a battery can perform before its capacity drops to 80% of original. LFP: 3000-5000 cycles." },
    { term: "C-Rate", category: "Battery", definition: "The rate at which a battery is charged or discharged relative to its capacity. 1C means full charge in 1 hour, 2C in 30 minutes." },
    { term: "State of Charge (SoC)", category: "Battery", definition: "The current charge level of a battery expressed as a percentage of its full capacity." },
    { term: "Depth of Discharge (DoD)", category: "Battery", definition: "How much of the battery's capacity is used before recharging. Deeper DoD typically reduces cycle life." },
    { term: "Thermal Runaway", category: "Battery", definition: "A dangerous condition where a battery overheats uncontrollably, potentially causing fire. More common in NMC than LFP chemistries." },
    { term: "BMS", category: "Battery", definition: "Battery Management System. Electronics that monitor and control charging, temperature, and cell balancing to ensure safety and longevity." },
    { term: "Cell-to-Pack", category: "Battery", definition: "A design approach where battery cells are integrated directly into packs without intermediate modules, saving weight and cost." },

    // Chemistry Terms
    { term: "NMC", category: "Chemistry", definition: "Nickel Manganese Cobalt. A lithium-ion cathode chemistry with high energy density but higher cost and fire risk. Used in most EVs." },
    { term: "LFP", category: "Chemistry", definition: "Lithium Iron Phosphate. A safer, longer-lasting lithium-ion chemistry with lower energy density. Preferred for grid storage." },
    { term: "Solid-State", category: "Chemistry", definition: "Next-generation battery technology using solid electrolytes instead of liquid. Promises higher density and safety." },
    { term: "Flow Battery", category: "Chemistry", definition: "A battery where energy is stored in liquid electrolytes in external tanks. Capacity scales by tank size, ideal for long-duration storage." },
    { term: "Sodium-Ion", category: "Chemistry", definition: "Battery chemistry using sodium instead of lithium. Cheaper materials but lower energy density. CATL launched commercial versions in 2023." },

    // Policy Terms
    { term: "IRA", category: "Policy", definition: "Inflation Reduction Act (2022). US legislation providing $369B in climate investments including battery production tax credits." },
    { term: "ITC", category: "Policy", definition: "Investment Tax Credit. A percentage of project cost that can be claimed as a tax credit. 30% for standalone storage under IRA." },
    { term: "PTC", category: "Policy", definition: "Production Tax Credit. A per-unit tax credit for energy produced. $35/kWh for battery cell manufacturing under Section 45X." },
    { term: "RPS", category: "Policy", definition: "Renewable Portfolio Standard. State mandates requiring utilities to source a percentage of electricity from renewables." },
    { term: "FERC", category: "Policy", definition: "Federal Energy Regulatory Commission. US agency that regulates interstate electricity transmission and wholesale markets." },

    // Market Terms
    { term: "PPA", category: "Market", definition: "Power Purchase Agreement. A long-term contract where a buyer agrees to purchase electricity from a generator at a set price." },
    { term: "Merchant", category: "Market", definition: "A project that sells power in wholesale markets without a long-term contract, taking on price risk for potentially higher returns." },
    { term: "Arbitrage", category: "Market", definition: "Buying electricity when cheap (low demand) and selling when expensive (high demand). A key revenue stream for battery storage." },
    { term: "Capacity Payment", category: "Market", definition: "Payment for having generation capacity available, regardless of actual energy delivered. Helps fund peaker plants and storage." },

    // V2G Terms (Phase 3 Sprint 2 addition)
    { term: "V2G", category: "V2G", definition: "Vehicle-to-Grid. Technology allowing EVs to discharge stored energy back to the power grid, providing services like frequency regulation and peak shaving." },
    { term: "V2H", category: "V2G", definition: "Vehicle-to-Home. Using an EV battery to power a home directly, typically during outages or peak pricing periods. Simpler than V2G as it doesn't require grid interconnection." },
    { term: "V2L", category: "V2G", definition: "Vehicle-to-Load. Powering devices directly from an EV via built-in outlets (1.5-3.6 kW). Available on Hyundai IONIQ 5, Kia EV6, and others." },
    { term: "Bidirectional Charging", category: "V2G", definition: "Charging technology that allows power to flow both into and out of an EV battery. Required for V2G, V2H, and V2L functionality." },
    { term: "CHAdeMO", category: "V2G", definition: "Japanese DC fast charging standard that supports bidirectional power flow. Used by Nissan LEAF for V2G. Being phased out in favor of CCS in many markets." },
    { term: "CCS", category: "V2G", definition: "Combined Charging System. The dominant DC fast charging standard in North America and Europe. V2G capability added in CCS 2.0 specification." },
    { term: "ISO 15118", category: "V2G", definition: "International standard for EV-grid communication enabling Plug & Charge authentication and bidirectional power transfer negotiation." },
    { term: "Peak Shaving", category: "V2G", definition: "Reducing electricity costs by discharging an EV during expensive peak hours and recharging during cheaper off-peak times." },
];

const categories = ["All", ...Array.from(new Set(glossaryTerms.map(t => t.category)))];

export default function GlossaryPage() {
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");

    const filteredTerms = glossaryTerms.filter(term => {
        const matchesSearch = term.term.toLowerCase().includes(search.toLowerCase()) ||
            term.definition.toLowerCase().includes(search.toLowerCase());
        const matchesCategory = category === "All" || term.category === category;
        return matchesSearch && matchesCategory;
    }).sort((a, b) => a.term.localeCompare(b.term));

    return (
        <div className="min-h-screen pt-20">
            {/* Hero */}
            <section className="py-12 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm text-sm mb-6">
                            <BookOpen className="w-4 h-4" />
                            Reference
                        </div>
                        <h1 className="text-4xl sm:text-5xl font-bold mb-4">Glossary</h1>
                        <p className="text-xl text-white/80 max-w-2xl">
                            Key terms and concepts in battery storage and grid systems.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Search & Filter */}
            <section className="py-8 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-700 sticky top-16 z-10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col sm:flex-row gap-4">
                        {/* Search */}
                        <div className="relative flex-1">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                            <input
                                type="text"
                                placeholder="Search terms..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-blue-500 outline-none"
                                aria-label="Search glossary"
                            />
                        </div>

                        {/* Category Filter */}
                        <div className="flex gap-2 overflow-x-auto pb-2 sm:pb-0">
                            {categories.map(cat => (
                                <button
                                    key={cat}
                                    onClick={() => setCategory(cat)}
                                    className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${category === cat
                                        ? "bg-blue-500 text-white"
                                        : "bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700"
                                        }`}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Terms */}
            <section className="py-8 bg-slate-50 dark:bg-slate-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-sm text-slate-500 mb-4">
                        Showing {filteredTerms.length} of {glossaryTerms.length} terms
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                        {filteredTerms.map((item, i) => (
                            <motion.div
                                key={item.term}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: Math.min(i * 0.02, 0.3) }}
                                className="bg-white dark:bg-slate-900 rounded-xl p-5 border border-slate-200 dark:border-slate-700"
                            >
                                <div className="flex items-start justify-between gap-2 mb-2">
                                    <h3 className="font-bold text-lg">{item.term}</h3>
                                    <span className="text-xs px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded text-slate-600 dark:text-slate-400">
                                        {item.category}
                                    </span>
                                </div>
                                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                                    {item.definition}
                                </p>
                            </motion.div>
                        ))}
                    </div>

                    {filteredTerms.length === 0 && (
                        <div className="text-center py-12 text-slate-500">
                            No terms found matching "{search}"
                        </div>
                    )}
                </div>
            </section>

            {/* Contribute */}
            <section className="py-12 bg-white dark:bg-slate-900">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-xl font-bold mb-2">Missing a term?</h2>
                    <p className="text-slate-600 dark:text-slate-400 mb-4">
                        This glossary is continuously updated. If you'd like to suggest a term,
                        please reach out through the feedback system.
                    </p>
                </div>
            </section>
        </div>
    );
}
