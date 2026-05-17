"use client";

/**
 * Quiz Component
 * Interactive multiple-choice quiz with instant feedback
 */

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Check,
    X,
    ChevronRight,
    RotateCcw,
    Trophy,
    AlertCircle
} from "lucide-react";
import { QuizQuestion, updateProgress } from "@/lib/lmsData";

interface QuizComponentProps {
    moduleId: string;
    moduleTitle: string;
    questions: QuizQuestion[];
    onComplete?: (score: number) => void;
}

export default function QuizComponent({
    moduleId,
    moduleTitle,
    questions,
    onComplete
}: QuizComponentProps) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
    const [showResult, setShowResult] = useState(false);
    const [answers, setAnswers] = useState<(number | null)[]>(
        new Array(questions.length).fill(null)
    );
    const [quizCompleted, setQuizCompleted] = useState(false);

    const currentQuestion = questions[currentIndex];
    const isCorrect = selectedAnswer === currentQuestion.correctAnswer;
    const score = answers.filter((a, i) => a === questions[i].correctAnswer).length;
    const percentage = Math.round((score / questions.length) * 100);
    const passed = percentage >= 70;

    const handleAnswer = (index: number) => {
        if (showResult) return;
        setSelectedAnswer(index);
        setShowResult(true);

        const newAnswers = [...answers];
        newAnswers[currentIndex] = index;
        setAnswers(newAnswers);
    };

    const handleNext = () => {
        if (currentIndex < questions.length - 1) {
            setCurrentIndex(currentIndex + 1);
            setSelectedAnswer(null);
            setShowResult(false);
        } else {
            // Quiz complete
            setQuizCompleted(true);
            updateProgress(moduleId, percentage);
            onComplete?.(percentage);
        }
    };

    const handleRetry = () => {
        setCurrentIndex(0);
        setSelectedAnswer(null);
        setShowResult(false);
        setAnswers(new Array(questions.length).fill(null));
        setQuizCompleted(false);
    };

    if (quizCompleted) {
        return (
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-8 text-center"
            >
                <div className={`w-20 h-20 mx-auto rounded-full flex items-center justify-center mb-6 ${passed ? "bg-green-100 dark:bg-green-900/30" : "bg-amber-100 dark:bg-amber-900/30"
                    }`}>
                    {passed ? (
                        <Trophy className="w-10 h-10 text-green-500" />
                    ) : (
                        <AlertCircle className="w-10 h-10 text-amber-500" />
                    )}
                </div>

                <h2 className="text-2xl font-bold mb-2">
                    {passed ? "Congratulations!" : "Keep Learning!"}
                </h2>

                <p className="text-slate-600 dark:text-slate-400 mb-4">
                    You scored <span className="font-bold text-lg">{score}/{questions.length}</span> ({percentage}%)
                </p>

                <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-3 mb-6">
                    <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${percentage}%` }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className={`h-3 rounded-full ${passed ? "bg-green-500" : "bg-amber-500"}`}
                    />
                </div>

                {passed ? (
                    <p className="text-green-600 dark:text-green-400 mb-6">
                        ✓ Module completed! You can now proceed to the next module.
                    </p>
                ) : (
                    <p className="text-amber-600 dark:text-amber-400 mb-6">
                        You need 70% to pass. Review the material and try again!
                    </p>
                )}

                <div className="flex justify-center gap-4">
                    <button
                        onClick={handleRetry}
                        className="inline-flex items-center gap-2 px-6 py-3 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 font-semibold rounded-xl hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
                    >
                        <RotateCcw className="w-5 h-5" />
                        Retry Quiz
                    </button>
                </div>
            </motion.div>
        );
    }

    return (
        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden">
            {/* Header */}
            <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-700 bg-gradient-to-r from-blue-500 to-indigo-600 text-white">
                <div className="flex items-center justify-between">
                    <h2 className="text-lg font-bold">{moduleTitle} Quiz</h2>
                    <span className="text-sm text-white/80">
                        Question {currentIndex + 1} of {questions.length}
                    </span>
                </div>
                <div className="w-full bg-white/20 rounded-full h-2 mt-3">
                    <div
                        className="h-2 bg-white rounded-full transition-all duration-300"
                        style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
                    />
                </div>
            </div>

            {/* Question */}
            <div className="p-6">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={currentIndex}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                    >
                        <h3 className="text-xl font-semibold mb-6">
                            {currentQuestion.question}
                        </h3>

                        <div className="space-y-3">
                            {currentQuestion.options.map((option, index) => {
                                let buttonClass = "border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-700";
                                let iconClass = null;

                                if (showResult) {
                                    if (index === currentQuestion.correctAnswer) {
                                        buttonClass = "border-green-500 bg-green-50 dark:bg-green-900/20";
                                        iconClass = <Check className="w-5 h-5 text-green-500" />;
                                    } else if (index === selectedAnswer && !isCorrect) {
                                        buttonClass = "border-red-500 bg-red-50 dark:bg-red-900/20";
                                        iconClass = <X className="w-5 h-5 text-red-500" />;
                                    }
                                } else if (selectedAnswer === index) {
                                    buttonClass = "border-blue-500 bg-blue-50 dark:bg-blue-900/20";
                                }

                                return (
                                    <button
                                        key={index}
                                        onClick={() => handleAnswer(index)}
                                        disabled={showResult}
                                        className={`w-full text-left px-4 py-3 rounded-xl border-2 transition-all flex items-center justify-between ${buttonClass} ${showResult ? "cursor-default" : "cursor-pointer"}`}
                                    >
                                        <span className="flex items-center gap-3">
                                            <span className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-700 flex items-center justify-center text-sm font-medium">
                                                {String.fromCharCode(65 + index)}
                                            </span>
                                            {option}
                                        </span>
                                        {iconClass}
                                    </button>
                                );
                            })}
                        </div>

                        {/* Explanation */}
                        <AnimatePresence>
                            {showResult && (
                                <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: "auto" }}
                                    exit={{ opacity: 0, height: 0 }}
                                    className="mt-6"
                                >
                                    <div className={`p-4 rounded-xl ${isCorrect
                                            ? "bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800"
                                            : "bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800"
                                        }`}>
                                        <div className="flex items-start gap-2">
                                            {isCorrect ? (
                                                <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                                            ) : (
                                                <X className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
                                            )}
                                            <div>
                                                <p className={`font-medium ${isCorrect ? "text-green-700 dark:text-green-300" : "text-amber-700 dark:text-amber-300"}`}>
                                                    {isCorrect ? "Correct!" : "Not quite"}
                                                </p>
                                                <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                                                    {currentQuestion.explanation}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Footer */}
            {showResult && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="px-6 py-4 border-t border-slate-200 dark:border-slate-700 flex justify-end"
                >
                    <button
                        onClick={handleNext}
                        className="inline-flex items-center gap-2 px-6 py-2.5 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors"
                    >
                        {currentIndex < questions.length - 1 ? (
                            <>
                                Next Question
                                <ChevronRight className="w-5 h-5" />
                            </>
                        ) : (
                            <>
                                See Results
                                <Trophy className="w-5 h-5" />
                            </>
                        )}
                    </button>
                </motion.div>
            )}
        </div>
    );
}
