"use client";

import { motion } from "framer-motion";
import { ArrowRight, Map, Clock, DollarSign, Zap, FileText, AlertTriangle, CheckCircle } from "lucide-react";
import Link from "next/link";

const interconnectionSteps = [
    { step: 1, title: "Application", duration: "1-3 months", desc: "Submit interconnection request to grid operator (ISO/RTO)" },
    { step: 2, title: "Queue Position", duration: "1-5 years", desc: "Wait in interconnection queue (currently 2,000+ GW backlog nationally)" },
    { step: 3, title: "Studies", duration: "6-18 months", desc: "Feasibility, system impact, and facilities studies" },
    { step: 4, title: "Upgrades", duration: "12-36 months", desc: "Pay for and build any required grid upgrades" },
    { step: 5, title: "Agreement", duration: "3-6 months", desc: "Negotiate and sign interconnection agreement" },
    { step: 6, title: "Construction", duration: "12-24 months", desc: "Build the project and connect to the grid" },
];

const marketTypes = [
    {
        name: "Energy Market",
        desc: "Buy/sell electricity at wholesale prices",
        batteryRole: "Arbitrage: charge when cheap ($20/MWh), discharge when expensive ($100+/MWh)",
        revenue: "30-50%",
        icon: Zap,
    },
    {
        name: "Capacity Market",
        desc: "Get paid for available capacity, even if not used",
        batteryRole: "Commit to be available during peak demand periods",
        revenue: "20-40%",
        icon: DollarSign,
    },
    {
        name: "Ancillary Services",
        desc: "Frequency regulation, spinning reserves, voltage support",
        batteryRole: "Fastest response wins—batteries excel here (140ms vs 10 min for gas)",
        revenue: "20-40%",
        icon: Clock,
    },
    {
        name: "Bilateral Contracts (PPA)",
        desc: "Direct agreement with energy buyer",
        batteryRole: "Guaranteed revenue stream reduces financing risk",
        revenue: "Variable",
        icon: FileText,
    },
];

export default function InfrastructureGuide() {
    return (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden">
            {/* Header */}
            <div className="bg-gradient-to-r from-slate-700 to-slate-900 p-6 text-white">
                <div className="flex items-center gap-3 mb-2">
                    <Map className="w-6 h-6" />
                    <h3 className="text-xl font-bold">Behind the Scenes: Project Development</h3>
                </div>
                <p className="text-slate-300 text-sm">
                    What it actually takes to build a grid-scale battery project
                </p>
            </div>

            {/* Interconnection Queue */}
            <div className="p-6 border-b border-slate-200 dark:border-slate-700">
                <h4 className="font-semibold text-lg mb-4">The Interconnection Queue Challenge</h4>

                <div className="bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-4 mb-6 border border-yellow-200 dark:border-yellow-800">
                    <div className="flex items-start gap-3">
                        <AlertTriangle className="w-5 h-5 text-yellow-500 flex-shrink-0 mt-0.5" />
                        <div>
                            <h5 className="font-semibold text-yellow-800 dark:text-yellow-200">Current Bottleneck</h5>
                            <p className="text-sm text-yellow-700 dark:text-yellow-300">
                                As of 2024, there are 2,600+ GW of projects waiting in US interconnection queues—
                                more than double the current installed capacity. Average wait time: 5 years.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="space-y-3">
                    {interconnectionSteps.map((step, i) => (
                        <motion.div
                            key={step.step}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="flex items-start gap-4"
                        >
                            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 font-bold text-sm">
                                {step.step}
                            </div>
                            <div className="flex-1">
                                <div className="flex items-center gap-2">
                                    <h5 className="font-medium">{step.title}</h5>
                                    <span className="text-xs px-2 py-0.5 bg-slate-100 dark:bg-slate-800 rounded text-slate-600 dark:text-slate-400">
                                        {step.duration}
                                    </span>
                                </div>
                                <p className="text-sm text-slate-600 dark:text-slate-400">{step.desc}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <p className="text-xs text-slate-500 mt-4">
                    Source: Lawrence Berkeley National Laboratory Queued Up Report 2024
                </p>
            </div>

            {/* Revenue Stacking */}
            <div className="p-6">
                <h4 className="font-semibold text-lg mb-4">Revenue Stacking: How Batteries Make Money</h4>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-6">
                    Grid batteries earn revenue from multiple markets simultaneously—this is called "revenue stacking."
                </p>

                <div className="grid md:grid-cols-2 gap-4">
                    {marketTypes.map((market, i) => (
                        <div key={market.name} className="bg-slate-50 dark:bg-slate-800 rounded-xl p-4">
                            <div className="flex items-center gap-2 mb-2">
                                <market.icon className="w-5 h-5 text-blue-500" />
                                <h5 className="font-semibold">{market.name}</h5>
                            </div>
                            <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">{market.desc}</p>
                            <p className="text-xs text-blue-600 dark:text-blue-400 mb-1">{market.batteryRole}</p>
                            <span className="text-xs px-2 py-0.5 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 rounded">
                                ~{market.revenue} of revenue
                            </span>
                        </div>
                    ))}
                </div>

                <div className="mt-6 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
                    <div className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                        <div>
                            <h5 className="font-semibold text-green-800 dark:text-green-200">Key Insight</h5>
                            <p className="text-sm text-green-700 dark:text-green-300">
                                Unlike solar or wind, batteries can participate in ALL these markets simultaneously,
                                making them more economically flexible. A 4-hour battery might do arbitrage during peak
                                hours while providing frequency regulation the rest of the day.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* CTA */}
            <div className="p-6 bg-slate-50 dark:bg-slate-800 border-t border-slate-200 dark:border-slate-700">
                <div className="flex items-center justify-between">
                    <div>
                        <h5 className="font-semibold">See an Example</h5>
                        <p className="text-sm text-slate-600 dark:text-slate-400">
                            South Australia's Big Battery navigated all these challenges.
                        </p>
                    </div>
                    <Link
                        href="/case-studies/south-australia"
                        className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-sm font-medium"
                    >
                        Read Case Study
                        <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>
            </div>
        </div>
    );
}
