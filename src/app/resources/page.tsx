"use client";

import { motion } from "framer-motion";
import { ExternalLink, FileText, Database, BookOpen, Github, Download, Building2 } from "lucide-react";
import CompanyProfiles from "@/components/CompanyProfiles";

const dataSources = [
    {
        name: "IPCC AR5 WGIII",
        type: "Academic",
        description: "Lifecycle emissions data for electricity generation technologies. Median values used in our simulator.",
        url: "https://www.ipcc.ch/report/ar5/wg3/",
        icon: FileText,
    },
    {
        name: "NREL Annual Technology Baseline",
        type: "Government",
        description: "Cost and performance projections for energy technologies including battery storage.",
        url: "https://atb.nrel.gov/",
        icon: Database,
    },
    {
        name: "EIA Electricity Data",
        type: "Government",
        description: "US Energy Information Administration data on generation, emissions, and grid operations.",
        url: "https://www.eia.gov/electricity/",
        icon: Database,
    },
    {
        name: "CAISO",
        type: "Grid Operator",
        description: "California Independent System Operator. Real-time grid data including the famous Duck Curve.",
        url: "https://www.caiso.com/",
        icon: Database,
    },
    {
        name: "BloombergNEF",
        type: "Industry",
        description: "Battery price tracking, market forecasts, and energy transition analysis.",
        url: "https://about.bnef.com/",
        icon: BookOpen,
    },
    {
        name: "Battery University",
        type: "Educational",
        description: "Comprehensive resource for battery technology education and comparisons.",
        url: "https://batteryuniversity.com/",
        icon: BookOpen,
    },
];

const furtherReading = [
    { title: "Lazard's Levelized Cost of Storage Analysis", url: "https://www.lazard.com/", type: "Report" },
    { title: "MIT Energy Initiative Storage Study", url: "https://energy.mit.edu/", type: "Academic" },
    { title: "IEA World Energy Outlook", url: "https://www.iea.org/reports/world-energy-outlook-2023", type: "Report" },
    { title: "RMI: The Economics of Clean Energy", url: "https://rmi.org/", type: "Analysis" },
    { title: "Utility Dive", url: "https://www.utilitydive.com/", type: "News" },
    { title: "Canary Media", url: "https://www.canarymedia.com/", type: "News" },
];

const downloads = [
    { name: "Battery Chemistry Comparison (PDF)", file: "#", size: "2.4 MB" },
    { name: "Grid Fundamentals Lesson Plan", file: "#", size: "1.8 MB" },
    { name: "South Australia Case Study", file: "#", size: "3.1 MB" },
];

