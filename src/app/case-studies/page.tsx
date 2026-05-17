"use client";

import { motion } from "framer-motion";
import { MapPin, Battery, Globe, ArrowRight } from "lucide-react";
import CaseStudyMap from "@/components/CaseStudyMap";
import Link from "next/link";

const featuredStudies = [
    {
        slug: "south-australia",
        title: "South Australia Big Battery",
        subtitle: "The 100-day challenge that changed everything",
        color: "from-blue-500 to-cyan-500",
    },
    {
        slug: "texas-freeze",
        title: "Texas Winter Storm",
        subtitle: "What the 2021 crisis taught us about grid resilience",
        color: "from-purple-500 to-pink-500",
    },
    {
        slug: "california-mandate",
        title: "California Storage Mandate",
        subtitle: "How policy is driving the largest deployment in history",
        color: "from-orange-500 to-red-500",
    },
];

export default function CaseStudiesPage() {
    return (
        <div className="min-h-screen pt-20">
            {/* Hero */}
            <section className="py-16 bg-gradient-to-br from-slate-800 via-slate-900 to-black text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center"
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm text-sm mb-6">
                            <Globe className="w-4 h-4" />
                            Real-World Projects
                        </div>
                        <h1 className="text-4xl sm:text-5xl font-bold mb-4">
                            Case Studies
                        </h1>
                        <p className="text-xl text-white/80 max-w-2xl mx-auto">
                            Explore real battery storage projects from around the world.
                            Learn what worked, what didn't, and why it matters.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Featured Case Studies */}
            <section className="py-12 bg-white dark:bg-slate-900">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-2xl font-bold mb-6">Featured Studies</h2>
                    <div className="grid md:grid-cols-3 gap-6">
                        {featuredStudies.map((study, i) => (
                            <motion.div
                                key={study.slug}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                            >
                                <Link
                                    href={`/case-studies/${study.slug}`}
                                    className={`block h-full bg-gradient-to-br ${study.color} rounded-2xl p-6 text-white hover:scale-[1.02] transition-transform`}
                                >
                                    <Battery className="w-10 h-10 mb-4 opacity-80" />
                                    <h3 className="text-xl font-bold mb-2">{study.title}</h3>
                                    <p className="text-white/80 text-sm mb-4">{study.subtitle}</p>
                                    <div className="flex items-center gap-1 text-sm font-medium">
                                        Read Case Study <ArrowRight className="w-4 h-4" />
                                    </div>
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Global Map */}
            <section className="py-12 bg-slate-50 dark:bg-slate-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center gap-3 mb-6">
                        <MapPin className="w-8 h-8 text-emerald-500" />
                        <div>
                            <h2 className="text-2xl font-bold">Global Project Map</h2>
                            <p className="text-slate-600 dark:text-slate-400">Click on projects to learn more</p>
                        </div>
                    </div>

                    <CaseStudyMap />
                </div>
            </section>

            {/* Stats */}
            <section className="py-12 bg-white dark:bg-slate-900">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-2xl font-bold mb-6 text-center">Global Storage Growth</h2>
                    <div className="grid md:grid-cols-4 gap-6">
                        {[
                            { value: "45+ GW", label: "Installed Capacity (2024)", change: "+94% YoY" },
                            { value: "100+ GWh", label: "Total Energy Storage", change: "+112% YoY" },
                            { value: "$35B", label: "Annual Investment", change: "+60% YoY" },
                            { value: "2,000+", label: "Grid-Scale Projects", change: "Worldwide" },
                        ].map((stat, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="bg-slate-50 dark:bg-slate-800 rounded-xl p-6 text-center"
                            >
                                <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-1">{stat.value}</div>
                                <div className="text-sm text-slate-600 dark:text-slate-400 mb-2">{stat.label}</div>
                                <div className="text-xs text-green-600">{stat.change}</div>
                            </motion.div>
                        ))}
                    </div>
                    <p className="text-xs text-slate-400 text-center mt-4">
                        Source: BloombergNEF Energy Storage Outlook 2024
                    </p>
                </div>
            </section>

            {/* CTA */}
            <section className="py-12 bg-blue-600">
                <div className="max-w-4xl mx-auto px-4 text-center text-white">
                    <h2 className="text-2xl font-bold mb-4">Design Your Own Grid</h2>
                    <p className="mb-6 text-white/80">
                        Learn from these projects, then try building your own optimized grid in our simulator.
                    </p>
                    <Link
                        href="/simulator"
                        className="inline-flex items-center gap-2 px-6 py-3 bg-white text-blue-600 font-semibold rounded-xl hover:bg-slate-100 transition-colors"
                    >
                        Launch Grid Simulator
                        <ArrowRight className="w-5 h-5" />
                    </Link>
                </div>
            </section>
        </div>
    );
}
