"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { GraduationCap, BookOpen, Clock, Users, Target, FileText, CheckCircle, ArrowRight, Download } from "lucide-react";

const modules = [
    {
        title: "Module 1: The Grid Challenge",
        duration: "45 min",
        objectives: [
            "Understand how electricity grids balance supply and demand",
            "Explain the Duck Curve and its implications for solar",
            "Identify challenges of integrating variable renewables",
        ],
        activities: [
            "Interactive Duck Curve visualization",
            "Grid frequency simulation discussion",
        ],
        discussionPrompts: [
            "Why can't we store electricity easily?",
            "What happens when supply doesn't match demand?",
        ],
    },
    {
        title: "Module 2: Battery Solutions",
        duration: "60 min",
        objectives: [
            "Compare different battery chemistries (LFP, NMC, etc.)",
            "Understand battery degradation and lifecycle",
            "Evaluate trade-offs in energy storage",
        ],
        activities: [
            "Interactive periodic table exploration",
            "Degradation simulator exercise",
            "Thermal management simulation",
        ],
        discussionPrompts: [
            "Why do EVs use different batteries than grid storage?",
            "What environmental concerns exist with battery mining?",
        ],
    },
    {
        title: "Module 3: Grid Simulator",
        duration: "45 min",
        objectives: [
            "Build a virtual power grid with multiple sources",
            "Balance supply and demand under different scenarios",
            "Understand the role of baseload vs. peaking power",
        ],
        activities: [
            "Drag-and-drop grid building exercise",
            "Weather scenario challenges",
            "Cost optimization competition",
        ],
        discussionPrompts: [
            "What's the cheapest way to power a grid?",
            "When does storage make economic sense?",
        ],
    },
    {
        title: "Module 4: LCOE Calculator",
        duration: "30 min",
        objectives: [
            "Calculate Levelized Cost of Energy for technologies",
            "Understand the impact of IRA tax credits",
            "Compare technologies on CO₂ emissions",
        ],
        activities: [
            "LCOE comparison exercises",
            "IRA incentive impact analysis",
            "Share results with classmates",
        ],
        discussionPrompts: [
            "Why has solar LCOE dropped 90% since 2010?",
            "Are subsidies the right way to drive clean energy?",
        ],
    },
    {
        title: "Module 5: Case Studies",
        duration: "90 min (30 min each)",
        objectives: [
            "Analyze real-world grid successes and failures",
            "Connect theory to practice with applied examples",
            "Discuss policy implications",
        ],
        activities: [
            "Case study reading and discussion",
            "Group analysis of lessons learned",
            "Debate: Policy vs. Technology solutions",
        ],
        discussionPrompts: [
            "South Australia: How did Tesla's bet change the world?",
            "Texas: What failed — gas, wind, or the grid itself?",
            "California: Is regulation the key to storage?",
        ],
    },
    {
        title: "Module 6: Live Grid Dashboard",
        duration: "30 min",
        objectives: [
            "Interpret real-time grid data (demand, supply, price)",
            "Understand carbon intensity and its variations",
            "Compare different grid regions (CAISO, ERCOT, PJM)",
        ],
        activities: [
            "Live dashboard exploration",
            "Region comparison exercise",
            "Optimal EV charging time analysis",
        ],
        discussionPrompts: [
            "When is the cleanest time to charge an EV?",
            "Why do ERCOT prices spike more than CAISO?",
            "How can businesses use real-time data for sustainability?",
        ],
    },
    {
        title: "Module 7: V2G & Bidirectional Charging",
        duration: "45 min",
        objectives: [
            "Explain V2G, V2H, and V2L technologies",
            "Identify V2G-capable vehicles and their specifications",
            "Calculate potential savings from bidirectional charging",
        ],
        activities: [
            "Interactive V2G simulator exploration",
            "Vehicle compatibility research project",
            "Peak shaving savings calculation exercise",
        ],
        discussionPrompts: [
            "Should automakers prioritize V2G over faster charging?",
            "Could EVs replace home battery systems like Powerwall?",
            "What's blocking wider V2G adoption?",
        ],
    },
];

