"use client";

/**
 * Learn Dashboard Page
 * Central hub for learning progress and quizzes
 */

import { motion } from "framer-motion";
import Link from "next/link";
import {
    GraduationCap,
    BookOpen,
    Award,
    ChevronRight,
    Sparkles
} from "lucide-react";
import ProgressTracker from "@/components/ProgressTracker";
import CertificateGenerator from "@/components/CertificateGenerator";
import ProgressExport from "@/components/ProgressExport";
import { calculateOverallProgress, MODULES } from "@/lib/lmsData";

export default function LearnPage() {
    const overall = calculateOverallProgress();

    return (
        <div className="min-h-screen pt-20">
            {/* Hero Section */}
            <section className="py-16 bg-gradient-to-br from-blue-600 via-indigo-700 to-purple-800 text-white relative overflow-hidden">
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute inset-0" style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
                    }} />
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center"
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm text-sm mb-6">
                            <GraduationCap className="w-4 h-4" />
                            Learning Dashboard
                        </div>
                        <h1 className="text-4xl sm:text-5xl font-bold mb-4">
                            Master Battery + Grid Economics
                        </h1>
                        <p className="text-xl text-white/80 max-w-2xl mx-auto mb-8">
                            Complete quizzes to test your knowledge and earn your certificate.
                        </p>

                        {/* Quick Stats */}
                        <div className="flex flex-wrap justify-center gap-8">
                            <div className="text-center">
                                <div className="text-4xl font-bold">{MODULES.length}</div>
                                <div className="text-white/70 text-sm">Modules</div>
                            </div>
                            <div className="text-center">
                                <div className="text-4xl font-bold">24</div>
                                <div className="text-white/70 text-sm">Questions</div>
                            </div>
                            <div className="text-center">
                                <div className="text-4xl font-bold">{overall.percentage}%</div>
                                <div className="text-white/70 text-sm">Your Progress</div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Main Content */}
            <section className="py-12 bg-slate-50 dark:bg-slate-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-3 gap-8">
                        {/* Progress Tracker */}
                        <div className="lg:col-span-2">
                            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                                <BookOpen className="w-6 h-6 text-blue-500" />
                                Your Modules
                            </h2>
                            <ProgressTracker />
                        </div>

                        {/* Sidebar */}
                        <div className="space-y-6">
                            {/* Certificate Section */}
                            <div>
                                <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                                    <Award className="w-6 h-6 text-green-500" />
                                    Certificate
                                </h2>
                                <CertificateGenerator />
                            </div>

                            {/* Quick Links */}
                            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
                                <h3 className="font-bold mb-4 flex items-center gap-2">
                                    <Sparkles className="w-5 h-5 text-amber-500" />
                                    Quick Actions
                                </h3>
                                <div className="space-y-2">
                                    <Link
                                        href="/grid-challenge"
                                        className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                                    >
                                        <span className="text-sm">Review Grid Basics</span>
                                        <ChevronRight className="w-4 h-4 text-slate-400" />
                                    </Link>
                                    <Link
                                        href="/battery-solutions"
                                        className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                                    >
                                        <span className="text-sm">Explore Battery Tech</span>
                                        <ChevronRight className="w-4 h-4 text-slate-400" />
                                    </Link>
                                    <Link
                                        href="/v2g"
                                        className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                                    >
                                        <span className="text-sm">Learn V2G</span>
                                        <ChevronRight className="w-4 h-4 text-slate-400" />
                                    </Link>
                                    <Link
                                        href="/glossary"
                                        className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                                    >
                                        <span className="text-sm">Browse Glossary</span>
                                        <ChevronRight className="w-4 h-4 text-slate-400" />
                                    </Link>
                                </div>
                            </div>

                            {/* Tips */}
                            <div className="bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 rounded-2xl border border-amber-200 dark:border-amber-800 p-6">
                                <h3 className="font-bold mb-2 text-amber-700 dark:text-amber-300">
                                    💡 Pro Tip
                                </h3>
                                <p className="text-sm text-amber-600 dark:text-amber-400">
                                    Review each module page before taking the quiz.
                                    You need 70% to pass and 80% overall completion for your certificate!
                                </p>
                            </div>

                            {/* Data Backup */}
                            <ProgressExport />
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-12 bg-white dark:bg-slate-900">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-2xl font-bold mb-4">Ready to Learn?</h2>
                    <p className="text-slate-600 dark:text-slate-400 mb-6">
                        Start with Module 1 to build a strong foundation, or jump to any topic that interests you.
                    </p>
                    <div className="flex flex-wrap justify-center gap-4">
                        <Link
                            href="/learn/grid-challenge/quiz"
                            className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors"
                        >
                            Start First Quiz
                            <ChevronRight className="w-5 h-5" />
                        </Link>
                        <Link
                            href="/instructor-guide"
                            className="inline-flex items-center gap-2 px-6 py-3 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold rounded-xl hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                        >
                            Instructor Guide
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
