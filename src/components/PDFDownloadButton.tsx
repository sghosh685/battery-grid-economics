"use client";

/**
 * PDF Download Button Component (Content Strategist requirement)
 * Provides downloadable PDF versions of case studies
 */

import { useState } from "react";
import { Download, Check, Loader2 } from "lucide-react";

interface PDFDownloadButtonProps {
    title: string;
    description?: string;
    fileName: string;
    className?: string;
}

export default function PDFDownloadButton({
    title,
    description,
    fileName,
    className = "",
}: PDFDownloadButtonProps) {
    const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");

    const handleDownload = async () => {
        setStatus("loading");

        // Simulate PDF generation delay
        await new Promise((resolve) => setTimeout(resolve, 1500));

        // In production, this would:
        // 1. Call an API endpoint to generate PDF
        // 2. Or use a client-side library like jsPDF or html2pdf
        // 3. Or link to pre-generated static PDFs

        // For now, trigger browser print as PDF
        if (typeof window !== "undefined") {
            // Store current scroll position
            const scrollPos = window.scrollY;

            // Trigger print dialog (user can save as PDF)
            window.print();

            // Restore scroll position after print dialog closes
            setTimeout(() => {
                window.scrollTo(0, scrollPos);
            }, 100);
        }

        setStatus("success");

        // Reset after 2 seconds
        setTimeout(() => setStatus("idle"), 2000);
    };

    return (
        <button
            onClick={handleDownload}
            disabled={status === "loading"}
            className={`group flex items-center gap-3 px-4 py-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg hover:bg-green-100 dark:hover:bg-green-900/30 transition-colors disabled:opacity-50 ${className}`}
            aria-label={`Download ${title} as PDF`}
        >
            <div className="w-10 h-10 rounded-lg bg-green-100 dark:bg-green-900/50 flex items-center justify-center text-green-600 dark:text-green-400">
                {status === "loading" ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                ) : status === "success" ? (
                    <Check className="w-5 h-5" />
                ) : (
                    <Download className="w-5 h-5 group-hover:translate-y-0.5 transition-transform" />
                )}
            </div>
            <div className="text-left">
                <div className="font-medium text-green-800 dark:text-green-200">
                    {status === "loading"
                        ? "Preparing PDF..."
                        : status === "success"
                            ? "Print Dialog Opened!"
                            : title}
                </div>
                {description && status === "idle" && (
                    <div className="text-sm text-green-600 dark:text-green-400">
                        {description}
                    </div>
                )}
            </div>
        </button>
    );
}

/**
 * Case Study PDF Section Component
 * Adds a download section to case study pages
 */
interface CaseStudyPDFSectionProps {
    caseStudyTitle: string;
    fileName: string;
}

export function CaseStudyPDFSection({
    caseStudyTitle,
    fileName,
}: CaseStudyPDFSectionProps) {
    return (
        <section className="py-8 bg-slate-50 dark:bg-slate-800/50 no-print">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div>
                        <h3 className="font-semibold text-lg">Download for Offline Use</h3>
                        <p className="text-sm text-slate-600 dark:text-slate-400">
                            Save this case study as a PDF for classroom or reference use.
                        </p>
                    </div>
                    <PDFDownloadButton
                        title={`Download ${caseStudyTitle}`}
                        description="Print to PDF"
                        fileName={fileName}
                    />
                </div>
            </div>
        </section>
    );
}
