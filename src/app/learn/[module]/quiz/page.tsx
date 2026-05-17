"use client";

/**
 * Dynamic Quiz Page
 * Handles quizzes for all modules
 */

import { useParams } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, BookOpen } from "lucide-react";
import QuizComponent from "@/components/QuizComponent";
import { MODULES } from "@/lib/lmsData";

export default function QuizPage() {
    const params = useParams();
    const moduleId = params.module as string;

    const module = MODULES.find(m => m.id === moduleId);

    if (!module) {
        return (
            <div className="min-h-screen pt-20 flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-2xl font-bold mb-4">Module Not Found</h1>
                    <Link
                        href="/learn"
                        className="text-blue-600 hover:underline"
                    >
                        Return to Learning Dashboard
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen pt-20 bg-slate-50 dark:bg-slate-800">
            {/* Header */}
            <section className="py-8 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-700">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <Link
                        href="/learn"
                        className="inline-flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-blue-600 mb-4"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Back to Learning Dashboard
                    </Link>

                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex items-center gap-4"
                    >
                        <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
                            <BookOpen className="w-7 h-7 text-white" />
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold">{module.title}</h1>
                            <p className="text-slate-600 dark:text-slate-400">
                                {module.questions.length} questions • ~{Math.ceil(module.questions.length * 1.5)} min
                            </p>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Quiz */}
            <section className="py-8">
                <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                    <QuizComponent
                        moduleId={module.id}
                        moduleTitle={module.title}
                        questions={module.questions}
                    />

                    {/* Review Link */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3 }}
                        className="mt-6 text-center"
                    >
                        <p className="text-sm text-slate-500 mb-2">
                            Need to review the material first?
                        </p>
                        <Link
                            href={module.path}
                            className="text-blue-600 hover:underline text-sm"
                        >
                            Go to {module.title} Module →
                        </Link>
                    </motion.div>
                </div>
            </section>
        </div>
    );
}
