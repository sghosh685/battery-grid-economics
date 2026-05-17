"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Scale, FileText, Globe, DollarSign, ArrowRight, ExternalLink } from "lucide-react";

const policies = [
    {
        name: "Inflation Reduction Act (IRA)",
        region: "🇺🇸 United States",
        year: "2022",
        type: "Federal",
        description: "Largest climate investment in US history. $369B for clean energy including major battery incentives.",
        keyProvisions: [
            { code: "Section 45X", desc: "Production tax credits for battery components ($35/kWh for cells)" },
            { code: "Section 48", desc: "Investment tax credits for standalone storage (30% ITC)" },
            { code: "Section 48E", desc: "Clean electricity ITC for generation projects" },
        ],
        impact: "Expected to add 100+ GW of battery storage by 2030",
        source: "https://www.energy.gov/articles/inflation-reduction-act-2022"
    },
    {
        name: "California Storage Mandate (AB 2514)",
        region: "🇺🇸 California",
        year: "2010, expanded 2020",
        type: "State",
        description: "Pioneering state-level mandate requiring utilities to procure energy storage.",
        keyProvisions: [
            { code: "Original Target", desc: "1,325 MW by 2020 (exceeded)" },
            { code: "New Target", desc: "11.5 GW by 2027 (in progress)" },
            { code: "Long Duration", desc: "1,000 MW of 8+ hour storage required" },
        ],
        impact: "California now has 10+ GW of grid storage, most in the world",
        source: "https://www.cpuc.ca.gov/industries-and-topics/electrical-energy/energy-storage"
    },
    {
        name: "EU Battery Regulation",
        region: "🇪🇺 European Union",
        year: "2023",
        type: "Regional",
        description: "Comprehensive lifecycle regulation covering sustainability, safety, and recycling.",
        keyProvisions: [
            { code: "Carbon Footprint", desc: "Mandatory disclosure by 2024, limits by 2027" },
            { code: "Recycled Content", desc: "Minimum recycled material mandates (12% cobalt, 4% lithium by 2030)" },
            { code: "Due Diligence", desc: "Supply chain ethics requirements" },
        ],
        impact: "Sets global standard for sustainable battery production",
        source: "https://environment.ec.europa.eu/topics/waste-and-recycling/batteries_en"
    },
    {
        name: "Hornsdale Emergency License",
        region: "🇦🇺 South Australia",
        year: "2017",
        type: "State/Emergency",
        description: "Fast-tracked approval for world's largest battery after statewide blackout.",
        keyProvisions: [
            { code: "100-Day Build", desc: "Expedited permitting for 100MW/129MWh system" },
            { code: "FCAS Market", desc: "Enabled battery participation in frequency services" },
            { code: "Grid Code Update", desc: "Changed standards to allow battery response" },
        ],
        impact: "Proved regulatory flexibility enables innovation",
        source: "https://hornsdalepowerreserve.com.au/"
    },
];

const frameworks = [
    { name: "FERC Order 841", desc: "Enables storage participation in wholesale markets", region: "US" },
    { name: "FERC Order 2222", desc: "Allows distributed resources to aggregate and compete", region: "US" },
    { name: "Net Metering", desc: "Credits homeowners for solar exports (varies by state)", region: "US States" },
    { name: "Time-of-Use Rates", desc: "Prices electricity by demand period, incentivizing storage", region: "Global" },
    { name: "Capacity Markets", desc: "Pays for available capacity, not just energy delivered", region: "PJM, ISO-NE" },
    { name: "Ancillary Services", desc: "Markets for frequency regulation, reserves, voltage support", region: "Global" },
];

