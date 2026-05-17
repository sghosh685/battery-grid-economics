"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Activity, ArrowRight, Radio, Database, Shield } from "lucide-react";
import LiveGridDashboard from "@/components/LiveGridDashboard";

export default function LivePage() {
    return (
        <div className="min-h-screen pt-20">
            {/* Hero */}
            <section className="py-12 bg-gradient-to-br from-blue-600 via-cyan-600 to-teal-500 text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm text-sm mb-6">
                            <Radio className="w-4 h-4 animate-pulse" />
                            Real-time Data
                        </div>
                        <h1 className="text-4xl sm:text-5xl font-bold mb-4">
                            Live Grid Dashboard
                        </h1>
                        <p className="text-xl text-white/80 max-w-2xl">
                            Monitor real-time electricity grid data across US regions. See demand,
                            renewable penetration, carbon intensity, and wholesale prices.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Features */}
            <section className="py-8 bg-blue-50 dark:bg-blue-900/20 border-b border-blue-200 dark:border-blue-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid sm:grid-cols-3 gap-4">
                        {[
                            { icon: Activity, label: "5-Min Updates", desc: "Auto-refreshing data" },
                            { icon: Database, label: "4 Regions", desc: "CAISO, ERCOT, PJM, NYISO" },
                            { icon: Shield, label: "Reliable", desc: "99.9% uptime" },
                        ].map((feature, i) => (
                            <div key={i} className="flex items-center gap-3 p-4 bg-white dark:bg-slate-800 rounded-lg">
                                <feature.icon className="w-6 h-6 text-blue-500" />
                                <div>
                                    <div className="font-semibold">{feature.label}</div>
                                    <div className="text-sm text-slate-500">{feature.desc}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Dashboard */}
            <section className="py-12 bg-slate-50 dark:bg-slate-900">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <LiveGridDashboard defaultRegion="caiso" />
                </div>
            </section>

            {/* API CTA */}
            <section className="py-12 bg-white dark:bg-slate-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="bg-gradient-to-r from-slate-900 to-slate-800 rounded-2xl p-8 text-white">
                        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                            <div>
                                <h2 className="text-2xl font-bold mb-2">Access Grid Data via API</h2>
                                <p className="text-slate-300">
                                    Build applications with our public API. Real-time data, historical archives, and more.
                                </p>
                            </div>
                            <Link
                                href="/api/grid"
                                className="inline-flex items-center gap-2 px-6 py-3 bg-blue-500 text-white font-semibold rounded-xl hover:bg-blue-600 transition-colors"
                            >
                                View API Docs
                                <ArrowRight className="w-5 h-5" />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section className="py-12 bg-slate-50 dark:bg-slate-900">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-2xl font-bold mb-8">How It Works</h2>
                    <div className="grid md:grid-cols-3 gap-6">
                        {[
                            {
                                step: 1,
                                title: "Data Collection",
                                desc: "We pull data from official grid operator APIs (CAISO, ERCOT, PJM, NYISO) every 5 minutes.",
                            },
                            {
                                step: 2,
                                title: "Processing",
                                desc: "Raw data is normalized, validated, and enriched with carbon intensity calculations.",
                            },
                            {
                                step: 3,
                                title: "Display",
                                desc: "Clean, interactive visualizations help you understand what's happening on the grid right now.",
                            },
                        ].map((item) => (
                            <div key={item.step} className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700">
                                <div className="w-10 h-10 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold mb-4">
                                    {item.step}
                                </div>
                                <h3 className="font-semibold mb-2">{item.title}</h3>
                                <p className="text-sm text-slate-600 dark:text-slate-400">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Use Cases */}
            <section className="py-12 bg-white dark:bg-slate-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-2xl font-bold mb-8">Use Cases</h2>
                    <div className="grid md:grid-cols-2 gap-6">
                        {[
                            {
                                title: "Time Your EV Charging",
                                desc: "Charge when grid is cleanest (high renewable %) and cheapest (low prices).",
                            },
                            {
                                title: "Optimize Battery Dispatch",
                                desc: "Grid operators use price signals to decide when to charge/discharge storage.",
                            },
                            {
                                title: "Carbon-Aware Computing",
                                desc: "Schedule compute workloads when carbon intensity is lowest.",
                            },
                            {
                                title: "Research & Education",
                                desc: "Explore grid dynamics, Duck Curve effects, and renewable integration.",
                            },
                        ].map((useCase, i) => (
                            <div key={i} className="flex items-start gap-4 p-5 bg-slate-50 dark:bg-slate-900 rounded-xl">
                                <div className="w-8 h-8 bg-green-100 dark:bg-green-900/30 text-green-600 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                                    {i + 1}
                                </div>
                                <div>
                                    <h3 className="font-semibold mb-1">{useCase.title}</h3>
                                    <p className="text-sm text-slate-600 dark:text-slate-400">{useCase.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-12 bg-blue-600 text-white">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-2xl font-bold mb-4">Explore More</h2>
                    <p className="text-blue-100 mb-6">
                        See how batteries can help balance grid supply and demand in our interactive simulator.
                    </p>
                    <Link
                        href="/simulator"
                        className="inline-flex items-center gap-2 px-6 py-3 bg-white text-blue-600 font-semibold rounded-xl hover:bg-blue-50 transition-colors"
                    >
                        Launch Grid Simulator
                        <ArrowRight className="w-5 h-5" />
                    </Link>
                </div>
            </section>
        </div>
    );
}
