"use client";

/**
 * Certificate Generator Component
 * Creates downloadable completion certificate with preview and sharing
 */

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Download, Award, Share2, Eye, Loader2 } from "lucide-react";
import { getAverageScore, calculateOverallProgress, MODULES } from "@/lib/lmsData";

export default function CertificateGenerator() {
    const [userName, setUserName] = useState("");
    const [userEmail, setUserEmail] = useState("");
    const [isGenerating, setIsGenerating] = useState(false);
    const [isSharing, setIsSharing] = useState(false);
    const [showPreview, setShowPreview] = useState(false);
    const [mounted, setMounted] = useState(false);
    const [overall, setOverall] = useState({ completed: 0, total: MODULES.length, percentage: 0 });
    const [averageScore, setAverageScore] = useState(0);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const previewCanvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        setMounted(true);
        setOverall(calculateOverallProgress());
        setAverageScore(getAverageScore());
    }, []);

    const isEligible = overall.percentage >= 80;

    // Draw certificate on a canvas context
    const drawCertificate = (ctx: CanvasRenderingContext2D, width: number, height: number) => {
        // Background gradient
        const gradient = ctx.createLinearGradient(0, 0, width, height);
        gradient.addColorStop(0, "#1e3a8a");
        gradient.addColorStop(1, "#3b82f6");
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, width, height);

        // White inner rectangle
        const margin = width * 0.033;
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(margin, margin, width - margin * 2, height - margin * 2);

        // Border
        ctx.strokeStyle = "#1e3a8a";
        ctx.lineWidth = 3;
        ctx.strokeRect(margin * 1.5, margin * 1.5, width - margin * 3, height - margin * 3);

        // Inner decorative border
        ctx.strokeStyle = "#93c5fd";
        ctx.lineWidth = 1;
        ctx.strokeRect(margin * 2, margin * 2, width - margin * 4, height - margin * 4);

        // Title
        ctx.fillStyle = "#1e3a8a";
        ctx.font = `bold ${width * 0.04}px Georgia, serif`;
        ctx.textAlign = "center";
        ctx.fillText("CERTIFICATE OF COMPLETION", width / 2, height * 0.2);

        // Decorative line
        ctx.beginPath();
        ctx.moveTo(width * 0.25, height * 0.225);
        ctx.lineTo(width * 0.75, height * 0.225);
        ctx.strokeStyle = "#3b82f6";
        ctx.lineWidth = 2;
        ctx.stroke();

        // "This certifies that"
        ctx.font = `italic ${width * 0.02}px Georgia, serif`;
        ctx.fillStyle = "#475569";
        ctx.fillText("This certifies that", width / 2, height * 0.3125);

        // Name
        ctx.font = `bold ${width * 0.047}px Georgia, serif`;
        ctx.fillStyle = "#1e3a8a";
        ctx.fillText(userName || "Your Name", width / 2, height * 0.4125);

        // Decorative line under name
        ctx.beginPath();
        ctx.moveTo(width * 0.29, height * 0.44);
        ctx.lineTo(width * 0.71, height * 0.44);
        ctx.strokeStyle = "#93c5fd";
        ctx.lineWidth = 1;
        ctx.stroke();

        // "has successfully completed"
        ctx.font = `italic ${width * 0.02}px Georgia, serif`;
        ctx.fillStyle = "#475569";
        ctx.fillText("has successfully completed", width / 2, height * 0.5125);

        // Course name
        ctx.font = `bold ${width * 0.03}px Georgia, serif`;
        ctx.fillStyle = "#1e3a8a";
        ctx.fillText("Battery + Grid Economics", width / 2, height * 0.5875);
        ctx.font = `${width * 0.02}px Georgia, serif`;
        ctx.fillText("Educational Program", width / 2, height * 0.6375);

        // Score
        ctx.font = `bold ${width * 0.023}px Arial, sans-serif`;
        ctx.fillStyle = "#059669";
        ctx.fillText(`Score: ${averageScore}%`, width / 2, height * 0.725);

        // Date
        const date = new Date().toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric"
        });
        ctx.font = `${width * 0.017}px Arial, sans-serif`;
        ctx.fillStyle = "#64748b";
        ctx.fillText(date, width / 2, height * 0.775);

        // Footer
        ctx.font = `${width * 0.013}px Arial, sans-serif`;
        ctx.fillStyle = "#94a3b8";
        ctx.fillText("Modern Energy Systems Education", width / 2, height * 0.875);
    };

    // Generate preview
    const generatePreview = () => {
        const canvas = previewCanvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        canvas.width = 600;
        canvas.height = 400;
        drawCertificate(ctx, 600, 400);
        setShowPreview(true);
    };

    // Update preview when name changes
    useEffect(() => {
        if (showPreview && previewCanvasRef.current) {
            const ctx = previewCanvasRef.current.getContext("2d");
            if (ctx) {
                drawCertificate(ctx, 600, 400);
            }
        }
    }, [userName, averageScore, showPreview]);

    const generateCertificate = async () => {
        if (!userName.trim() || !canvasRef.current) return;

        setIsGenerating(true);

        // Save completion data to localStorage
        if (userEmail.trim()) {
            const completionData = {
                email: userEmail.trim(),
                name: userName.trim(),
                date: new Date().toISOString(),
                avgScore: averageScore,
                modulesCompleted: overall.completed
            };
            localStorage.setItem("certificate_completion", JSON.stringify(completionData));
        }

        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        canvas.width = 1200;
        canvas.height = 800;
        drawCertificate(ctx, 1200, 800);

        // Download with robust cross-browser support
        const fileName = `certificate-${userName.toLowerCase().replace(/\s+/g, "-")}.png`;

        try {
            canvas.toBlob((blob) => {
                if (blob) {
                    const url = URL.createObjectURL(blob);
                    const link = document.createElement("a");
                    link.href = url;
                    link.download = fileName;
                    link.style.display = "none";
                    document.body.appendChild(link);

                    setTimeout(() => {
                        link.click();
                        setTimeout(() => {
                            document.body.removeChild(link);
                            URL.revokeObjectURL(url);
                        }, 150);
                    }, 100);
                } else {
                    const dataUrl = canvas.toDataURL("image/png");
                    const link = document.createElement("a");
                    link.href = dataUrl;
                    link.download = fileName;
                    link.click();
                }
                setIsGenerating(false);
            }, "image/png");
        } catch {
            const dataUrl = canvas.toDataURL("image/png");
            const link = document.createElement("a");
            link.href = dataUrl;
            link.download = fileName;
            link.click();
            setIsGenerating(false);
        }
    };

    const shareCertificate = async () => {
        if (!userName.trim() || !canvasRef.current) return;

        setIsSharing(true);

        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
            setIsSharing(false);
            return;
        }

        canvas.width = 1200;
        canvas.height = 800;
        drawCertificate(ctx, 1200, 800);

        try {
            const blob = await new Promise<Blob | null>((resolve) => {
                canvas.toBlob(resolve, "image/png");
            });

            if (!blob) {
                setIsSharing(false);
                return;
            }

            const fileName = `certificate-${userName.toLowerCase().replace(/\s+/g, "-")}.png`;
            const file = new File([blob], fileName, { type: "image/png" });

            const canShareFiles = typeof navigator.share === "function" &&
                typeof navigator.canShare === "function" &&
                navigator.canShare({ files: [file] });

            if (canShareFiles) {
                try {
                    await navigator.share({
                        title: "Battery + Grid Economics Certificate",
                        text: `🎓 ${userName} completed the Battery + Grid Economics program with ${averageScore}% score!`,
                        files: [file]
                    });
                } catch {
                    // Share cancelled
                }
            } else {
                // Fallback to download
                const url = URL.createObjectURL(blob);
                const link = document.createElement("a");
                link.href = url;
                link.download = fileName;
                link.style.display = "none";
                document.body.appendChild(link);

                setTimeout(() => {
                    link.click();
                    setTimeout(() => {
                        document.body.removeChild(link);
                        URL.revokeObjectURL(url);
                    }, 100);
                }, 50);
            }
        } catch (err) {
            console.error("Error sharing certificate:", err);
        } finally {
            setIsSharing(false);
        }
    };

    // Show loading skeleton during SSR/hydration
    if (!mounted) {
        return (
            <div className="bg-slate-100 dark:bg-slate-800 rounded-2xl p-6 animate-pulse h-48" />
        );
    }

    if (!isEligible) {
        return (
            <div className="bg-amber-50 dark:bg-amber-900/20 rounded-2xl border border-amber-200 dark:border-amber-800 p-6 text-center">
                <Award className="w-12 h-12 text-amber-500 mx-auto mb-4" />
                <h3 className="text-lg font-bold text-amber-700 dark:text-amber-300 mb-2">
                    Certificate Locked
                </h3>
                <p className="text-amber-600 dark:text-amber-400">
                    Complete 80% of modules to unlock your certificate.
                    <br />
                    Current progress: <strong>{overall.percentage}%</strong>
                </p>
            </div>
        );
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-2xl border border-green-200 dark:border-green-800 p-6"
        >
            <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-green-500 flex items-center justify-center">
                    <Award className="w-6 h-6 text-white" />
                </div>
                <div>
                    <h3 className="text-lg font-bold text-green-700 dark:text-green-300">
                        Congratulations! 🎉
                    </h3>
                    <p className="text-sm text-green-600 dark:text-green-400">
                        You&apos;ve earned your certificate
                    </p>
                </div>
            </div>

            <div className="space-y-4">
                {/* Email field - optional */}
                <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                        Email <span className="text-slate-400 font-normal">(optional)</span>
                    </label>
                    <input
                        type="email"
                        value={userEmail}
                        onChange={(e) => setUserEmail(e.target.value)}
                        placeholder="your.email@example.com"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-green-500 outline-none"
                    />
                </div>

                {/* Name field - required */}
                <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                        Your Name <span className="text-red-500">*</span>
                    </label>
                    <input
                        type="text"
                        value={userName}
                        onChange={(e) => {
                            setUserName(e.target.value);
                            if (showPreview) generatePreview();
                        }}
                        placeholder="Enter your full name"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-green-500 outline-none"
                    />
                </div>

                {/* Preview Button */}
                {userName.trim() && !showPreview && (
                    <button
                        onClick={generatePreview}
                        className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium rounded-xl hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                    >
                        <Eye className="w-4 h-4" />
                        Preview Certificate
                    </button>
                )}

                {/* Certificate Preview */}
                {showPreview && (
                    <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 shadow-lg">
                        <canvas
                            ref={previewCanvasRef}
                            className="w-full h-auto"
                            style={{ maxWidth: "100%" }}
                        />
                    </div>
                )}

                {/* Action Buttons */}
                <div className="flex gap-3">
                    <button
                        onClick={generateCertificate}
                        disabled={!userName.trim() || isGenerating}
                        className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 bg-green-600 text-white font-semibold rounded-xl hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {isGenerating ? (
                            <>
                                <Loader2 className="w-5 h-5 animate-spin" />
                                Generating...
                            </>
                        ) : (
                            <>
                                <Download className="w-5 h-5" />
                                Download
                            </>
                        )}
                    </button>
                    <button
                        onClick={shareCertificate}
                        disabled={!userName.trim() || isSharing}
                        className="inline-flex items-center justify-center gap-2 px-4 py-3 bg-blue-500 text-white font-semibold rounded-xl hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        aria-label="Share certificate"
                    >
                        {isSharing ? (
                            <Loader2 className="w-5 h-5 animate-spin" />
                        ) : (
                            <Share2 className="w-5 h-5" />
                        )}
                    </button>
                </div>

                <p className="text-xs text-center text-slate-500">
                    Average Score: {averageScore}% • Modules Completed: {overall.completed}/{overall.total}
                </p>
            </div>

            {/* Hidden canvas for full-size certificate generation */}
            <canvas ref={canvasRef} className="hidden" />
        </motion.div>
    );
}