export default function PolicyPage() {
    return (
        <div className="min-h-screen pt-20">
            {/* Hero */}
            <section className="py-16 bg-gradient-to-br from-slate-700 via-slate-800 to-slate-900 text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm text-sm mb-6">
                            <Scale className="w-4 h-4" />
                            Policy & Regulation
                        </div>
                        <h1 className="text-4xl sm:text-5xl font-bold mb-4">
                            Policy Landscape
                        </h1>
                        <p className="text-xl text-white/80 max-w-2xl">
                            Understanding the regulations, incentives, and market structures that shape
                            the energy storage industry.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Why Policy Matters */}
            <section className="py-12 bg-white dark:bg-slate-900">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-2xl font-bold mb-6">Why Policy Matters</h2>
                    <div className="grid md:grid-cols-3 gap-6">
                        {[
                            { icon: DollarSign, title: "Incentives", desc: "Tax credits can cover 30-50% of project costs" },
                            { icon: FileText, title: "Market Access", desc: "Rules determine if batteries can compete with gas" },
                            { icon: Globe, title: "Standards", desc: "Safety and sustainability requirements shape industry" },
                        ].map((item, i) => (
                            <div key={i} className="bg-slate-50 dark:bg-slate-800 rounded-xl p-6">
                                <item.icon className="w-8 h-8 text-blue-500 mb-3" />
                                <h3 className="font-semibold mb-2">{item.title}</h3>
                                <p className="text-sm text-slate-600 dark:text-slate-400">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Key Policies */}
            <section className="py-12 bg-slate-50 dark:bg-slate-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-2xl font-bold mb-8">Key Policy Examples</h2>
                    <div className="space-y-6">
                        {policies.map((policy, i) => (
                            <motion.div
                                key={policy.name}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="bg-white dark:bg-slate-900 rounded-xl p-6 border border-slate-200 dark:border-slate-700"
                            >
                                <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                                    <div>
                                        <div className="flex items-center gap-2 text-sm text-slate-500 mb-1">
                                            <span>{policy.region}</span>
                                            <span>•</span>
                                            <span>{policy.year}</span>
                                            <span className="px-2 py-0.5 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded text-xs">
                                                {policy.type}
                                            </span>
                                        </div>
                                        <h3 className="text-xl font-bold">{policy.name}</h3>
                                    </div>
                                    <a
                                        href={policy.source}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-1 text-sm text-blue-600 hover:underline"
                                    >
                                        Source <ExternalLink className="w-3 h-3" />
                                    </a>
                                </div>

                                <p className="text-slate-600 dark:text-slate-400 mb-4">{policy.description}</p>

                                <div className="grid md:grid-cols-2 gap-4 mb-4">
                                    <div>
                                        <h4 className="text-sm font-semibold mb-2">Key Provisions</h4>
                                        <ul className="space-y-2">
                                            {policy.keyProvisions.map((p, j) => (
                                                <li key={j} className="text-sm">
                                                    <span className="font-mono text-xs bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded mr-2">
                                                        {p.code}
                                                    </span>
                                                    <span className="text-slate-600 dark:text-slate-400">{p.desc}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                    <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4">
                                        <h4 className="text-sm font-semibold text-green-800 dark:text-green-200 mb-1">Impact</h4>
                                        <p className="text-sm text-green-700 dark:text-green-300">{policy.impact}</p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Regulatory Frameworks */}
            <section className="py-12 bg-white dark:bg-slate-900">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-2xl font-bold mb-6">Market & Regulatory Frameworks</h2>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {frameworks.map((f, i) => (
                            <div key={i} className="bg-slate-50 dark:bg-slate-800 rounded-xl p-4">
                                <div className="flex items-center justify-between mb-2">
                                    <h4 className="font-semibold">{f.name}</h4>
                                    <span className="text-xs text-slate-500">{f.region}</span>
                                </div>
                                <p className="text-sm text-slate-600 dark:text-slate-400">{f.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-12 bg-blue-600">
                <div className="max-w-4xl mx-auto px-4 text-center text-white">
                    <h2 className="text-2xl font-bold mb-4">See Policy in Action</h2>
                    <p className="mb-6 text-white/80">
                        The IRA and California mandates have accelerated battery deployment.
                        See how storage works in our simulator.
                    </p>
                    <Link
                        href="/simulator"
                        className="inline-flex items-center gap-2 px-6 py-3 bg-white text-blue-600 font-semibold rounded-xl hover:bg-slate-100 transition-colors"
                    >
                        Try the Grid Simulator
                        <ArrowRight className="w-5 h-5" />
                    </Link>
                </div>
            </section>
        </div>
    );
}
