"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, ArrowLeft, MapPin, Battery, Zap, TrendingUp, Calendar, DollarSign, CheckCircle, MessageSquare } from "lucide-react";
import { CaseStudyPDFSection } from "@/components/PDFDownloadButton";

const discussionQuestions = [
    "Why was South Australia's grid particularly vulnerable to the 2016 blackout? What role did geography play?",
    "Elon Musk offered a 100-day deadline or free installation. How did this public bet help accelerate deployment?",
    "The battery responds in 140 milliseconds vs. seconds for gas. What grid services benefit most from this speed?",
    "The project paid for itself in under 3 years. What revenue streams make grid batteries profitable?",
    "South Australia now has 70%+ renewable energy. What lessons from Hornsdale apply to other high-renewable grids?",
];

const timelineEvents = [
    {
        year: "2016",
        title: "The Crisis",
        description: "A severe storm caused a state-wide blackout affecting 1.7 million people. South Australia's grid, heavily reliant on wind, couldn't handle the sudden loss of transmission lines.",
        icon: "⚡",
        type: "problem"
    },
    {
        year: "2017",
        title: "Elon's Bet",
        description: "Elon Musk bet he could build the world's largest battery in 100 days or it would be free. Tesla won the contract and delivered in 60 days.",
        icon: "🔋",
        type: "solution"
    },
    {
        year: "Dec 2017",
        title: "Hornsdale Goes Live",
        description: "The 100 MW / 129 MWh Hornsdale Power Reserve began operations. It was instantly the world's largest lithium-ion battery.",
        icon: "🚀",
        type: "milestone"
    },
    {
        year: "2019",
        title: "Proving Its Worth",
        description: "The battery saved consumers $116 million AUD in the first two years by providing grid stability and reducing price spikes.",
        icon: "💰",
        type: "success"
    },
    {
        year: "2020",
        title: "Expansion",
        description: "Capacity expanded to 150 MW / 193.5 MWh, making it even more capable of stabilizing the grid.",
        icon: "📈",
        type: "milestone"
    },
    {
        year: "2024",
        title: "Legacy",
        description: "The 'Big Battery' proved the viability of grid-scale storage worldwide. South Australia now has 70%+ renewable energy.",
        icon: "🌍",
        type: "success"
    },
];

const keyStats = [
    { label: "Capacity", value: "150 MW", sublabel: "Power output" },
    { label: "Storage", value: "193.5 MWh", sublabel: "Energy stored" },
    { label: "Response", value: "0.14 sec", sublabel: "Faster than gas" },
    { label: "Savings", value: "$150M+", sublabel: "Consumer savings" },
];

