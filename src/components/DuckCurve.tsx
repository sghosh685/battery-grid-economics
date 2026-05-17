"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";

// Duck curve data - net demand throughout the day
const generateDuckCurveData = () => {
    const hours = [];
    for (let hour = 0; hour < 24; hour++) {
        // Total demand (typical daily pattern)
        let demand = 22000; // base demand in MW

        // Morning ramp
        if (hour >= 5 && hour <= 9) {
            demand += (hour - 5) * 2000;
        }
        // Daytime plateau
        else if (hour > 9 && hour < 17) {
            demand += 8000;
        }
        // Evening peak
        else if (hour >= 17 && hour <= 21) {
            const peakOffset = hour <= 19 ? (hour - 17) * 3000 : (21 - hour) * 2000;
            demand += 8000 + peakOffset;
        }
        // Night decline
        else if (hour > 21) {
            demand += Math.max(0, (24 - hour) * 1500);
        }

        // Solar generation (bell curve centered at noon)
        let solar = 0;
        if (hour >= 6 && hour <= 18) {
            const solarPeak = 14000; // MW at peak
            const hourFromNoon = Math.abs(hour - 12);
            solar = solarPeak * Math.cos((hourFromNoon / 6) * (Math.PI / 2));
        }

        // Net demand = demand - solar
        const netDemand = demand - solar;

        hours.push({
            hour,
            demand,
            solar,
            netDemand,
            label: hour === 0 ? "12am" : hour === 12 ? "12pm" : hour < 12 ? `${hour}am` : `${hour - 12}pm`,
        });
    }
    return hours;
};

