"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Zap, Sun, Wind, Battery, AlertTriangle, CheckCircle, Map, HelpCircle } from "lucide-react";
import DuckCurve from "@/components/DuckCurve";
import InfrastructureGuide from "@/components/InfrastructureGuide";
import ModuleQuiz from "@/components/ModuleQuiz";

const gridQuestions = [
    {
        question: "What happens if power demand exceeds supply on the grid?",
        options: ["Nothing, the grid adjusts automatically", "Frequency drops, potentially causing blackouts", "Electricity prices go up immediately", "Solar panels produce more power"],
        correct: 1,
        explanation: "When demand exceeds supply, grid frequency drops below 60 Hz. If it drops too far, automatic systems disconnect loads (rolling blackouts) to prevent total grid collapse."
    },
    {
        question: "Why is the 'Duck Curve' a problem for grid operators?",
        options: ["Too much demand at night", "Rapid ramp-up needed when solar drops", "Wind is too unpredictable", "Nuclear plants produce too much"],
        correct: 1,
        explanation: "The 'neck' of the duck represents the evening ramp: solar drops as demand spikes. Grid operators must ramp up 14+ GW of power in just 3 hours—faster than traditional plants can safely do."
    },
    {
        question: "What does 'curtailment' mean in the context of renewables?",
        options: ["Charging batteries", "Intentionally reducing renewable output", "Increasing wind production", "Adding more solar panels"],
        correct: 1,
        explanation: "Curtailment is when grid operators tell renewable generators to reduce output because there's more supply than demand. This wastes clean energy unless storage is available."
    },
    {
        question: "Traditional baseload plants (coal, nuclear) are designed to:",
        options: ["Run only at night", "Start and stop quickly like gas", "Operate continuously at steady output", "Respond to second-by-second changes"],
        correct: 2,
        explanation: "Baseload plants are designed to run 24/7 at steady output. They're efficient at constant power but can't quickly ramp up/down, making them poorly suited for variable renewable grids."
    },
    {
        question: "How can batteries 'flatten the duck'?",
        options: ["By generating more solar", "Charge during solar surplus, discharge during evening peak", "By reducing demand", "By slowing down wind turbines"],
        correct: 1,
        explanation: "Batteries store excess solar during the day (filling the belly) and release it in the evening (flattening the neck), smoothing out the supply/demand curve."
    },
];

