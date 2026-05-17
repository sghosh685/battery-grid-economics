"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { FileText, TrendingUp, Battery, Building2, CheckCircle, ArrowRight, ArrowLeft, Scale, Calendar, BookOpen, MessageSquare, Users } from "lucide-react";
import { CaseStudyPDFSection } from "@/components/PDFDownloadButton";

const timeline = [
    { year: "2010", event: "AB 2514 signed — California mandates IOUs to procure energy storage", milestone: true },
    { year: "2013", event: "CPUC sets initial target: 1,325 MW by 2020 for three major utilities" },
    { year: "2016", event: "Aliso Canyon gas leak forces emergency battery procurement" },
    { year: "2018", event: "SB 100 sets 100% clean energy goal by 2045" },
    { year: "2019", event: "Original 1,325 MW target exceeded two years early" },
    { year: "2020", event: "CPUC orders 11.5 GW of new storage by 2026", milestone: true },
    { year: "2021", event: "Moss Landing (750 MW) and Edwards/Sanborn begin operations" },
    { year: "2022", event: "Batteries prevent summer blackouts during heat waves" },
    { year: "2023", event: "California reaches 8+ GW of operational storage", milestone: true },
    { year: "2024", event: "On track for 11.5 GW target, largest deployment in history" },
];

const utilities = [
    { name: "Pacific Gas & Electric (PG&E)", target: "4,700 MW", status: "In progress", territory: "Northern California" },
    { name: "Southern California Edison (SCE)", target: "3,800 MW", status: "In progress", territory: "Southern California" },
    { name: "San Diego Gas & Electric (SDG&E)", target: "1,000 MW", status: "In progress", territory: "San Diego region" },
    { name: "Community Choice Aggregators", target: "2,000+ MW", status: "Growing", territory: "Statewide" },
];

const projects = [
    { name: "Moss Landing", capacity: "750 MW / 3,000 MWh", operator: "Vistra", year: 2021 },
    { name: "Edwards & Sanborn", capacity: "875 MW / 3,500 MWh", operator: "Terra-Gen", year: 2023 },
    { name: "Gateway", capacity: "250 MW / 1,000 MWh", operator: "LS Power", year: 2020 },
    { name: "Saticoy", capacity: "100 MW / 400 MWh", operator: "Strata", year: 2021 },
];

const discussionQuestions = [
    "Why did California choose storage mandates rather than just incentives? What are the pros and cons?",
    "How does California compare to Texas in grid resilience? What role does policy play?",
    "Critics say storage mandates increase electricity costs. Supporters say they reduce long-term costs. Who's right?",
    "Should other states copy California's approach, or do they need different policies?",
    "How do CCAs (Community Choice Aggregators) change the storage landscape?",
];