export default function DuckCurve() {
    const [currentHour, setCurrentHour] = useState(12);
    const [isPlaying, setIsPlaying] = useState(false);
    const [data] = useState(generateDuckCurveData);
    const canvasRef = useRef<HTMLCanvasElement>(null);

    // Draw the curve
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const rect = canvas.getBoundingClientRect();
        canvas.width = rect.width * 2;
        canvas.height = rect.height * 2;
        ctx.scale(2, 2);

        const width = rect.width;
        const height = rect.height;
        const padding = { top: 40, right: 20, bottom: 50, left: 60 };
        const chartWidth = width - padding.left - padding.right;
        const chartHeight = height - padding.top - padding.bottom;

        // Clear
        ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue("--background") || "#ffffff";
        ctx.fillRect(0, 0, width, height);

        // Find min/max for scaling
        const maxValue = Math.max(...data.map(d => Math.max(d.demand, d.netDemand)));
        const minValue = Math.min(...data.map(d => d.netDemand));
        const range = maxValue - minValue;

        const xScale = (hour: number) => padding.left + (hour / 23) * chartWidth;
        const yScale = (value: number) => padding.top + chartHeight - ((value - minValue) / range) * chartHeight;

        // Grid lines
        ctx.strokeStyle = "#e2e8f0";
        ctx.lineWidth = 0.5;
        for (let i = 0; i <= 5; i++) {
            const y = padding.top + (i / 5) * chartHeight;
            ctx.beginPath();
            ctx.moveTo(padding.left, y);
            ctx.lineTo(width - padding.right, y);
            ctx.stroke();

            // Y-axis labels
            const value = Math.round(maxValue - (i / 5) * range);
            ctx.fillStyle = "#64748b";
            ctx.font = "11px system-ui";
            ctx.textAlign = "right";
            ctx.fillText(`${(value / 1000).toFixed(0)}k MW`, padding.left - 8, y + 4);
        }

        // X-axis labels
        ctx.textAlign = "center";
        for (let i = 0; i < 24; i += 4) {
            const x = xScale(i);
            ctx.fillText(data[i].label, x, height - 10);
        }

        // Draw total demand line
        ctx.beginPath();
        ctx.strokeStyle = "#94a3b8";
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 5]);
        data.forEach((d, i) => {
            const x = xScale(d.hour);
            const y = yScale(d.demand);
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        });
        ctx.stroke();
        ctx.setLineDash([]);

        // Draw solar generation area
        ctx.beginPath();
        ctx.fillStyle = "rgba(251, 191, 36, 0.3)";
        let startedSolar = false;
        data.forEach((d, i) => {
            if (d.solar > 0) {
                const x = xScale(d.hour);
                const yDemand = yScale(d.demand);
                const yNet = yScale(d.netDemand);
                if (!startedSolar) {
                    ctx.moveTo(x, yDemand);
                    startedSolar = true;
                }
                ctx.lineTo(x, yNet);
            }
        });
        // Close the solar area
        for (let i = data.length - 1; i >= 0; i--) {
            if (data[i].solar > 0) {
                const x = xScale(data[i].hour);
                const yDemand = yScale(data[i].demand);
                ctx.lineTo(x, yDemand);
            }
        }
        ctx.fill();

        // Draw net demand (duck curve)
        ctx.beginPath();
        ctx.strokeStyle = "#3b82f6";
        ctx.lineWidth = 3;
        data.forEach((d, i) => {
            const x = xScale(d.hour);
            const y = yScale(d.netDemand);
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        });
        ctx.stroke();

        // Current hour indicator
        const currentData = data[currentHour];
        const cx = xScale(currentHour);
        const cy = yScale(currentData.netDemand);

        // Vertical line
        ctx.beginPath();
        ctx.strokeStyle = "#ef4444";
        ctx.lineWidth = 1;
        ctx.setLineDash([3, 3]);
        ctx.moveTo(cx, padding.top);
        ctx.lineTo(cx, height - padding.bottom);
        ctx.stroke();
        ctx.setLineDash([]);

        // Current point
        ctx.beginPath();
        ctx.fillStyle = "#ef4444";
        ctx.arc(cx, cy, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.fillStyle = "#ffffff";
        ctx.arc(cx, cy, 4, 0, Math.PI * 2);
        ctx.fill();

        // Legend
        const legendY = padding.top - 20;
        ctx.font = "12px system-ui";

        // Total demand
        ctx.beginPath();
        ctx.strokeStyle = "#94a3b8";
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 5]);
        ctx.moveTo(padding.left, legendY);
        ctx.lineTo(padding.left + 30, legendY);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = "#64748b";
        ctx.textAlign = "left";
        ctx.fillText("Total Demand", padding.left + 35, legendY + 4);

        // Net demand
        ctx.beginPath();
        ctx.strokeStyle = "#3b82f6";
        ctx.lineWidth = 3;
        ctx.moveTo(padding.left + 140, legendY);
        ctx.lineTo(padding.left + 170, legendY);
        ctx.stroke();
        ctx.fillStyle = "#3b82f6";
        ctx.fillText("Net Demand (Duck)", padding.left + 175, legendY + 4);

        // Solar
        ctx.fillStyle = "rgba(251, 191, 36, 0.5)";
        ctx.fillRect(padding.left + 320, legendY - 6, 20, 12);
        ctx.fillStyle = "#d97706";
        ctx.fillText("Solar Generation", padding.left + 345, legendY + 4);

    }, [data, currentHour]);

    // Auto-play animation
    useEffect(() => {
        if (!isPlaying) return;

        const interval = setInterval(() => {
            setCurrentHour(h => (h + 1) % 24);
        }, 500);

        return () => clearInterval(interval);
    }, [isPlaying]);

    const currentData = data[currentHour];

    return (
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700">
            <div className="mb-6">
                <canvas
                    ref={canvasRef}
                    className="w-full h-[300px] sm:h-[400px]"
                />
            </div>

            {/* Controls */}
            <div className="space-y-4">
                <div className="flex items-center gap-4">
                    <button
                        onClick={() => setIsPlaying(!isPlaying)}
                        className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-medium"
                    >
                        {isPlaying ? "⏸ Pause" : "▶ Play"}
                    </button>
                    <div className="flex-1">
                        <input
                            type="range"
                            min="0"
                            max="23"
                            value={currentHour}
                            onChange={(e) => {
                                setIsPlaying(false);
                                setCurrentHour(parseInt(e.target.value));
                            }}
                            className="w-full"
                        />
                    </div>
                    <span className="text-lg font-mono font-bold w-16 text-right">
                        {currentData.label}
                    </span>
                </div>

                {/* Current stats */}
                <div className="grid grid-cols-3 gap-4">
                    <motion.div
                        key={`demand-${currentHour}`}
                        initial={{ scale: 0.95 }}
                        animate={{ scale: 1 }}
                        className="bg-slate-100 dark:bg-slate-700 rounded-xl p-4 text-center"
                    >
                        <div className="text-sm text-slate-500 dark:text-slate-400 mb-1">Total Demand</div>
                        <div className="text-xl font-bold">{(currentData.demand / 1000).toFixed(1)}k MW</div>
                    </motion.div>
                    <motion.div
                        key={`solar-${currentHour}`}
                        initial={{ scale: 0.95 }}
                        animate={{ scale: 1 }}
                        className="bg-yellow-100 dark:bg-yellow-900/30 rounded-xl p-4 text-center"
                    >
                        <div className="text-sm text-yellow-600 dark:text-yellow-400 mb-1">Solar Output</div>
                        <div className="text-xl font-bold text-yellow-700 dark:text-yellow-300">
                            {(currentData.solar / 1000).toFixed(1)}k MW
                        </div>
                    </motion.div>
                    <motion.div
                        key={`net-${currentHour}`}
                        initial={{ scale: 0.95 }}
                        animate={{ scale: 1 }}
                        className="bg-blue-100 dark:bg-blue-900/30 rounded-xl p-4 text-center"
                    >
                        <div className="text-sm text-blue-600 dark:text-blue-400 mb-1">Net Demand</div>
                        <div className="text-xl font-bold text-blue-700 dark:text-blue-300">
                            {(currentData.netDemand / 1000).toFixed(1)}k MW
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
