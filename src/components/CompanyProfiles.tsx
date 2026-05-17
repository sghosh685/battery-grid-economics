"use client";

import { motion } from "framer-motion";
import { Building2, TrendingUp, Battery, Zap, DollarSign, Globe, ExternalLink } from "lucide-react";

interface Company {
    name: string;
    ticker?: string;
    focus: string;
    headquarters: string;
    founded: number;
    marketCap?: string;
    technology: string;
    highlights: string[];
    website: string;
}

const companies: Company[] = [
    {
        name: "Tesla Energy",
        ticker: "TSLA",
        focus: "Grid-scale & residential storage",
        headquarters: "Austin, TX",
        founded: 2003,
        marketCap: "$750B+",
        technology: "Megapack, Powerwall (Li-ion)",
        highlights: [
            "Built Hornsdale Power Reserve in 100 days",
            "Megapack factory in Lathrop, CA (40 GWh/year)",
            "Largest US energy storage installer",
        ],
        website: "tesla.com/energy",
    },
    {
        name: "Fluence",
        ticker: "FLNC",
        focus: "Grid-scale software & hardware",
        headquarters: "Arlington, VA",
        founded: 2018,
        marketCap: "$2B",
        technology: "Gridstack, Mosaic AI platform",
        highlights: [
            "Siemens + AES joint venture",
            "5.4 GW deployed globally",
            "AI-powered bidding optimization",
        ],
        website: "fluenceenergy.com",
    },
    {
        name: "ESS Inc.",
        ticker: "GWH",
        focus: "Long-duration iron flow batteries",
        headquarters: "Wilsonville, OR",
        founded: 2011,
        marketCap: "$300M",
        technology: "Iron flow batteries (4-12 hours)",
        highlights: [
            "Non-flammable, 25-year lifespan",
            "Low-cost, abundant iron chemistry",
            "Focus on 4-12 hour duration",
        ],
        website: "essinc.com",
    },
    {
        name: "Form Energy",
        focus: "Multi-day iron-air batteries",
        headquarters: "Somerville, MA",
        founded: 2017,
        technology: "Iron-air batteries (100+ hours)",
        highlights: [
            "$800M+ raised from investors",
            "Building first factory in West Virginia",
            "Target: $20/kWh storage cost",
        ],
        website: "formenergy.com",
    },
    {
        name: "Eos Energy",
        ticker: "EOSE",
        focus: "Zinc-based grid storage",
        headquarters: "Edison, NJ",
        founded: 2008,
        marketCap: "$500M",
        technology: "Zinc-bromine batteries",
        highlights: [
            "Non-flammable aqueous chemistry",
            "3-12 hour duration focus",
            "Manufacturing in Pennsylvania",
        ],
        website: "eose.com",
    },
    {
        name: "CATL",
        focus: "World's largest battery manufacturer",
        headquarters: "Ningde, China",
        founded: 2011,
        marketCap: "$150B+",
        technology: "LFP, NMC, Sodium-ion",
        highlights: [
            "37% global EV battery market share",
            "Major grid storage supplier",
            "Building factories in Europe & US",
        ],
        website: "catl.com",
    },
];

export default function CompanyProfiles() {
    return (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden">
            {/* Header */}
            <div className="bg-gradient-to-r from-slate-700 to-slate-900 p-6 text-white">
                <div className="flex items-center gap-3 mb-2">
                    <Building2 className="w-6 h-6" aria-hidden="true" />
                    <h3 className="text-xl font-bold">Industry Landscape</h3>
                </div>
                <p className="text-white/80 text-sm">
                    Key players in the grid-scale energy storage market
                </p>
            </div>

            <div className="p-6">
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {companies.map((company, i) => (
                        <motion.div
                            key={company.name}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="bg-slate-50 dark:bg-slate-800 rounded-xl p-5 border border-slate-200 dark:border-slate-700 hover:shadow-lg transition-shadow"
                        >
                            <div className="flex items-start justify-between mb-3">
                                <div>
                                    <h4 className="font-bold text-lg">{company.name}</h4>
                                    {company.ticker && (
                                        <span className="text-xs font-mono text-slate-500">{company.ticker}</span>
                                    )}
                                </div>
                                {company.marketCap && (
                                    <span className="text-xs px-2 py-1 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded">
                                        {company.marketCap}
                                    </span>
                                )}
                            </div>

                            <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">{company.focus}</p>

                            <div className="space-y-2 text-xs mb-4">
                                <div className="flex items-center gap-2 text-slate-500">
                                    <Globe className="w-3 h-3" aria-hidden="true" />
                                    {company.headquarters}
                                </div>
                                <div className="flex items-center gap-2 text-slate-500">
                                    <Battery className="w-3 h-3" aria-hidden="true" />
                                    {company.technology}
                                </div>
                            </div>

                            <div className="space-y-1 mb-4">
                                {company.highlights.map((h, j) => (
                                    <div key={j} className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-400">
                                        <Zap className="w-3 h-3 text-yellow-500 flex-shrink-0 mt-0.5" aria-hidden="true" />
                                        {h}
                                    </div>
                                ))}
                            </div>

                            <a
                                href={`https://${company.website}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-1 text-xs text-blue-500 hover:text-blue-600"
                            >
                                <ExternalLink className="w-3 h-3" />
                                {company.website}
                            </a>
                        </motion.div>
                    ))}
                </div>

                <p className="text-xs text-slate-500 mt-6 text-center">
                    Market data approximate as of Jan 2026. Not investment advice.
                </p>
            </div>
        </div>
    );
}
