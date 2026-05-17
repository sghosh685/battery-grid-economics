"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Zap, Thermometer, Clock } from "lucide-react";

export default function DegradationSimulator() {
    const [cycles, setCycles] = useState(500);
    const [temperature, setTemperature] = useState(25); // °C
    const [chargingSpeed, setChargingSpeed] = useState(1); // 1 = normal, 2 = fast
    const canvasRef = useRef<HTMLCanvasElement>(null);

    // Calculate capacity based on parameters
    const calculateCapacity = (cycle: number, temp: number, speed: number) => {
        // Base degradation: ~20% loss over 1000 cycles
        const baseLoss = 0.0002 * cycle;

        // Temperature effect: accelerates above 35°C, slows below 20°C
        const tempFactor = temp > 35 ? 1 + (temp - 35) * 0.02 : temp < 20 ? 0.9 : 1;

        // Fast charging effect: ~10% more degradation
        const speedFactor = speed === 2 ? 1.1 : 1;

        const totalLoss = baseLoss * tempFactor * speedFactor;
        return Math.max(0.6, 1 - totalLoss); // Minimum 60% capacity
    };

    const currentCapacity = calculateCapacity(cycles, temperature, chargingSpeed);

    // Draw degradation curve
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
        const padding = { top: 20, right: 20, bottom: 40, left: 50 };
        const chartWidth = width - padding.left - padding.right;
        const chartHeight = height - padding.top - padding.bottom;

        // Clear
        ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue("--card") || "#f8fafc";
        ctx.fillRect(0, 0, width, height);

        // Grid lines
        ctx.strokeStyle = "#e2e8f0";
        ctx.lineWidth = 0.5;
        for (let i = 0; i <= 4; i++) {
            const y = padding.top + (i / 4) * chartHeight;
            ctx.beginPath();
            ctx.moveTo(padding.left, y);
            ctx.lineTo(width - padding.right, y);
            ctx.stroke();

            const value = 100 - (i * 10);
            ctx.fillStyle = "#64748b";
            ctx.font = "11px system-ui";
            ctx.textAlign = "right";
            ctx.fillText(`${value}%`, padding.left - 8, y + 4);
        }

        // X-axis labels
        ctx.textAlign = "center";
        for (let i = 0; i <= 4; i++) {
            const x = padding.left + (i / 4) * chartWidth;
            const cycleValue = i * 500;
            ctx.fillText(`${cycleValue}`, x, height - 10);
        }
        ctx.fillText("Charge Cycles", width / 2, height - 2);

        // Draw normal degradation curve
        ctx.beginPath();
        ctx.strokeStyle = "#94a3b8";
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 5]);
        for (let c = 0; c <= 2000; c += 20) {
            const x = padding.left + (c / 2000) * chartWidth;
            const capacity = calculateCapacity(c, 25, 1);
            const y = padding.top + (1 - capacity) * chartHeight / 0.4; // Scale to show 60-100%
            if (c === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }
        ctx.stroke();
        ctx.setLineDash([]);

        // Draw current settings curve
        ctx.beginPath();
        ctx.strokeStyle = "#3b82f6";
        ctx.lineWidth = 3;
        for (let c = 0; c <= 2000; c += 20) {
            const x = padding.left + (c / 2000) * chartWidth;
            const capacity = calculateCapacity(c, temperature, chargingSpeed);
            const y = padding.top + (1 - capacity) * chartHeight / 0.4;
            if (c === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }
        ctx.stroke();

        // Current position marker
        const currentX = padding.left + (cycles / 2000) * chartWidth;
        const currentY = padding.top + (1 - currentCapacity) * chartHeight / 0.4;

        ctx.beginPath();
        ctx.fillStyle = "#3b82f6";
        ctx.arc(currentX, currentY, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.fillStyle = "#ffffff";
        ctx.arc(currentX, currentY, 4, 0, Math.PI * 2);
        ctx.fill();

        // Legend
        ctx.fillStyle = "#64748b";
        ctx.font = "11px system-ui";
        ctx.textAlign = "left";

        ctx.setLineDash([5, 5]);
        ctx.beginPath();
        ctx.strokeStyle = "#94a3b8";
        ctx.moveTo(padding.left, padding.top - 5);
        ctx.lineTo(padding.left + 25, padding.top - 5);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillText("Normal (25°C, slow charge)", padding.left + 30, padding.top - 2);

        ctx.beginPath();
        ctx.strokeStyle = "#3b82f6";
        ctx.lineWidth = 2;
        ctx.moveTo(padding.left + 180, padding.top - 5);
        ctx.lineTo(padding.left + 205, padding.top - 5);
        ctx.stroke();
        ctx.fillStyle = "#3b82f6";
        ctx.fillText("Your settings", padding.left + 210, padding.top - 2);

    }, [cycles, temperature, chargingSpeed, currentCapacity]);

    return (
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-700">
            {/* Chart */}
            <canvas ref={canvasRef} className="w-full h-[250px] mb-6" />

            {/* Controls */}
            <div className="grid md:grid-cols-3 gap-6 mb-6">
                <div>
                    <label className="flex items-center gap-2 text-sm font-medium mb-2">
                        <Clock className="w-4 h-4 text-blue-500" />
                        Charge Cycles: {cycles}
                    </label>
                    <input
                        type="range"
                        min="0"
                        max="2000"
                        step="50"
                        value={cycles}
                        onChange={(e) => setCycles(parseInt(e.target.value))}
                        className="w-full"
                    />
                    <p className="text-xs text-slate-500 mt-1">
                        ~{Math.round(cycles / 365 * 1)} year(s) of daily charging
                    </p>
                </div>

                <div>
                    <label className="flex items-center gap-2 text-sm font-medium mb-2">
                        <Thermometer className="w-4 h-4 text-red-500" />
                        Temperature: {temperature}°C
                    </label>
                    <input
                        type="range"
                        min="10"
                        max="50"
                        value={temperature}
                        onChange={(e) => setTemperature(parseInt(e.target.value))}
                        className="w-full"
                    />
                    <p className="text-xs text-slate-500 mt-1">
                        {temperature > 35 ? "⚠️ High temp accelerates degradation" : temperature < 20 ? "❄️ Cold slows degradation" : "✓ Optimal range"}
                    </p>
                </div>

                <div>
                    <label className="flex items-center gap-2 text-sm font-medium mb-2">
                        <Zap className="w-4 h-4 text-yellow-500" />
                        Charging Speed
                    </label>
                    <div className="flex gap-2">
                        <button
                            onClick={() => setChargingSpeed(1)}
                            className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors ${chargingSpeed === 1
                                    ? "bg-blue-500 text-white"
                                    : "bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700"
                                }`}
                        >
                            Slow
                        </button>
                        <button
                            onClick={() => setChargingSpeed(2)}
                            className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors ${chargingSpeed === 2
                                    ? "bg-yellow-500 text-white"
                                    : "bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700"
                                }`}
                        >
                            Fast ⚡
                        </button>
                    </div>
                    <p className="text-xs text-slate-500 mt-1">
                        {chargingSpeed === 2 ? "⚠️ Fast charging causes more wear" : "✓ Slower is gentler"}
                    </p>
                </div>
            </div>

            {/* Result */}
            <motion.div
                key={`${cycles}-${temperature}-${chargingSpeed}`}
                initial={{ scale: 0.95 }}
                animate={{ scale: 1 }}
                className="bg-slate-50 dark:bg-slate-800 rounded-xl p-6 text-center"
            >
                <div className="text-sm text-slate-500 mb-2">Battery Capacity Remaining</div>
                <div className={`text-5xl font-bold mb-2 ${currentCapacity > 0.8 ? "text-green-500" :
                        currentCapacity > 0.7 ? "text-yellow-500" : "text-red-500"
                    }`}>
                    {Math.round(currentCapacity * 100)}%
                </div>
                <div className="text-sm text-slate-600 dark:text-slate-400">
                    {currentCapacity > 0.8
                        ? "Excellent condition! Battery is healthy."
                        : currentCapacity > 0.7
                            ? "Good condition. Some wear visible."
                            : "Consider replacement. Noticeable capacity loss."}
                </div>
            </motion.div>
        </div>
    );
}
