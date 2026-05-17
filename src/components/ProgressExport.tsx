"use client";

/**
 * Progress Export/Import Component
 * Allows users to export their learning progress and import from backup
 * Addresses Technical Leaders concern about localStorage-only persistence
 */

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Download, Upload, FileJson, AlertCircle, CheckCircle } from "lucide-react";
import { MODULES, getModuleProgress } from "@/lib/lmsData";

interface ProgressData {
    exportDate: string;
    version: string;
    modules: {
        moduleId: string;
        completed: boolean;
        score: number;
        answers: number[];
        timestamp?: string;
    }[];
}

export default function ProgressExport() {
    const [importing, setImporting] = useState(false);
    const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const exportProgress = () => {
        const progressData: ProgressData = {
            exportDate: new Date().toISOString(),
            version: "1.0",
            modules: MODULES.map(module => {
                const progress = getModuleProgress(module.id);
                return {
                    moduleId: module.id,
                    completed: progress?.completed ?? false,
                    score: progress?.score ?? 0,
                    answers: []
                };
            })
        };

        const blob = new Blob([JSON.stringify(progressData, null, 2)], {
            type: "application/json"
        });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `battery-grid-progress-${new Date().toISOString().split("T")[0]}.json`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);

        setMessage({ type: "success", text: "Progress exported successfully!" });
        setTimeout(() => setMessage(null), 3000);
    };

    const handleImport = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        setImporting(true);
        setMessage(null);

        try {
            const text = await file.text();
            const data: ProgressData = JSON.parse(text);

            // Validate structure
            if (!data.version || !Array.isArray(data.modules)) {
                throw new Error("Invalid file format");
            }

            // Import each module's progress (keeping higher scores)
            let imported = 0;
            data.modules.forEach(moduleData => {
                const currentProgress = getModuleProgress(moduleData.moduleId);
                const currentScore = currentProgress?.score ?? 0;
                const currentCompleted = currentProgress?.completed ?? false;

                // Only import if score is higher or module wasn't completed
                if (!currentCompleted || moduleData.score > currentScore) {
                    localStorage.setItem(
                        `quiz_progress_${moduleData.moduleId}`,
                        JSON.stringify({
                            completed: moduleData.completed,
                            score: moduleData.score,
                            answers: moduleData.answers
                        })
                    );
                    imported++;
                }
            });

            setMessage({
                type: "success",
                text: `Imported ${imported} module${imported !== 1 ? "s" : ""} successfully! Refresh to see changes.`
            });
        } catch (err) {
            setMessage({
                type: "error",
                text: "Failed to import: Invalid file format"
            });
        } finally {
            setImporting(false);
            // Reset file input
            if (fileInputRef.current) {
                fileInputRef.current.value = "";
            }
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4 border border-slate-200 dark:border-slate-700"
        >
            <div className="flex items-center gap-2 mb-3">
                <FileJson className="w-5 h-5 text-slate-500" />
                <h4 className="font-semibold text-slate-700 dark:text-slate-300">
                    Data Backup
                </h4>
            </div>

            <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">
                Export your progress to backup or transfer to another device.
            </p>

            <div className="flex gap-2">
                <button
                    onClick={exportProgress}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 bg-blue-500 text-white text-sm font-medium rounded-lg hover:bg-blue-600 transition-colors"
                >
                    <Download className="w-4 h-4" />
                    Export
                </button>

                <label className="flex-1">
                    <input
                        ref={fileInputRef}
                        type="file"
                        accept=".json"
                        onChange={handleImport}
                        className="hidden"
                        disabled={importing}
                    />
                    <span className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 text-sm font-medium rounded-lg hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors cursor-pointer">
                        <Upload className="w-4 h-4" />
                        {importing ? "Importing..." : "Import"}
                    </span>
                </label>
            </div>

            {/* Status Message */}
            {message && (
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`mt-3 flex items-center gap-2 p-2 rounded-lg text-sm ${message.type === "success"
                        ? "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300"
                        : "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300"
                        }`}
                >
                    {message.type === "success" ? (
                        <CheckCircle className="w-4 h-4 flex-shrink-0" />
                    ) : (
                        <AlertCircle className="w-4 h-4 flex-shrink-0" />
                    )}
                    {message.text}
                </motion.div>
            )}
        </motion.div>
    );
}
