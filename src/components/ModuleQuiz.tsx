"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, XCircle, Trophy, RotateCcw, Share2, Loader2, ChevronLeft, ChevronRight } from "lucide-react";

interface Question {
    question: string;
    options: string[];
    correct: number;
    explanation: string;
}

interface ModuleQuizProps {
    questions: Question[];
    moduleName: string;
}

export default function ModuleQuiz({ questions, moduleName }: ModuleQuizProps) {
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
    const [showExplanation, setShowExplanation] = useState(false);
    const [answers, setAnswers] = useState<Record<number, number>>({});
    const [isComplete, setIsComplete] = useState(false);
    const [isGenerating, setIsGenerating] = useState(false);
    const [focusedOption, setFocusedOption] = useState(0);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const optionRefs = useRef<(HTMLButtonElement | null)[]>([]);
    const nextButtonRef = useRef<HTMLButtonElement>(null);

    // Calculate score from answers
    const score = Object.entries(answers).filter(
        ([qIndex, aIndex]) => questions[parseInt(qIndex)].correct === aIndex
    ).length;

    const handleAnswer = (index: number) => {
        if (selectedAnswer !== null) return;

        setSelectedAnswer(index);
        setShowExplanation(true);
        setAnswers(prev => ({ ...prev, [currentQuestion]: index }));

        // Focus the next button after answering
        setTimeout(() => nextButtonRef.current?.focus(), 100);
    };

    const nextQuestion = () => {
        if (currentQuestion < questions.length - 1) {
            setCurrentQuestion(currentQuestion + 1);
            // Check if we've already answered this question
            const previousAnswer = answers[currentQuestion + 1];
            if (previousAnswer !== undefined) {
                setSelectedAnswer(previousAnswer);
                setShowExplanation(true);
            } else {
                setSelectedAnswer(null);
                setShowExplanation(false);
            }
            setFocusedOption(0);
        } else {
            setIsComplete(true);
        }
    };

    const previousQuestion = () => {
        if (currentQuestion > 0) {
            setCurrentQuestion(currentQuestion - 1);
            // Restore previous answer state
            const previousAnswer = answers[currentQuestion - 1];
            if (previousAnswer !== undefined) {
                setSelectedAnswer(previousAnswer);
                setShowExplanation(true);
            } else {
                setSelectedAnswer(null);
                setShowExplanation(false);
            }
            setFocusedOption(0);
        }
    };

    const resetQuiz = () => {
        setCurrentQuestion(0);
        setSelectedAnswer(null);
        setShowExplanation(false);
        setAnswers({});
        setIsComplete(false);
        setFocusedOption(0);
    };

    // Keyboard navigation handler
    const handleKeyDown = useCallback((e: KeyboardEvent) => {
        if (isComplete) return;

        const optionsCount = questions[currentQuestion].options.length;

        switch (e.key) {
            case "ArrowDown":
            case "ArrowRight":
                e.preventDefault();
                setFocusedOption(prev => (prev + 1) % optionsCount);
                break;
            case "ArrowUp":
            case "ArrowLeft":
                e.preventDefault();
                setFocusedOption(prev => (prev - 1 + optionsCount) % optionsCount);
                break;
            case "Enter":
            case " ":
                if (selectedAnswer === null && document.activeElement?.getAttribute("data-option-index")) {
                    e.preventDefault();
                    handleAnswer(focusedOption);
                }
                break;
        }
    }, [currentQuestion, isComplete, selectedAnswer, focusedOption, questions]);

    // Focus first option on question change
    useEffect(() => {
        if (!isComplete && selectedAnswer === null) {
            optionRefs.current[focusedOption]?.focus();
        }
    }, [currentQuestion, isComplete, selectedAnswer, focusedOption]);

    // Register keyboard event listener
    useEffect(() => {
        document.addEventListener("keydown", handleKeyDown);
        return () => document.removeEventListener("keydown", handleKeyDown);
    }, [handleKeyDown]);

    const generateScoreCard = async (): Promise<Blob | null> => {
        const canvas = canvasRef.current;
        if (!canvas) return null;

        const ctx = canvas.getContext("2d");
        if (!ctx) return null;

        // Social media optimal size
        canvas.width = 1200;
        canvas.height = 630;

        // Create gradient background
        const gradient = ctx.createLinearGradient(0, 0, 1200, 630);
        gradient.addColorStop(0, "#0f172a");
        gradient.addColorStop(0.5, "#1e3a8a");
        gradient.addColorStop(1, "#065f46");
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, 1200, 630);

        // Add subtle grid pattern
        ctx.strokeStyle = "rgba(255, 255, 255, 0.03)";
        ctx.lineWidth = 1;
        for (let x = 0; x < 1200; x += 40) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, 630);
            ctx.stroke();
        }
        for (let y = 0; y < 630; y += 40) {
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(1200, y);
            ctx.stroke();
        }

        // Add glow effect behind score
        const glowGradient = ctx.createRadialGradient(600, 280, 0, 600, 280, 200);
        glowGradient.addColorStop(0, "rgba(59, 130, 246, 0.3)");
        glowGradient.addColorStop(1, "rgba(59, 130, 246, 0)");
        ctx.fillStyle = glowGradient;
        ctx.fillRect(0, 0, 1200, 630);

        // Draw decorative circles
        ctx.strokeStyle = "rgba(16, 185, 129, 0.2)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(100, 100, 80, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(1100, 530, 60, 0, Math.PI * 2);
        ctx.stroke();

        // Trophy icon (simple drawn version)
        ctx.fillStyle = "#fbbf24";
        ctx.beginPath();
        ctx.moveTo(580, 100);
        ctx.lineTo(620, 100);
        ctx.lineTo(625, 130);
        ctx.lineTo(600, 150);
        ctx.lineTo(575, 130);
        ctx.closePath();
        ctx.fill();
        // Trophy base
        ctx.fillRect(590, 150, 20, 15);
        ctx.fillRect(580, 165, 40, 8);

        // Module name
        ctx.font = "bold 28px system-ui, -apple-system, sans-serif";
        ctx.fillStyle = "#94a3b8";
        ctx.textAlign = "center";
        ctx.fillText(moduleName.toUpperCase(), 600, 220);

        // "I SCORED" text
        ctx.font = "24px system-ui, -apple-system, sans-serif";
        ctx.fillStyle = "#e2e8f0";
        ctx.fillText("I SCORED", 600, 270);

        // Score display (large)
        const percent = (score / questions.length) * 100;
        const scoreColor = percent === 100 ? "#fbbf24" : percent >= 80 ? "#10b981" : percent >= 60 ? "#3b82f6" : "#f59e0b";

        ctx.font = "bold 120px system-ui, -apple-system, sans-serif";
        ctx.fillStyle = scoreColor;
        ctx.fillText(`${score}/${questions.length}`, 600, 380);

        // Score percentage
        ctx.font = "bold 32px system-ui, -apple-system, sans-serif";
        ctx.fillStyle = "#94a3b8";
        ctx.fillText(`${Math.round(percent)}% Correct`, 600, 430);

        // Achievement message
        const getMessage = () => {
            if (percent === 100) return "🏆 Perfect Score!";
            if (percent >= 80) return "⭐ Excellent!";
            if (percent >= 60) return "👍 Good Job!";
            return "📚 Keep Learning!";
        };
        ctx.font = "bold 28px system-ui, -apple-system, sans-serif";
        ctx.fillStyle = "#ffffff";
        ctx.fillText(getMessage(), 600, 480);

        // Brand footer
        ctx.font = "20px system-ui, -apple-system, sans-serif";
        ctx.fillStyle = "#64748b";
        ctx.fillText("Modern Energy Systems | Battery + Grid Economics", 600, 550);

        // Website URL
        ctx.font = "16px system-ui, -apple-system, sans-serif";
        ctx.fillStyle = "#475569";
        ctx.fillText("Test your knowledge at modernenergyedu.com", 600, 580);

        // Convert to blob
        return new Promise((resolve) => {
            canvas.toBlob((blob) => resolve(blob), "image/png", 1.0);
        });
    };

    const shareScore = async () => {
        setIsGenerating(true);

        try {
            const blob = await generateScoreCard();
            if (!blob) {
                setIsGenerating(false);
                return;
            }

            const fileName = `${moduleName.toLowerCase().replace(/\s+/g, "-")}-score.png`;
            const file = new File([blob], fileName, { type: "image/png" });

            // Check if Web Share API with files is supported
            const canShareFiles = typeof navigator.share === "function" &&
                typeof navigator.canShare === "function" &&
                navigator.canShare({ files: [file] });

            if (canShareFiles) {
                try {
                    await navigator.share({
                        title: `${moduleName} Quiz Score`,
                        text: `🎓 I scored ${score}/${questions.length} on the ${moduleName} quiz!`,
                        files: [file]
                    });
                } catch {
                    // Share was cancelled - that's fine, user already saw the share dialog
                }
            } else {
                // Download the image directly
                const url = URL.createObjectURL(blob);
                const link = document.createElement("a");
                link.href = url;
                link.download = fileName;
                link.style.display = "none";
                document.body.appendChild(link);

                // Small delay for Safari
                setTimeout(() => {
                    link.click();
                    setTimeout(() => {
                        document.body.removeChild(link);
                        URL.revokeObjectURL(url);
                    }, 100);
                }, 50);
            }
        } catch (err) {
            console.error("Error generating score card:", err);
        } finally {
            setIsGenerating(false);
        }
    };

    const getScoreMessage = () => {
        const percent = (score / questions.length) * 100;
        if (percent === 100) return { emoji: "🏆", message: "Perfect score! You're an expert!" };
        if (percent >= 80) return { emoji: "⭐", message: "Excellent! Great understanding!" };
        if (percent >= 60) return { emoji: "👍", message: "Good job! Keep learning!" };
        return { emoji: "📚", message: "Keep studying! You'll get there!" };
    };

    if (isComplete) {
        const { emoji, message } = getScoreMessage();

        return (
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white dark:bg-slate-900 rounded-2xl p-8 border border-slate-200 dark:border-slate-700 text-center"
            >
                <div className="text-6xl mb-4">{emoji}</div>
                <h3 className="text-2xl font-bold mb-2">Quiz Complete!</h3>
                <p className="text-lg text-slate-600 dark:text-slate-400 mb-4">{message}</p>

                <div className="inline-flex items-center gap-2 px-6 py-3 bg-blue-100 dark:bg-blue-900/30 rounded-xl mb-6">
                    <Trophy className="w-6 h-6 text-yellow-500" />
                    <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                        {score} / {questions.length}
                    </span>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                    <button
                        onClick={resetQuiz}
                        className="flex items-center gap-2 px-4 py-2 bg-slate-100 dark:bg-slate-800 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                    >
                        <RotateCcw className="w-4 h-4" />
                        Try Again
                    </button>
                    <button
                        onClick={shareScore}
                        disabled={isGenerating}
                        className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors disabled:opacity-70"
                    >
                        {isGenerating ? (
                            <>
                                <Loader2 className="w-4 h-4 animate-spin" />
                                Generating...
                            </>
                        ) : (
                            <>
                                <Share2 className="w-4 h-4" />
                                Share Score
                            </>
                        )}
                    </button>
                </div>

                {/* Hidden canvas for generating score card */}
                <canvas ref={canvasRef} className="hidden" />
            </motion.div>
        );
    }

    const current = questions[currentQuestion];

    return (
        <div
            className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-700"
            role="region"
            aria-label={`Quiz: ${moduleName}`}
        >
            {/* Progress */}
            <div className="flex items-center justify-between mb-6">
                <span className="text-sm text-slate-500">
                    Question {currentQuestion + 1} of {questions.length}
                </span>
                <span className="text-sm font-medium text-blue-600 dark:text-blue-400">
                    Score: {score}/{currentQuestion + (selectedAnswer !== null ? 1 : 0)}
                </span>
            </div>

            <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full mb-6 overflow-hidden">
                <motion.div
                    className="h-full bg-blue-500"
                    initial={{ width: 0 }}
                    animate={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
                />
            </div>

            {/* Question */}
            <motion.div
                key={currentQuestion}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
            >
                <h3 className="text-xl font-semibold mb-6">{current.question}</h3>

                <div
                    className="space-y-3 mb-6"
                    role="radiogroup"
                    aria-label="Answer options"
                >
                    {current.options.map((option, index) => {
                        let styles = "bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:border-blue-500";
                        const isFocused = focusedOption === index && selectedAnswer === null;

                        if (selectedAnswer !== null) {
                            if (index === current.correct) {
                                styles = "bg-green-50 dark:bg-green-900/20 border-green-500";
                            } else if (index === selectedAnswer && selectedAnswer !== current.correct) {
                                styles = "bg-red-50 dark:bg-red-900/20 border-red-500";
                            }
                        }

                        return (
                            <button
                                key={index}
                                ref={el => { optionRefs.current[index] = el; }}
                                onClick={() => handleAnswer(index)}
                                disabled={selectedAnswer !== null}
                                data-option-index={index}
                                role="radio"
                                aria-checked={selectedAnswer === index}
                                aria-label={`Option ${String.fromCharCode(65 + index)}: ${option}`}
                                className={`w-full p-4 rounded-xl border-2 text-left transition-all ${styles} ${selectedAnswer === null ? "cursor-pointer" : "cursor-default"} ${isFocused ? "ring-2 ring-blue-500 ring-offset-2 dark:ring-offset-slate-900" : ""}`}
                            >
                                <div className="flex items-center gap-3">
                                    <div className="w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0">
                                        {selectedAnswer !== null && index === current.correct && (
                                            <CheckCircle className="w-5 h-5 text-green-500" />
                                        )}
                                        {selectedAnswer !== null && index === selectedAnswer && selectedAnswer !== current.correct && (
                                            <XCircle className="w-5 h-5 text-red-500" />
                                        )}
                                        {selectedAnswer === null && (
                                            <span className="text-xs font-medium text-slate-400">
                                                {String.fromCharCode(65 + index)}
                                            </span>
                                        )}
                                    </div>
                                    <span>{option}</span>
                                </div>
                            </button>
                        );
                    })}
                </div>

                {/* Explanation */}
                <AnimatePresence>
                    {showExplanation && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="mb-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-200 dark:border-blue-800"
                        >
                            <h4 className="font-semibold text-blue-800 dark:text-blue-200 mb-1">Explanation</h4>
                            <p className="text-sm text-blue-700 dark:text-blue-300">{current.explanation}</p>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Navigation Buttons */}
                {selectedAnswer !== null && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="flex gap-3"
                    >
                        {currentQuestion > 0 && (
                            <button
                                onClick={previousQuestion}
                                className="flex items-center justify-center gap-2 px-4 py-3 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium rounded-xl hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                                aria-label="Go to previous question"
                            >
                                <ChevronLeft className="w-4 h-4" />
                                Previous
                            </button>
                        )}
                        <button
                            ref={nextButtonRef}
                            onClick={nextQuestion}
                            className="flex-1 flex items-center justify-center gap-2 py-3 bg-blue-500 text-white font-medium rounded-xl hover:bg-blue-600 transition-colors"
                            aria-label={currentQuestion < questions.length - 1 ? "Go to next question" : "See quiz results"}
                        >
                            {currentQuestion < questions.length - 1 ? "Next Question" : "See Results"}
                            {currentQuestion < questions.length - 1 && <ChevronRight className="w-4 h-4" />}
                        </button>
                    </motion.div>
                )}
            </motion.div>
        </div>
    );
}