export default function ResourcesPage() {
    return (
        <div className="min-h-screen pt-20">
            {/* Hero */}
            <section className="py-12 bg-gradient-to-br from-teal-500 via-cyan-500 to-blue-500 text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm text-sm mb-6">
                            <BookOpen className="w-4 h-4" />
                            Resources
                        </div>
                        <h1 className="text-4xl sm:text-5xl font-bold mb-4">Further Learning</h1>
                        <p className="text-xl text-white/80 max-w-2xl">
                            Data sources, academic references, and downloadable materials for deeper learning.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Data Sources */}
            <section className="py-12 bg-white dark:bg-slate-900">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-2xl font-bold mb-6">Data Sources</h2>
                    <p className="text-slate-600 dark:text-slate-400 mb-8">
                        All data in this platform comes from reputable sources. Here's where to go for primary research.
                    </p>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {dataSources.map((source, i) => (
                            <motion.a
                                key={source.name}
                                href={source.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="group block bg-slate-50 dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700 hover:border-blue-500 transition-colors"
                            >
                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400">
                                        <source.icon className="w-5 h-5" />
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex items-center gap-2 mb-1">
                                            <h3 className="font-semibold group-hover:text-blue-600 transition-colors">{source.name}</h3>
                                            <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-blue-500" />
                                        </div>
                                        <span className="text-xs text-slate-500 bg-slate-100 dark:bg-slate-700 px-2 py-0.5 rounded">
                                            {source.type}
                                        </span>
                                        <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">{source.description}</p>
                                    </div>
                                </div>
                            </motion.a>
                        ))}
                    </div>
                </div>
            </section>

            {/* Industry Landscape */}
            <section className="py-12 bg-slate-50 dark:bg-slate-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-2xl font-bold mb-6">Industry Landscape</h2>
                    <p className="text-slate-600 dark:text-slate-400 mb-8">
                        Key players shaping the grid-scale energy storage market.
                    </p>
                    <CompanyProfiles />
                </div>
            </section>

            {/* Further Reading */}
            <section className="py-12 bg-white dark:bg-slate-900">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-2xl font-bold mb-6">Further Reading</h2>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {furtherReading.map((item, i) => (
                            <a
                                key={item.title}
                                href={item.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center justify-between p-4 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-blue-500 transition-colors group"
                            >
                                <div>
                                    <h4 className="font-medium group-hover:text-blue-600 transition-colors">{item.title}</h4>
                                    <span className="text-xs text-slate-500">{item.type}</span>
                                </div>
                                <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-blue-500" />
                            </a>
                        ))}
                    </div>
                </div>
            </section>

            {/* Downloads (Education Manager) */}
            <section className="py-12 bg-white dark:bg-slate-900">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-2xl font-bold mb-2">Downloadable Materials</h2>
                    <p className="text-slate-600 dark:text-slate-400 mb-6">
                        Resources for educators and students. Free to use in educational settings.
                    </p>

                    <div className="grid sm:grid-cols-3 gap-4">
                        {downloads.map((item) => (
                            <button
                                key={item.name}
                                className="flex items-center gap-3 p-4 bg-slate-50 dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-blue-500 transition-colors text-left group"
                                onClick={() => alert("Downloads coming soon! This is a placeholder.")}
                            >
                                <div className="w-10 h-10 rounded-lg bg-green-100 dark:bg-green-900/30 flex items-center justify-center text-green-600 dark:text-green-400">
                                    <Download className="w-5 h-5" />
                                </div>
                                <div>
                                    <h4 className="font-medium group-hover:text-blue-600 transition-colors">{item.name}</h4>
                                    <span className="text-xs text-slate-500">{item.size}</span>
                                </div>
                            </button>
                        ))}
                    </div>

                    <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
                        <h4 className="font-semibold text-blue-800 dark:text-blue-200 mb-1">For Educators</h4>
                        <p className="text-sm text-blue-700 dark:text-blue-300">
                            These materials are designed for classroom use. If you'd like custom materials
                            or lesson plans for your specific curriculum, please reach out.
                        </p>
                    </div>
                </div>
            </section>

            {/* SDG Alignment (CSO) */}
            <section className="py-12 bg-slate-50 dark:bg-slate-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-2xl font-bold mb-4">UN SDG Alignment</h2>
                    <p className="text-slate-600 dark:text-slate-400 mb-6">
                        This educational platform supports the following Sustainable Development Goals:
                    </p>

                    <div className="grid sm:grid-cols-3 gap-4">
                        <div className="bg-white dark:bg-slate-900 rounded-xl p-6 border border-slate-200 dark:border-slate-700">
                            <div className="text-3xl mb-2">🔌</div>
                            <h3 className="font-bold text-yellow-600">SDG 7</h3>
                            <h4 className="font-semibold mb-2">Affordable & Clean Energy</h4>
                            <p className="text-sm text-slate-600 dark:text-slate-400">
                                Education on renewable integration and storage technologies.
                            </p>
                        </div>
                        <div className="bg-white dark:bg-slate-900 rounded-xl p-6 border border-slate-200 dark:border-slate-700">
                            <div className="text-3xl mb-2">🌍</div>
                            <h3 className="font-bold text-green-600">SDG 13</h3>
                            <h4 className="font-semibold mb-2">Climate Action</h4>
                            <p className="text-sm text-slate-600 dark:text-slate-400">
                                Understanding grid decarbonization pathways.
                            </p>
                        </div>
                        <div className="bg-white dark:bg-slate-900 rounded-xl p-6 border border-slate-200 dark:border-slate-700">
                            <div className="text-3xl mb-2">📚</div>
                            <h3 className="font-bold text-blue-600">SDG 4</h3>
                            <h4 className="font-semibold mb-2">Quality Education</h4>
                            <p className="text-sm text-slate-600 dark:text-slate-400">
                                Free, accessible clean energy education for all.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Open Source */}
            <section className="py-12 bg-white dark:bg-slate-900">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <Github className="w-12 h-12 mx-auto mb-4 text-slate-400" />
                    <h2 className="text-xl font-bold mb-2">Open Source</h2>
                    <p className="text-slate-600 dark:text-slate-400 mb-4">
                        This platform is open source. Contributions are welcome.
                    </p>
                    <a
                        href="#"
                        className="inline-flex items-center gap-2 px-4 py-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-lg font-medium hover:opacity-90 transition-opacity"
                    >
                        <Github className="w-4 h-4" />
                        View on GitHub
                    </a>
                </div>
            </section>
        </div>
    );
}