export default function SouthAustraliaCaseStudy() {
    return (
        <div className="min-h-screen pt-20">
            {/* Hero */}
            <section className="py-16 bg-gradient-to-br from-purple-600 via-pink-500 to-rose-500 text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <Link
                            href="/simulator"
                            className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-6 transition-colors"
                        >
                            <ArrowLeft className="w-4 h-4" />
                            Back to Simulator
                        </Link>

                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm text-sm mb-6 ml-4">
                            <MapPin className="w-4 h-4" />
                            Case Study
                        </div>

                        <h1 className="text-4xl sm:text-5xl font-bold mb-4">
                            South Australia's "Big Battery"
                        </h1>
                        <p className="text-xl text-white/80 max-w-2xl">
                            How a Twitter bet and a blackout crisis led to the world's most influential
                            grid-scale battery project—and changed the energy industry forever.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* TL;DR Summary (Educator/UX Researcher requirement) */}
            <section className="py-8 bg-blue-50 dark:bg-blue-900/20">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="bg-white dark:bg-slate-900 rounded-xl p-6 border-2 border-blue-200 dark:border-blue-800 shadow-lg">
                        <div className="flex items-start gap-4">
                            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/50 rounded-lg flex items-center justify-center flex-shrink-0">
                                <span className="text-2xl">📋</span>
                            </div>
                            <div>
                                <h2 className="text-lg font-bold text-blue-800 dark:text-blue-200 mb-2">TL;DR — Key Takeaways</h2>
                                <ul className="space-y-1 text-sm text-slate-700 dark:text-slate-300">
                                    <li>• <strong>150 MW / 193.5 MWh</strong> — World's most influential grid battery</li>
                                    <li>• <strong>60 days</strong> — Built faster than the 100-day deadline</li>
                                    <li>• <strong>$150M+ saved</strong> — Paid for itself in under 3 years</li>
                                    <li>• <strong>0.14 seconds</strong> — Response time (100x faster than gas)</li>
                                    <li>• <strong>70%+ renewables</strong> — South Australia now leads the world</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Key Stats */}
            <section className="py-12 bg-white dark:bg-slate-900">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {keyStats.map((stat, i) => (
                            <motion.div
                                key={stat.label}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className="bg-slate-50 dark:bg-slate-800 rounded-xl p-6 text-center"
                            >
                                <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-1">
                                    {stat.value}
                                </div>
                                <div className="font-medium text-slate-900 dark:text-white">{stat.label}</div>
                                <div className="text-sm text-slate-500">{stat.sublabel}</div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* The Story */}
            <section className="py-16 bg-slate-50 dark:bg-slate-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-3xl font-bold mb-8 text-center">The Story</h2>

                        {/* Timeline */}
                        <div className="relative">
                            {/* Vertical line */}
                            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-slate-300 dark:bg-slate-600 hidden md:block" />

                            <div className="space-y-8">
                                {timelineEvents.map((event, i) => (
                                    <motion.div
                                        key={event.year}
                                        initial={{ opacity: 0, x: -20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: i * 0.1 }}
                                        className="flex gap-4 md:gap-8"
                                    >
                                        {/* Year marker */}
                                        <div className="flex-shrink-0 relative">
                                            <div className={`w-16 h-16 rounded-xl flex items-center justify-center text-2xl ${event.type === "problem" ? "bg-red-100 dark:bg-red-900/30" :
                                                event.type === "solution" ? "bg-blue-100 dark:bg-blue-900/30" :
                                                    event.type === "milestone" ? "bg-purple-100 dark:bg-purple-900/30" :
                                                        "bg-green-100 dark:bg-green-900/30"
                                                }`}>
                                                {event.icon}
                                            </div>
                                        </div>

                                        {/* Content */}
                                        <div className="flex-1 bg-white dark:bg-slate-900 rounded-xl p-6 border border-slate-200 dark:border-slate-700">
                                            <div className="flex items-center gap-3 mb-2">
                                                <span className={`px-3 py-1 rounded-full text-xs font-medium ${event.type === "problem" ? "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300" :
                                                    event.type === "solution" ? "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300" :
                                                        event.type === "milestone" ? "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300" :
                                                            "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300"
                                                    }`}>
                                                    {event.year}
                                                </span>
                                                <h3 className="text-lg font-semibold">{event.title}</h3>
                                            </div>
                                            <p className="text-slate-600 dark:text-slate-400">{event.description}</p>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Why It Matters */}
            <section className="py-16 bg-white dark:bg-slate-900">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-3xl font-bold mb-8">Why Hornsdale Matters</h2>

                        <div className="grid md:grid-cols-2 gap-8">
                            <div className="space-y-6">
                                <div className="flex gap-4">
                                    <div className="flex-shrink-0">
                                        <div className="w-10 h-10 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                                            <Zap className="w-5 h-5 text-green-600 dark:text-green-400" />
                                        </div>
                                    </div>
                                    <div>
                                        <h4 className="font-semibold mb-1">Faster Than Gas</h4>
                                        <p className="text-sm text-slate-600 dark:text-slate-400">
                                            The battery responds in 140 milliseconds—faster than any gas turbine can even start.
                                            This proved batteries are superior for frequency regulation.
                                        </p>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <div className="flex-shrink-0">
                                        <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                                            <DollarSign className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                                        </div>
                                    </div>
                                    <div>
                                        <h4 className="font-semibold mb-1">Economics Work</h4>
                                        <p className="text-sm text-slate-600 dark:text-slate-400">
                                            The project paid for itself in under 3 years through grid services revenue.
                                            This proved grid-scale batteries are profitable.
                                        </p>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <div className="flex-shrink-0">
                                        <div className="w-10 h-10 rounded-full bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
                                            <TrendingUp className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                                        </div>
                                    </div>
                                    <div>
                                        <h4 className="font-semibold mb-1">Global Impact</h4>
                                        <p className="text-sm text-slate-600 dark:text-slate-400">
                                            Hornsdale inspired hundreds of similar projects worldwide.
                                            California, Texas, UK, and Australia now have gigawatts of grid storage.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-slate-50 dark:bg-slate-800 rounded-xl p-6">
                                <h4 className="font-semibold mb-4">Key Lessons</h4>
                                <ul className="space-y-3">
                                    {[
                                        "Batteries can respond 100x faster than gas turbines",
                                        "Grid storage pays for itself through multiple revenue streams",
                                        "High renewable grids need storage to be stable",
                                        "Public-private partnerships can accelerate deployment",
                                        "Ambitious timelines (100 days!) are achievable",
                                    ].map((lesson, i) => (
                                        <li key={i} className="flex items-start gap-3">
                                            <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            <span className="text-sm text-slate-600 dark:text-slate-400">{lesson}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Discussion Questions (Education Manager requirement) */}
            <section className="py-12 bg-purple-50 dark:bg-purple-900/20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center gap-3 mb-6">
                        <MessageSquare className="w-8 h-8 text-purple-600" aria-hidden="true" />
                        <div>
                            <h2 className="text-2xl font-bold">Discussion Questions</h2>
                            <p className="text-slate-600 dark:text-slate-400">For classroom or group discussion</p>
                        </div>
                    </div>

                    <div className="space-y-4">
                        {discussionQuestions.map((q, i) => (
                            <div key={i} className="bg-white dark:bg-slate-900 rounded-lg p-4 border border-purple-200 dark:border-purple-800">
                                <div className="flex items-start gap-3">
                                    <span className="w-6 h-6 bg-purple-500 text-white rounded-full flex items-center justify-center text-sm flex-shrink-0">
                                        {i + 1}
                                    </span>
                                    <p className="text-sm">{q}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* PDF Download Section */}
            <CaseStudyPDFSection
                caseStudyTitle="South Australia Case Study"
                fileName="south-australia-case-study.pdf"
            />

            {/* CTA */}
            <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-3xl font-bold mb-4">Build Your Own Grid</h2>
                        <p className="text-xl text-white/80 mb-8">
                            Now that you've seen how South Australia solved their grid challenge,
                            try building your own in our interactive simulator.
                        </p>
                        <Link
                            href="/simulator"
                            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-blue-600 font-semibold rounded-xl hover:bg-slate-100 transition-colors"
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
