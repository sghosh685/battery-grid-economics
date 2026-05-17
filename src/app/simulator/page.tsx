"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, BarChart3, Calculator, DollarSign, Globe } from "lucide-react";
import GridSimulator from "@/components/GridSimulator";
import LCOECalculator from "@/components/LCOECalculator";

export default function SimulatorPage() {
    return (
        <div className="min-h-screen pt-20">
            {/* Hero */}
            <section className="py-12 bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-500">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center text-white"
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm text-sm mb-6">
                            <BarChart3 className="w-4 h-4" />
                            ⭐ Star Feature
                        </div>
                        <h1 className="text-4xl sm:text-5xl font-bold mb-4">
                            Grid Simulator
                        </h1>
                        <p className="text-xl text-white/80 max-w-2xl mx-auto">
                            Build your own power grid! Add sources, balance supply and demand, and see the economics in real-time.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Simulator */}
            <section className="py-12 bg-slate-50 dark:bg-slate-900">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <GridSimulator />
                </div>
            </section>

            {/* LCOE Calculator */}
            <section className="py-12 bg-white dark:bg-slate-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center gap-3 mb-6">
                        <DollarSign className="w-8 h-8 text-green-500" />
                        <div>
                            <h2 className="text-2xl font-bold">Economics Calculator</h2>
                            <p className="text-slate-600 dark:text-slate-400">Compare the true cost of different generation sources</p>
                        </div>
                    </div>
                    <LCOECalculator />
                </div>
            </section>

            {/* Case Studies CTA */}
            <section className="py-16 bg-slate-50 dark:bg-slate-900">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-8">
                        <Globe className="w-12 h-12 mx-auto mb-4 text-blue-500" />
                        <h2 className="text-2xl font-bold mb-2">See Real-World Examples</h2>
                        <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                            Learn from actual grid storage projects around the world—what worked, what failed, and why.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-4">
                        <Link
                            href="/case-studies/south-australia"
                            className="bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl p-6 text-white hover:scale-[1.02] transition-transform"
                        >
                            <h3 className="font-bold mb-1">South Australia</h3>
                            <p className="text-white/80 text-sm mb-3">The 100-day battery challenge</p>
                            <span className="text-sm flex items-center gap-1">Read more <ArrowRight className="w-4 h-4" /></span>
                        </Link>
                        <Link
                            href="/case-studies/texas-freeze"
                            className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl p-6 text-white hover:scale-[1.02] transition-transform"
                        >
                            <h3 className="font-bold mb-1">Texas Winter Storm</h3>
                            <p className="text-white/80 text-sm mb-3">What went wrong in 2021</p>
                            <span className="text-sm flex items-center gap-1">Read more <ArrowRight className="w-4 h-4" /></span>
                        </Link>
                        <Link
                            href="/case-studies/california-mandate"
                            className="bg-gradient-to-br from-orange-500 to-red-500 rounded-xl p-6 text-white hover:scale-[1.02] transition-transform"
                        >
                            <h3 className="font-bold mb-1">California Mandate</h3>
                            <p className="text-white/80 text-sm mb-3">11.5 GW storage target</p>
                            <span className="text-sm flex items-center gap-1">Read more <ArrowRight className="w-4 h-4" /></span>
                        </Link>
                    </div>

                    <div className="text-center mt-6">
                        <Link
                            href="/case-studies"
                            className="inline-flex items-center gap-2 text-blue-600 hover:underline font-medium"
                        >
                            View all case studies →
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