export default function CaliforniaMandateStudy() {
    return (
        <div className="min-h-screen pt-20">
            {/* Hero */}
            <section className="py-16 bg-gradient-to-br from-orange-500 via-red-500 to-pink-600 text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <Link
                        href="/case-studies"
                        className="inline-flex items-center gap-1 text-white/70 hover:text-white mb-4 text-sm"
                    >
                        <ArrowLeft className="w-4 h-4" /> All Case Studies
                    </Link>
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm text-sm mb-6">
                            <Scale className="w-4 h-4" />
                            Policy Success Story
                        </div>
                        <h1 className="text-4xl sm:text-5xl font-bold mb-4">
                            California Storage Mandate
                        </h1>
                        <p className="text-xl text-white/80 max-w-2xl">
                            How AB 2514 launched the world's largest grid storage deployment—and what
                            other states can learn from it.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* TL;DR Box */}
            <section className="py-6 bg-orange-600 text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-start gap-4">
                        <BookOpen className="w-6 h-6 flex-shrink-0 mt-1" aria-hidden="true" />
                        <div>
                            <h2 className="font-bold mb-2">TL;DR (Summary)</h2>
                            <ul className="text-sm text-white/90 space-y-1">
                                <li>• <strong>AB 2514 (2010)</strong> was the first state storage mandate in the US</li>
                                <li>• California is deploying <strong>11.5 GW by 2026</strong> — largest in history</li>
                                <li>• Batteries have already <strong>prevented summer blackouts</strong> during heat waves</li>
                                <li>• <strong>10+ states</strong> have now followed with similar mandates</li>
                                <li>• Key lesson: <strong>Policy creates markets</strong>, markets drive cost reduction</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* Key Stats */}
            <section className="py-8 bg-orange-50 dark:bg-orange-900/20 border-b border-orange-200 dark:border-orange-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                        {[
                            { value: "11.5 GW", label: "2026 Target" },
                            { value: "8+ GW", label: "Operational (2024)" },
                            { value: "$10B+", label: "Investment" },
                            { value: "14 Years", label: "Policy Journey" },
                        ].map((stat, i) => (
                            <div key={i}>
                                <div className="text-2xl md:text-3xl font-bold text-orange-600 dark:text-orange-400">{stat.value}</div>
                                <div className="text-sm text-slate-600 dark:text-slate-400">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>


            {/* Why It Matters */}
            <section className="py-12 bg-white dark:bg-slate-900">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-2xl font-bold mb-6">Why This Matters</h2>
                    <div className="grid md:grid-cols-3 gap-6">
                        {[
                            {
                                title: "First-Mover Advantage",
                                desc: "California proved that storage mandates work. Now 10+ states have followed with their own requirements.",
                                icon: TrendingUp,
                            },
                            {
                                title: "Market Creation",
                                desc: "Guaranteed demand attracted manufacturers, drove down costs, and created a competitive ecosystem.",
                                icon: Building2,
                            },
                            {
                                title: "Grid Reliability",
                                desc: "Batteries have prevented blackouts during California heat waves, proving their reliability value.",
                                icon: Battery,
                            },
                        ].map((item, i) => (
                            <div key={i} className="bg-slate-50 dark:bg-slate-800 rounded-xl p-6">
                                <item.icon className="w-8 h-8 text-orange-500 mb-3" />
                                <h3 className="font-semibold mb-2">{item.title}</h3>
                                <p className="text-sm text-slate-600 dark:text-slate-400">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Timeline */}
            <section className="py-12 bg-slate-50 dark:bg-slate-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-2xl font-bold mb-8">Policy Timeline</h2>
                    <div className="relative">
                        <div className="absolute left-4 md:left-8 top-0 bottom-0 w-0.5 bg-orange-300 dark:bg-orange-800" />
                        {timeline.map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.05 }}
                                className="relative flex items-start gap-4 mb-4"
                            >
                                <div className={`absolute left-4 md:left-8 w-3 h-3 rounded-full -translate-x-1/2 ${item.milestone ? "bg-orange-500 ring-4 ring-orange-200 dark:ring-orange-900" : "bg-slate-400"
                                    }`} />
                                <div className="ml-10 md:ml-16 flex-1 bg-white dark:bg-slate-900 rounded-lg p-4 border border-slate-200 dark:border-slate-700">
                                    <div className="flex items-center gap-2 mb-1">
                                        <Calendar className="w-4 h-4 text-slate-400" />
                                        <span className="font-mono text-sm font-bold text-orange-600">{item.year}</span>
                                        {item.milestone && (
                                            <span className="px-2 py-0.5 bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 rounded text-xs">
                                                Milestone
                                            </span>
                                        )}
                                    </div>
                                    <p className="text-sm text-slate-600 dark:text-slate-400">{item.event}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Utilities */}
            <section className="py-12 bg-white dark:bg-slate-900">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-2xl font-bold mb-6">Who's Building</h2>
                    <div className="grid md:grid-cols-2 gap-4">
                        {utilities.map((u, i) => (
                            <div key={i} className="bg-slate-50 dark:bg-slate-800 rounded-xl p-5 border border-slate-200 dark:border-slate-700">
                                <div className="flex items-center justify-between mb-2">
                                    <h3 className="font-semibold">{u.name}</h3>
                                    <span className="text-xs px-2 py-0.5 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded">
                                        {u.status}
                                    </span>
                                </div>
                                <div className="text-2xl font-bold text-orange-600 dark:text-orange-400 mb-1">{u.target}</div>
                                <p className="text-sm text-slate-500">{u.territory}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Major Projects */}
            <section className="py-12 bg-slate-50 dark:bg-slate-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-2xl font-bold mb-6">Major Projects</h2>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                        {projects.map((p, i) => (
                            <div key={i} className="bg-white dark:bg-slate-900 rounded-xl p-5 border border-slate-200 dark:border-slate-700">
                                <Battery className="w-8 h-8 text-emerald-500 mb-3" />
                                <h3 className="font-semibold mb-1">{p.name}</h3>
                                <div className="text-sm text-orange-600 dark:text-orange-400 font-medium mb-2">{p.capacity}</div>
                                <div className="text-xs text-slate-500">{p.operator} • {p.year}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Lessons */}
            <section className="py-12 bg-green-50 dark:bg-green-900/20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-2xl font-bold mb-6 text-green-800 dark:text-green-200">Lessons for Other States</h2>
                    <div className="grid md:grid-cols-2 gap-4">
                        {[
                            { title: "Set Clear Targets", desc: "Specific MW requirements with deadlines create accountability" },
                            { title: "Increase Over Time", desc: "Start modest, then expand as industry matures" },
                            { title: "Include All Utilities", desc: "IOUs, CCAs, and munis should all participate" },
                            { title: "Pair with Clean Energy Goals", desc: "Storage mandates work best alongside renewable targets" },
                        ].map((lesson, i) => (
                            <div key={i} className="flex items-start gap-3 bg-white dark:bg-slate-900 rounded-lg p-4 border border-green-200 dark:border-green-800">
                                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                                <div>
                                    <h4 className="font-semibold">{lesson.title}</h4>
                                    <p className="text-sm text-slate-600 dark:text-slate-400">{lesson.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Discussion Questions */}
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

            {/* PDF Download Section */}
            <CaseStudyPDFSection
                caseStudyTitle="California Mandate Case Study"
                fileName="california-mandate-case-study.pdf"
            />

            {/* CTA */}
            <section className="py-12 bg-slate-900 text-white">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-2xl font-bold mb-4">Build Your California Grid</h2>
                    <p className="mb-6 text-slate-400">
                        See how batteries help balance California's solar-heavy grid in our simulator.
                    </p>
                    <Link
                        href="/simulator"
                        className="inline-flex items-center gap-2 px-6 py-3 bg-orange-500 text-white font-semibold rounded-xl hover:bg-orange-600 transition-colors"
                    >
                        Launch Grid Simulator
                        <ArrowRight className="w-5 h-5" />
                    </Link>
                </div>
            </section>
        </div>
    );
}
