"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, ThumbsUp, ThumbsDown, Send } from "lucide-react";

export default function FeedbackWidget() {
    const [isOpen, setIsOpen] = useState(false);
    const [step, setStep] = useState<"initial" | "details" | "thanks">("initial");
    const [rating, setRating] = useState<"positive" | "negative" | null>(null);
    const [feedback, setFeedback] = useState("");
    const [hasInteracted, setHasInteracted] = useState(false);

    // Show prompt after 30 seconds if user hasn't interacted
    useEffect(() => {
        const timer = setTimeout(() => {
            if (!hasInteracted) {
                // Could show a subtle prompt here
            }
        }, 30000);
        return () => clearTimeout(timer);
    }, [hasInteracted]);

    const handleRating = (type: "positive" | "negative") => {
        setRating(type);
        setHasInteracted(true);
        setStep("details");
    };

    const handleSubmit = () => {
        // In production, send to analytics/backend
        console.log({ rating, feedback, page: window.location.pathname });
        setStep("thanks");
        setTimeout(() => {
            setIsOpen(false);
            setStep("initial");
            setRating(null);
            setFeedback("");
        }, 2000);
    };

    return (
        <>
            {/* Floating Button */}
            <motion.button
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 2 }}
                onClick={() => setIsOpen(true)}
                className="fixed bottom-6 right-6 z-40 w-12 h-12 bg-blue-500 hover:bg-blue-600 text-white rounded-full shadow-lg flex items-center justify-center transition-colors"
                aria-label="Open feedback widget"
            >
                <MessageCircle className="w-5 h-5" />
            </motion.button>

            {/* Feedback Panel */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.95 }}
                        className="fixed bottom-20 right-6 z-50 w-80 bg-white dark:bg-slate-800 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 overflow-hidden"
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between p-4 border-b border-slate-200 dark:border-slate-700">
                            <h3 className="font-semibold">Feedback</h3>
                            <button
                                onClick={() => setIsOpen(false)}
                                className="p-1 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                                aria-label="Close feedback"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        {/* Content */}
                        <div className="p-4">
                            {step === "initial" && (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="text-center"
                                >
                                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
                                        How is this content?
                                    </p>
                                    <div className="flex items-center justify-center gap-4">
                                        <button
                                            onClick={() => handleRating("positive")}
                                            className="flex items-center gap-2 px-6 py-3 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 rounded-xl hover:bg-green-200 dark:hover:bg-green-900/50 transition-colors"
                                        >
                                            <ThumbsUp className="w-5 h-5" />
                                            Helpful
                                        </button>
                                        <button
                                            onClick={() => handleRating("negative")}
                                            className="flex items-center gap-2 px-6 py-3 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 rounded-xl hover:bg-red-200 dark:hover:bg-red-900/50 transition-colors"
                                        >
                                            <ThumbsDown className="w-5 h-5" />
                                            Needs work
                                        </button>
                                    </div>
                                </motion.div>
                            )}

                            {step === "details" && (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                >
                                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">
                                        {rating === "positive"
                                            ? "Great! What did you like most?"
                                            : "Thanks! What could be improved?"}
                                    </p>
                                    <textarea
                                        value={feedback}
                                        onChange={(e) => setFeedback(e.target.value)}
                                        placeholder="Share your thoughts (optional)..."
                                        className="w-full p-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm resize-none focus:ring-2 focus:ring-blue-500 outline-none"
                                        rows={3}
                                    />
                                    <button
                                        onClick={handleSubmit}
                                        className="w-full mt-3 flex items-center justify-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-medium"
                                    >
                                        <Send className="w-4 h-4" />
                                        Submit Feedback
                                    </button>
                                </motion.div>
                            )}

                            {step === "thanks" && (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="text-center py-4"
                                >
                                    <div className="text-4xl mb-2">🙏</div>
                                    <p className="font-medium">Thank you!</p>
                                    <p className="text-sm text-slate-500">Your feedback helps improve this content.</p>
                                </motion.div>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