export default function InstructorGuidePage() {
    return (
        <div className="min-h-screen pt-20">
            {/* Hero */}
            <section className="py-16 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm text-sm mb-6">
                            <GraduationCap className="w-4 h-4" />
                            For Educators
                        </div>
                        <h1 className="text-4xl sm:text-5xl font-bold mb-4">
                            Instructor Guide
                        </h1>
                        <p className="text-xl text-white/80 max-w-2xl">
                            A complete teaching resource for using the Battery + Grid Economics
                            platform in your classroom, workshop, or training program.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Quick Stats */}
            <section className="py-8 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid sm:grid-cols-4 gap-4">
                        {[
                            { icon: BookOpen, label: "7 Modules", sublabel: "Complete curriculum" },
                            { icon: Clock, label: "5.5 Hours", sublabel: "Total content time" },
                            { icon: Users, label: "All Levels", sublabel: "High school to professional" },
                            { icon: Target, label: "21+ Objectives", sublabel: "Learning outcomes" },
                        ].map((stat, i) => (
                            <div key={i} className="flex items-center gap-3 p-4 bg-slate-50 dark:bg-slate-800 rounded-lg">
                                <stat.icon className="w-6 h-6 text-indigo-500" />
                                <div>
                                    <div className="font-semibold">{stat.label}</div>
                                    <div className="text-sm text-slate-500">{stat.sublabel}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* How to Use */}
            <section className="py-12 bg-slate-50 dark:bg-slate-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-2xl font-bold mb-6">How to Use This Platform</h2>
                    <div className="grid md:grid-cols-3 gap-6">
                        {[
                            {
                                title: "Self-Paced Learning",
                                desc: "Students can work through modules independently. The Progress Tracker shows their advancement.",
                                icon: Users,
                            },
                            {
                                title: "Classroom Integration",
                                desc: "Project the simulators for group discussion. Use discussion questions for structured debates.",
                                icon: GraduationCap,
                            },
                            {
                                title: "Assessment Ready",
                                desc: "Each case study has TL;DR summaries and discussion questions suitable for assignments.",
                                icon: FileText,
                            },
                        ].map((item, i) => (
                            <div key={i} className="bg-white dark:bg-slate-900 rounded-xl p-6 border border-slate-200 dark:border-slate-700">
                                <item.icon className="w-8 h-8 text-indigo-500 mb-4" />
                                <h3 className="font-semibold mb-2">{item.title}</h3>
                                <p className="text-sm text-slate-600 dark:text-slate-400">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Module Details */}
            <section className="py-12 bg-white dark:bg-slate-900">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-2xl font-bold mb-8">Module Overview</h2>
                    <div className="space-y-6">
                        {modules.map((module, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="bg-slate-50 dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700"
                            >
                                <div className="flex items-center justify-between mb-4">
                                    <h3 className="text-lg font-semibold">{module.title}</h3>
                                    <span className="px-3 py-1 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 text-sm rounded-full">
                                        {module.duration}
                                    </span>
                                </div>

                                <div className="grid md:grid-cols-3 gap-6">
                                    <div>
                                        <h4 className="font-medium text-sm text-slate-500 mb-2">Learning Objectives</h4>
                                        <ul className="space-y-1">
                                            {module.objectives.map((obj, j) => (
                                                <li key={j} className="flex items-start gap-2 text-sm">
                                                    <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                                                    {obj}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                    <div>
                                        <h4 className="font-medium text-sm text-slate-500 mb-2">Activities</h4>
                                        <ul className="space-y-1">
                                            {module.activities.map((act, j) => (
                                                <li key={j} className="flex items-start gap-2 text-sm">
                                                    <span className="text-indigo-500">•</span>
                                                    {act}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                    <div>
                                        <h4 className="font-medium text-sm text-slate-500 mb-2">Discussion Prompts</h4>
                                        <ul className="space-y-1">
                                            {module.discussionPrompts.map((prompt, j) => (
                                                <li key={j} className="text-sm italic text-slate-600 dark:text-slate-400">
                                                    "{prompt}"
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-12 bg-indigo-600 text-white">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-2xl font-bold mb-4">Ready to Start Teaching?</h2>
                    <p className="text-indigo-100 mb-6">
                        Explore the modules and see how the platform can enhance your curriculum.
                    </p>
                    <div className="flex flex-wrap justify-center gap-4">
                        <Link
                            href="/grid-challenge"
                            className="inline-flex items-center gap-2 px-6 py-3 bg-white text-indigo-600 font-semibold rounded-xl hover:bg-indigo-50 transition-colors"
                        >
                            Start with Module 1
                            <ArrowRight className="w-5 h-5" />
                        </Link>
                        <button
                            onClick={() => window.print()}
                            className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-500 text-white font-semibold rounded-xl hover:bg-indigo-400 transition-colors"
                        >
                            <Download className="w-5 h-5" />
                            Print This Guide
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
}
