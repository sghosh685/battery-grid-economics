"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Battery, Zap, Shield, Clock, DollarSign, Beaker, Thermometer, HelpCircle } from "lucide-react";
import BatteryChemistryTable from "@/components/BatteryChemistryTable";
import PeriodicTableBattery from "@/components/PeriodicTableBattery";
import DegradationSimulator from "@/components/DegradationSimulator";
import ThermalManagement from "@/components/ThermalManagement";
import ModuleQuiz from "@/components/ModuleQuiz";

const batteryQuestions = [
    {
        question: "Which battery chemistry is safest for grid-scale storage?",
        options: ["NMC (Nickel Manganese Cobalt)", "LFP (Lithium Iron Phosphate)", "Lead-Acid", "Sodium-Ion"],
        correct: 1,
        explanation: "LFP batteries have the lowest thermal runaway risk and don't use cobalt, making them the preferred choice for stationary storage."
    },
    {
        question: "What happens to battery capacity after 2000 charge cycles?",
        options: ["Drops to 0%", "Stays at 100%", "Typically around 80%", "Increases"],
        correct: 2,
        explanation: "Most lithium batteries retain ~80% capacity after their rated cycle life. This is why warranties often guarantee 80% capacity."
    },
    {
        question: "Why do grid batteries need thermal management?",
        options: ["For aesthetics", "High temps accelerate degradation", "Batteries work better cold", "It's not necessary"],
        correct: 1,
        explanation: "Operating above 45°C significantly accelerates degradation. Active cooling keeps cells in the optimal 20-35°C range."
    },
    {
        question: "What role does lithium play in batteries?",
        options: ["Provides physical structure", "Stores electrons directly", "Acts as the charge carrier ion", "Creates heat"],
        correct: 2,
        explanation: "Lithium ions move between the anode and cathode during charging/discharging. Its small size and high electrochemical potential make it ideal."
    },
    {
        question: "Which element is batteries trying to phase OUT due to ethical concerns?",
        options: ["Lithium", "Cobalt", "Iron", "Phosphorus"],
        correct: 1,
        explanation: "Cobalt mining has significant ethical issues (child labor, dangerous conditions). LFP and high-nickel cathodes reduce or eliminate cobalt."
    },
];

export default function BatterySolutionsPage() {
    return (
        <div className="min-h-screen pt-20">
            {/* Hero */}
            <section className="py-16 bg-gradient-to-br from-blue-500 via-cyan-500 to-teal-500">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center text-white"
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm text-sm mb-6">
                            <Battery className="w-4 h-4" />
                            Module 2: Technology
                        </div>
                        <h1 className="text-4xl sm:text-5xl font-bold mb-4">
                            Battery Solutions
                        </h1>
                        <p className="text-xl text-white/80 max-w-2xl mx-auto">
                            Explore the chemistry, thermal management, and economics of battery storage technologies.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Why Batteries Matter */}
            <section className="py-16 bg-white dark:bg-slate-900">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-3xl font-bold mb-8">Why Batteries Are the Key</h2>

                        <div className="grid md:grid-cols-4 gap-6 mb-12">
                            {[
                                { icon: Zap, label: "Grid Stability", desc: "Instant frequency response" },
                                { icon: DollarSign, label: "Economics", desc: "Store cheap, sell expensive" },
                                { icon: Shield, label: "Resilience", desc: "Backup during outages" },
                                { icon: Clock, label: "Time Shifting", desc: "Move solar to evening" },
                            ].map((item, i) => (
                                <div key={i} className="bg-slate-50 dark:bg-slate-800 rounded-xl p-6 text-center">
                                    <item.icon className="w-10 h-10 text-blue-500 mx-auto mb-3" />
                                    <h4 className="font-semibold mb-1">{item.label}</h4>
                                    <p className="text-sm text-slate-600 dark:text-slate-400">{item.desc}</p>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Battery Chemistry Comparison */}
            <section className="py-16 bg-slate-50 dark:bg-slate-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <div className="flex items-center gap-3 mb-4">
                            <Beaker className="w-8 h-8 text-blue-500" />
                            <h2 className="text-3xl font-bold">Battery Chemistry Comparison</h2>
                        </div>
                        <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 max-w-3xl">
                            Different battery chemistries excel in different applications.
                            Click on column headers to sort, and click rows for details.
                        </p>

                        <BatteryChemistryTable />
                    </motion.div>
                </div>
            </section>

            {/* Periodic Table */}
            <section className="py-16 bg-white dark:bg-slate-900">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-3xl font-bold mb-4">The Battery Periodic Table</h2>
                        <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 max-w-3xl">
                            See which elements power different battery technologies.
                            Click on highlighted elements to learn about their role.
                        </p>

                        <PeriodicTableBattery />
                    </motion.div>
                </div>
            </section>

            {/* Thermal Management (NEW - Mechanical Engineer) */}
            <section className="py-16 bg-slate-50 dark:bg-slate-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <div className="flex items-center gap-3 mb-4">
                            <Thermometer className="w-8 h-8 text-red-500" />
                            <h2 className="text-3xl font-bold">Thermal Management</h2>
                        </div>
                        <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 max-w-3xl">
                            Batteries generate heat during charging and discharging. Learn why
                            thermal management is critical for safety and longevity.
                        </p>

                        <ThermalManagement />
                    </motion.div>
                </div>
            </section>

            {/* Degradation Simulator */}
            <section className="py-16 bg-white dark:bg-slate-900">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-3xl font-bold mb-4">Battery Degradation Simulator</h2>
                        <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 max-w-3xl">
                            Ever wonder why your phone battery doesn't last as long after 2 years?
                            Explore how charge cycles, temperature, and charging speed affect battery life.
                        </p>

                        <DegradationSimulator />
                    </motion.div>
                </div>
            </section>

            {/* Quiz Section (NEW - Growth Lead) */}
            <section className="py-16 bg-slate-50 dark:bg-slate-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <div className="flex items-center gap-3 mb-4">
                            <HelpCircle className="w-8 h-8 text-purple-500" />
                            <h2 className="text-3xl font-bold">Test Your Knowledge</h2>
                        </div>
                        <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 max-w-3xl">
                            Check your understanding of battery technology with this quick quiz.
                        </p>

                        <ModuleQuiz questions={batteryQuestions} moduleName="Battery Solutions" />
                    </motion.div>
                </div>
            </section>

            {/* CTA to Simulator */}
            <section className="py-16 bg-gradient-to-r from-emerald-500 to-teal-500">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-3xl font-bold mb-4">See Batteries in Action</h2>
                        <p className="text-xl text-white/80 max-w-2xl mx-auto mb-8">
                            Now that you understand battery technologies, try building a
                            grid with solar and storage in our interactive simulator.
                        </p>
                        <Link
                            href="/simulator"
                            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-emerald-600 font-semibold rounded-xl hover:bg-slate-100 transition-colors"
                        >
                            Launch Grid Simulator
                            <ArrowRight className="w-5 h-5" />
                        </Link>
                    </motion.div>
                </div>
            </section>
        </div>
    );
}
