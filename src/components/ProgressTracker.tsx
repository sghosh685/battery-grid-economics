"use client";

/**
 * Progress Tracker Component
 * Visual display of module completion progress
 */

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
    Check,
    Circle,
    PlayCircle,
    Zap,
    Battery,
    BookOpen,
    Radio,
    Car
} from "lucide-react";
import {
    MODULES,
    getProgress,
    calculateOverallProgress,
    UserProgress
} from "@/lib/lmsData";

const iconMap: Record<string, React.ElementType> = {
    Zap: Zap,
    Battery: Battery,
    PlayCircle: PlayCircle,
    BookOpen: BookOpen,
    Radio: Radio,
    Car: Car
};

interface ProgressTrackerProps {
    showQuizLinks?: boolean;
}

export default function ProgressTracker({ showQuizLinks = true }: ProgressTrackerProps) {
    const [mounted, setMounted] = useState(false);
    const [progress, setProgress] = useState<UserProgress[]>([]);
    const [overall, setOverall] = useState({ completed: 0, total: MODULES.length, percentage: 0 });

    useEffect(() => {
        setMounted(true);
        setProgress(getProgress());
        setOverall(calculateOverallProgress());
    }, []);

    const getModuleProgress = (moduleId: string): UserProgress | undefined => {
        return progress.find(p => p.moduleId === moduleId);
    };

    // Show loading skeleton during SSR/hydration
    if (!mounted) {
        return (
            <div className="space-y-6 animate-pulse">
                <div className="bg-slate-200 dark:bg-slate-700 rounded-2xl h-32" />
                {MODULES.map((module) => (
                    <div key={module.id} className="bg-slate-100 dark:bg-slate-800 rounded-xl h-20" />
                ))}
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Overall Progress */}
            <div className="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-2xl p-6 text-white">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-bold">Your Progress</h3>
                    <span className="text-2xl font-bold">{overall.percentage}%</span>
                </div>
                <div className="w-full bg-white/20 rounded-full h-3">
                    <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${overall.percentage}%` }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="h-3 bg-white rounded-full"
                    />
                </div>
                <p className="text-sm text-white/80 mt-2">
                    {overall.completed} of {overall.total} modules completed
                </p>
            </div>

            {/* Module List */}
            <div className="space-y-3">
                {MODULES.map((module, index) => {
                    const moduleProgress = getModuleProgress(module.id);
                    const Icon = iconMap[module.icon] || Circle;
                    const isCompleted = moduleProgress?.completed;
                    const hasAttempted = moduleProgress?.score !== null;

                    return (
                        <motion.div
                            key={module.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.05 }}
                            className={`p-4 rounded-xl border-2 transition-all ${isCompleted
                                ? "border-green-500 bg-green-50 dark:bg-green-900/20"
                                : hasAttempted
                                    ? "border-amber-500 bg-amber-50 dark:bg-amber-900/20"
                                    : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800"
                                }`}
                        >
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${isCompleted
                                        ? "bg-green-500 text-white"
                                        : hasAttempted
                                            ? "bg-amber-500 text-white"
                                            : "bg-slate-100 dark:bg-slate-700 text-slate-500"
                                        }`}>
                                        {isCompleted ? (
                                            <Check className="w-5 h-5" />
                                        ) : (
                                            <Icon className="w-5 h-5" />
                                        )}
                                    </div>
                                    <div>
                                        <h4 className="font-semibold">{module.title}</h4>
                                        <p className="text-sm text-slate-500">{module.duration}</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3">
                                    {hasAttempted && (
                                        <span className={`text-sm font-medium ${isCompleted ? "text-green-600" : "text-amber-600"
                                            }`}>
                                            {moduleProgress?.score}%
                                        </span>
                                    )}
                                    {showQuizLinks && (
                                        <Link
                                            href={`/learn/${module.id}/quiz`}
                                            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${isCompleted
                                                ? "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 hover:bg-green-200"
                                                : "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 hover:bg-blue-200"
                                                }`}
                                        >
                                            {isCompleted ? "Retake" : hasAttempted ? "Retry" : "Start Quiz"}
                                        </Link>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    );
                })}
            </div>
        </div>
    );
}
