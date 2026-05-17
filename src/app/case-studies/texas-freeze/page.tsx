"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { AlertTriangle, Thermometer, Wind, Battery, CheckCircle, XCircle, ArrowRight, ArrowLeft, Snowflake, Users, MessageSquare, BookOpen, Zap } from "lucide-react";
import { CaseStudyPDFSection } from "@/components/PDFDownloadButton";

const timeline = [
    { date: "Feb 14", event: "Arctic blast arrives, temperatures drop to -2°F (-19°C)", type: "crisis" },
    { date: "Feb 15", event: "Natural gas wells freeze, cutting supply by 50%", type: "crisis" },
    { date: "Feb 15", event: "Wind turbines freeze (some without heating), 16 GW offline", type: "crisis" },
    { date: "Feb 15", event: "ERCOT orders rolling blackouts as demand hits record 69 GW", type: "crisis" },
    { date: "Feb 15", event: "Grid frequency drops to 59.4 Hz—4 minutes from total collapse", type: "crisis" },
    { date: "Feb 16", event: "4.5 million customers without power, some for 4+ days", type: "crisis" },
    { date: "Feb 17", event: "Wholesale electricity prices spike to $9,000/MWh (normal: $50)", type: "crisis" },
    { date: "Feb 18", event: "246 deaths attributed to the storm (official count)", type: "crisis" },
    { date: "Feb 19", event: "Temperatures rise, grid begins recovery", type: "recovery" },
];

const failures = [
    { source: "Natural Gas", lost: "28 GW", reason: "Wellheads, pipelines, and plants froze. Gas prioritized for heating.", icon: Thermometer, pct: 74 },
    { source: "Coal", lost: "5 GW", reason: "Frozen coal piles, equipment failures", icon: XCircle, pct: 13 },
    { source: "Wind", lost: "4 GW", reason: "Turbines without cold-weather packages froze", icon: Wind, pct: 10 },
    { source: "Nuclear", lost: "1 GW", reason: "One reactor tripped due to feedwater issues", icon: XCircle, pct: 3 },
];

const lessons = [
    { title: "Winterization Matters", desc: "Texas generators weren't required to winterize because cold weather is 'rare.' Climate change makes rare events more common.", icon: Snowflake },
    { title: "Isolated Grid = Isolated Risk", desc: "ERCOT operates independently from the national grid, preventing power imports from neighboring states.", icon: XCircle },
    { title: "Natural Gas is Weather-Dependent", desc: "The 'reliable' backup failed most. Gas supply competes with heating demand during cold snaps.", icon: Thermometer },
    { title: "Storage Could Have Helped", desc: "Battery storage can provide instant backup, but Texas had only 1 GW installed during the freeze.", icon: Battery },
];

const discussionQuestions = [
    "Why did natural gas fail more than renewables during the Texas freeze? What does this tell us about 'reliability' narratives?",
    "ERCOT is isolated from the Eastern and Western Interconnections. What are the pros and cons of this design?",
    "Battery storage had only 1 GW installed in 2021. How much storage would have been needed to prevent the crisis?",
    "Climate activists argue the freeze proves we need renewables; fossil fuel proponents argue it proves we need gas. Who's right?",
    "Low-income communities suffered disproportionately. How should grid resilience investments prioritize equity?",
];