export default function GridChallengePage() {
    return (
        <div className="min-h-screen pt-20">
            {/* Hero */}
            <section className="py-16 bg-gradient-to-br from-yellow-500 via-orange-500 to-red-500">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center text-white"
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm text-sm mb-6">
                            <Zap className="w-4 h-4" aria-hidden="true" />
                            Module 1: Foundation
                        </div>
                        <h1 className="text-4xl sm:text-5xl font-bold mb-4">
                            The Grid Challenge
                        </h1>
                        <p className="text-xl text-white/80 max-w-2xl mx-auto">
                            Understanding why traditional power grids struggle with renewable energy—and how we solve it.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* How Traditional Grids Work */}
            <section className="py-16 bg-white dark:bg-slate-900" aria-labelledby="traditional-grids-heading">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 id="traditional-grids-heading" className="text-3xl font-bold mb-8">How Traditional Grids Work</h2>

                        <div className="grid md:grid-cols-2 gap-8 mb-12">
                            <div className="bg-slate-50 dark:bg-slate-800 rounded-2xl p-6">
                                <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                                    <Zap className="w-5 h-5 text-yellow-500" aria-hidden="true" />
                                    The Baseload Model
                                </h3>
                                <p className="text-slate-600 dark:text-slate-400 mb-4">
                                    For over a century, electricity grids have worked on a simple principle:
                                    <strong> generate exactly as much power as people use, exactly when they use it.</strong>
                                </p>
                                <ul className="space-y-3" role="list">
                                    <li className="flex items-start gap-3">
                                        <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" aria-hidden="true" />
                                        <span className="text-sm text-slate-600 dark:text-slate-400">
                                            <strong>Baseload plants</strong> (coal, nuclear) run 24/7 at steady output
                                        </span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" aria-hidden="true" />
                                        <span className="text-sm text-slate-600 dark:text-slate-400">
                                            <strong>Peaker plants</strong> (gas turbines) fire up during high demand
                                        </span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" aria-hidden="true" />
                                        <span className="text-sm text-slate-600 dark:text-slate-400">
                                            <strong>Grid operators</strong> constantly balance supply and demand
                                        </span>
                                    </li>
                                </ul>
                            </div>

                            <div className="bg-slate-50 dark:bg-slate-800 rounded-2xl p-6">
                                <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                                    <AlertTriangle className="w-5 h-5 text-red-500" aria-hidden="true" />
                                    The 60Hz Rule
                                </h3>
                                <p className="text-slate-600 dark:text-slate-400 mb-4">
                                    The grid operates at exactly <strong>60 Hz</strong> (50 Hz in Europe).
                                    This frequency must stay stable, or bad things happen:
                                </p>
                                <div className="bg-red-50 dark:bg-red-900/20 rounded-xl p-4" role="alert">
                                    <ul className="space-y-2 text-sm" role="list">
                                        <li className="flex items-center gap-2">
                                            <span className="w-2 h-2 rounded-full bg-red-500" aria-hidden="true"></span>
                                            <span className="text-red-700 dark:text-red-300">If frequency drops: Motors slow down, lights dim</span>
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <span className="w-2 h-2 rounded-full bg-red-500" aria-hidden="true"></span>
                                            <span className="text-red-700 dark:text-red-300">Below 59.5 Hz: Automatic load shedding (blackouts)</span>
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <span className="w-2 h-2 rounded-full bg-red-500" aria-hidden="true"></span>
                                            <span className="text-red-700 dark:text-red-300">Below 59 Hz: Generators trip offline → cascading failure</span>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Why Renewables Break the Model */}
            <section className="py-16 bg-slate-50 dark:bg-slate-800" aria-labelledby="renewables-challenge-heading">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 id="renewables-challenge-heading" className="text-3xl font-bold mb-4">Why Renewables Break This Model</h2>
                        <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 max-w-3xl">
                            The traditional model assumes you can control generation.
                            But you can't control the sun or wind.
                        </p>

                        <div className="grid md:grid-cols-3 gap-6 mb-12">
                            <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-700">
                                <Sun className="w-10 h-10 text-yellow-500 mb-4" aria-hidden="true" />
                                <h3 className="text-lg font-semibold mb-2">Solar's Problem</h3>
                                <p className="text-sm text-slate-600 dark:text-slate-400">
                                    Solar only generates during the day. Peak production at noon,
                                    but peak demand is in the evening when everyone comes home.
                                </p>
                            </div>

                            <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-700">
                                <Wind className="w-10 h-10 text-blue-500 mb-4" aria-hidden="true" />
                                <h3 className="text-lg font-semibold mb-2">Wind's Problem</h3>
                                <p className="text-sm text-slate-600 dark:text-slate-400">
                                    Wind is unpredictable. It often blows strongest at night
                                    when demand is lowest, and can drop suddenly.
                                </p>
                            </div>

                            <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-700">
                                <AlertTriangle className="w-10 h-10 text-orange-500 mb-4" aria-hidden="true" />
                                <h3 className="text-lg font-semibold mb-2">The Mismatch</h3>
                                <p className="text-sm text-slate-600 dark:text-slate-400">
                                    Without storage, excess renewable energy must be curtailed (wasted),
                                    and gas plants must fill the gaps.
                                </p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Duck Curve Section */}
            <section className="py-16 bg-white dark:bg-slate-900" aria-labelledby="duck-curve-heading">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 id="duck-curve-heading" className="text-3xl font-bold mb-4">The Famous "Duck Curve"</h2>
                        <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 max-w-3xl">
                            California's grid operators discovered this pattern—shaped like a duck—that shows
                            why solar creates a problem. Drag the slider to see how it changes throughout the day.
                        </p>

                        <DuckCurve />

                        <div className="mt-8 grid md:grid-cols-2 gap-6">
                            <div className="bg-yellow-50 dark:bg-yellow-900/20 rounded-xl p-6 border border-yellow-200 dark:border-yellow-800">
                                <h4 className="font-semibold text-yellow-800 dark:text-yellow-200 mb-2">
                                    The Belly (Midday)
                                </h4>
                                <p className="text-sm text-yellow-700 dark:text-yellow-300">
                                    Solar floods the grid, pushing net demand negative.
                                    Traditional plants must ramp down or excess power is wasted.
                                </p>
                            </div>
                            <div className="bg-red-50 dark:bg-red-900/20 rounded-xl p-6 border border-red-200 dark:border-red-800">
                                <h4 className="font-semibold text-red-800 dark:text-red-200 mb-2">
                                    The Neck (Evening)
                                </h4>
                                <p className="text-sm text-red-700 dark:text-red-300">
                                    Sun sets, solar drops, but demand spikes as people come home.
                                    Grid must ramp up 14,000 MW in 3 hours—a massive challenge.
                                </p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Infrastructure Guide (NEW - Infrastructure Engineer) */}
            <section className="py-16 bg-slate-50 dark:bg-slate-800" aria-labelledby="infrastructure-heading">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <div className="flex items-center gap-3 mb-4">
                            <Map className="w-8 h-8 text-slate-600 dark:text-slate-400" aria-hidden="true" />
                            <h2 id="infrastructure-heading" className="text-3xl font-bold">Project Development</h2>
                        </div>
                        <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 max-w-3xl">
                            Building grid-scale storage is more than just buying batteries.
                            Learn about interconnection queues, market structures, and revenue models.
                        </p>

                        <InfrastructureGuide />
                    </motion.div>
                </div>
            </section>

            {/* Quiz Section (NEW - Growth Lead) */}
            <section className="py-16 bg-white dark:bg-slate-900" aria-labelledby="quiz-heading">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <div className="flex items-center gap-3 mb-4">
                            <HelpCircle className="w-8 h-8 text-purple-500" aria-hidden="true" />
                            <h2 id="quiz-heading" className="text-3xl font-bold">Test Your Knowledge</h2>
                        </div>
                        <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 max-w-3xl">
                            Check your understanding of grid fundamentals before moving on.
                        </p>

                        <ModuleQuiz questions={gridQuestions} moduleName="Grid Challenge" />
                    </motion.div>
                </div>
            </section>

            {/* The Solution */}
            <section className="py-16 bg-gradient-to-r from-emerald-500 to-teal-500">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <Battery className="w-16 h-16 mx-auto mb-6" aria-hidden="true" />
                        <h2 className="text-3xl font-bold mb-4">The Solution: Battery Storage</h2>
                        <p className="text-xl text-white/80 max-w-2xl mx-auto mb-8">
                            Batteries charge during the solar surplus (the belly) and discharge during
                            the evening ramp (the neck). They flatten the duck.
                        </p>
                        <Link
                            href="/battery-solutions"
                            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-emerald-600 font-semibold rounded-xl hover:bg-slate-100 transition-colors"
                        >
                            Explore Battery Technologies
                            <ArrowRight className="w-5 h-5" aria-hidden="true" />
                        </Link>
                    </motion.div>
                </div>
            </section>
        </div>
    );
}