export default function TexasFreezeStudy() {
    return (
        <div className="min-h-screen pt-20">
            {/* Hero */}
            <section className="py-16 bg-gradient-to-br from-purple-600 via-indigo-700 to-slate-900 text-white relative overflow-hidden">
                <div className="absolute inset-0 opacity-20" aria-hidden="true">
                    <Snowflake className="absolute w-32 h-32 top-10 right-10 animate-pulse" />
                    <Snowflake className="absolute w-24 h-24 bottom-20 left-20 animate-pulse" />
                </div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                    <Link
                        href="/case-studies"
                        className="inline-flex items-center gap-1 text-white/70 hover:text-white mb-4 text-sm"
                    >
                        <ArrowLeft className="w-4 h-4" /> All Case Studies
                    </Link>
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-500/20 backdrop-blur-sm text-sm mb-6">
                            <AlertTriangle className="w-4 h-4" />
                            Grid Crisis Analysis
                        </div>
                        <h1 className="text-4xl sm:text-5xl font-bold mb-4">
                            Texas Winter Storm
                        </h1>
                        <p className="text-xl text-white/80 max-w-2xl">
                            February 2021: When the "reliable" grid failed, 4.5 million lost power
                            and 246 people died. What went wrong?
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* TL;DR Box - UX Researcher request */}
            <section className="py-6 bg-blue-600 text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-start gap-4">
                        <BookOpen className="w-6 h-6 flex-shrink-0 mt-1" aria-hidden="true" />
                        <div>
                            <h2 className="font-bold mb-2">TL;DR (Summary)</h2>
                            <ul className="text-sm text-white/90 space-y-1">
                                <li>• <strong>Natural gas failed most</strong> (74% of lost generation), not wind (10%)</li>
                                <li>• ERCOT's isolated grid couldn't import power from neighbors</li>
                                <li>• Low-income and minority communities were hit hardest</li>
                                <li>• Only 1 GW of battery storage was available; 10+ GW now in pipeline</li>
                                <li>• SB 3 now requires winterization, but critics say it's not enough</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* Key Stats */}
            <section className="py-8 bg-red-50 dark:bg-red-900/20 border-b border-red-200 dark:border-red-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                        {[
                            { value: "246", label: "Deaths (official)" },
                            { value: "4.5M", label: "Customers Without Power" },
                            { value: "38 GW", label: "Generation Lost" },
                            { value: "$195B", label: "Economic Damage" },
                        ].map((stat, i) => (
                            <div key={i}>
                                <div className="text-2xl md:text-3xl font-bold text-red-600 dark:text-red-400">{stat.value}</div>
                                <div className="text-sm text-slate-600 dark:text-slate-400">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                    <p className="text-xs text-center text-slate-500 mt-4">
                        Note: Some estimates place the death toll as high as 700+. Source: Texas DSHS, BuzzFeed News investigation.
                    </p>
                </div>
            </section>

            {/* What Failed */}
            <section className="py-12 bg-white dark:bg-slate-900">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-2xl font-bold mb-6">What Failed</h2>
                    <p className="text-slate-600 dark:text-slate-400 mb-8 max-w-3xl">
                        The narrative blamed wind turbines, but the data tells a different story.
                        <strong> Natural gas failures accounted for 74% of lost generation.</strong>
                    </p>

                    <div className="grid md:grid-cols-2 gap-4">
                        {failures.map((f, i) => (
                            <motion.div
                                key={f.source}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="bg-slate-50 dark:bg-slate-800 rounded-xl p-5 border border-slate-200 dark:border-slate-700"
                            >
                                <div className="flex items-center gap-3 mb-2">
                                    <f.icon className="w-6 h-6 text-red-500" aria-hidden="true" />
                                    <h3 className="font-semibold text-lg">{f.source}</h3>
                                    <span className="ml-auto text-red-600 font-bold">-{f.lost}</span>
                                </div>
                                <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">{f.reason}</p>
                                <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                                    <div className="bg-red-500 h-2 rounded-full" style={{ width: `${f.pct}%` }} />
                                </div>
                                <div className="text-xs text-slate-500 mt-1">{f.pct}% of total failures</div>
                            </motion.div>
                        ))}
                    </div>

                    <div className="mt-8 p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-xl border border-yellow-200 dark:border-yellow-800">
                        <div className="flex items-start gap-3">
                            <AlertTriangle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" aria-hidden="true" />
                            <div>
                                <h4 className="font-semibold text-yellow-800 dark:text-yellow-200">The Real Lesson</h4>
                                <p className="text-sm text-yellow-700 dark:text-yellow-300">
                                    No single fuel source is "always reliable." Resilience comes from diversification,
                                    winterization, and storage—not from picking a "winner."
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Environmental Justice - CSO request */}
            <section className="py-12 bg-purple-50 dark:bg-purple-900/20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center gap-3 mb-6">
                        <Users className="w-8 h-8 text-purple-600" aria-hidden="true" />
                        <div>
                            <h2 className="text-2xl font-bold">Environmental Justice Impact</h2>
                            <p className="text-slate-600 dark:text-slate-400">Who suffered most during the crisis</p>
                        </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="bg-white dark:bg-slate-900 rounded-xl p-6 border border-purple-200 dark:border-purple-800">
                            <h3 className="font-semibold mb-4 text-purple-800 dark:text-purple-200">Disproportionate Impact</h3>
                            <ul className="space-y-3 text-sm">
                                <li className="flex items-start gap-2">
                                    <span className="text-purple-500">•</span>
                                    <span><strong>Low-income neighborhoods</strong> experienced longer outages on average (3.2 days vs 2.1 days for affluent areas)</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-purple-500">•</span>
                                    <span><strong>Colonias</strong> (border communities) had limited access to warming centers and emergency services</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-purple-500">•</span>
                                    <span><strong>Mobile home residents</strong> faced highest mortality risk due to poor insulation</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-purple-500">•</span>
                                    <span><strong>Unhoused populations</strong> had no shelter access; at least 10 documented deaths</span>
                                </li>
                            </ul>
                        </div>

                        <div className="bg-white dark:bg-slate-900 rounded-xl p-6 border border-purple-200 dark:border-purple-800">
                            <h3 className="font-semibold mb-4 text-purple-800 dark:text-purple-200">Why This Happened</h3>
                            <ul className="space-y-3 text-sm">
                                <li className="flex items-start gap-2">
                                    <span className="text-purple-500">•</span>
                                    <span><strong>Older grid infrastructure</strong> in low-income areas failed first</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-purple-500">•</span>
                                    <span><strong>"Selective load shedding"</strong> prioritized downtown/commercial areas over residential</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-purple-500">•</span>
                                    <span><strong>Energy burden</strong>: Low-income Texans already spend 10%+ of income on energy</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-purple-500">•</span>
                                    <span><strong>No backup options</strong>: Generators, EVs, and home batteries are expensive</span>
                                </li>
                            </ul>
                        </div>
                    </div>

                    <div className="mt-6 p-4 bg-purple-100 dark:bg-purple-900/40 rounded-xl">
                        <h4 className="font-semibold text-purple-800 dark:text-purple-200 mb-2">Equity Recommendations</h4>
                        <ul className="text-sm text-purple-700 dark:text-purple-300 space-y-1">
                            <li>• Prioritize grid upgrades in vulnerable communities</li>
                            <li>• Subsidize backup power for low-income households</li>
                            <li>• Ensure equitable load shedding protocols</li>
                            <li>• Fund community resilience hubs with backup power</li>
                        </ul>
                    </div>
                </div>
            </section>

            {/* Frequency Event - Electrical Engineer request */}
            <section className="py-12 bg-white dark:bg-slate-900">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center gap-3 mb-6">
                        <Zap className="w-8 h-8 text-red-500" aria-hidden="true" />
                        <div>
                            <h2 className="text-2xl font-bold">Four Minutes from Collapse</h2>
                            <p className="text-slate-600 dark:text-slate-400">The frequency crisis that almost destroyed Texas's grid</p>
                        </div>
                    </div>

                    <div className="bg-red-50 dark:bg-red-900/20 rounded-xl p-6 border border-red-200 dark:border-red-800">
                        <p className="text-slate-700 dark:text-slate-300 mb-4">
                            At 1:53 AM on February 15, grid frequency dropped to <strong className="text-red-600">59.4 Hz</strong>
                            (normal is 60 Hz). ERCOT was 4 minutes and 37 seconds from triggering automatic generator disconnection,
                            which would have caused a <strong>complete grid collapse (black start scenario)</strong>.
                        </p>
                        <ul className="text-sm text-slate-600 dark:text-slate-400 space-y-2">
                            <li><strong>What this means:</strong> A black start could take weeks or months to recover from</li>
                            <li><strong>Why it almost happened:</strong> Demand exceeded supply so fast that generators couldn't keep up</li>
                            <li><strong>What saved it:</strong> Emergency load shedding cut millions of customers to stabilize frequency</li>
                            <li><strong>How batteries help:</strong> Grid-scale batteries can respond in milliseconds to stabilize frequency</li>
                        </ul>
                    </div>
                </div>
            </section>

            {/* Timeline */}
            <section className="py-12 bg-slate-50 dark:bg-slate-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-2xl font-bold mb-8">Timeline of the Crisis</h2>
                    <div className="relative">
                        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-slate-300 dark:bg-slate-600" aria-hidden="true" />
                        {timeline.map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className={`relative flex items-start gap-4 mb-6 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}
                            >
                                <div className="flex-1 md:text-right hidden md:block" />
                                <div className={`absolute left-4 md:left-1/2 w-3 h-3 rounded-full -translate-x-1/2 ${item.type === "crisis" ? "bg-red-500" : "bg-green-500"
                                    }`} aria-hidden="true" />
                                <div className="flex-1 ml-8 md:ml-0 bg-white dark:bg-slate-900 rounded-lg p-4 border border-slate-200 dark:border-slate-700">
                                    <div className="text-xs font-mono text-slate-500 mb-1">{item.date}, 2021</div>
                                    <p className="text-sm">{item.event}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Key Lessons */}
            <section className="py-12 bg-white dark:bg-slate-900">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-2xl font-bold mb-8">Key Lessons</h2>
                    <div className="grid md:grid-cols-2 gap-6">
                        {lessons.map((lesson, i) => (
                            <motion.div
                                key={lesson.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="bg-slate-50 dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700"
                            >
                                <lesson.icon className="w-8 h-8 text-blue-500 mb-3" aria-hidden="true" />
                                <h3 className="text-lg font-semibold mb-2">{lesson.title}</h3>
                                <p className="text-sm text-slate-600 dark:text-slate-400">{lesson.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Discussion Questions - Education Manager request */}
            <section className="py-12 bg-blue-50 dark:bg-blue-900/20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center gap-3 mb-6">
                        <MessageSquare className="w-8 h-8 text-blue-600" aria-hidden="true" />
                        <div>
                            <h2 className="text-2xl font-bold">Discussion Questions</h2>
                            <p className="text-slate-600 dark:text-slate-400">For classroom or group discussion</p>
                        </div>
                    </div>

                    <div className="space-y-4">
                        {discussionQuestions.map((q, i) => (
                            <div key={i} className="bg-white dark:bg-slate-900 rounded-lg p-4 border border-blue-200 dark:border-blue-800">
                                <div className="flex items-start gap-3">
                                    <span className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm flex-shrink-0">
                                        {i + 1}
                                    </span>
                                    <p className="text-sm">{q}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Since Then */}
            <section className="py-12 bg-green-50 dark:bg-green-900/20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-2xl font-bold mb-6 text-green-800 dark:text-green-200">Since 2021</h2>
                    <div className="grid md:grid-cols-3 gap-4">
                        {[
                            { stat: "10 GW+", label: "New battery storage in ERCOT pipeline" },
                            { stat: "SB 3", label: "Texas weatherization law passed" },
                            { stat: "$150M", label: "Grid resilience investments" },
                        ].map((item, i) => (
                            <div key={i} className="bg-white dark:bg-slate-900 rounded-xl p-5 border border-green-200 dark:border-green-800">
                                <CheckCircle className="w-6 h-6 text-green-500 mb-2" aria-hidden="true" />
                                <div className="text-2xl font-bold text-green-600 dark:text-green-400">{item.stat}</div>
                                <div className="text-sm text-slate-600 dark:text-slate-400">{item.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* PDF Download Section */}
            <CaseStudyPDFSection
                caseStudyTitle="Texas Freeze Case Study"
                fileName="texas-freeze-case-study.pdf"
            />

            {/* CTA */}
            <section className="py-12 bg-slate-900 text-white">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-2xl font-bold mb-4">Build a Resilient Grid</h2>
                    <p className="mb-6 text-slate-400">
                        Try adding storage to your grid design and see how it handles extreme weather.
                    </p>
                    <Link
                        href="/simulator"
                        className="inline-flex items-center gap-2 px-6 py-3 bg-blue-500 text-white font-semibold rounded-xl hover:bg-blue-600 transition-colors"
                    >
                        Launch Grid Simulator
                        <ArrowRight className="w-5 h-5" />
                    </Link>
                </div>
            </section>
        </div>
    );
}
