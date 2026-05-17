"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Thermometer, AlertTriangle, Shield, Fan, Cpu, Info } from "lucide-react";

export default function ThermalManagement() {
    const [temperature, setTemperature] = useState(25);
    const [chargingPower, setChargingPower] = useState(50); // kW
    const [coolingActive, setCoolingActive] = useState(true);
    const canvasRef = useRef<HTMLCanvasElement>(null);

    // Calculate thermal state
    const heatGenerated = chargingPower * 0.04; // 4% of power becomes heat
    const coolingCapacity = coolingActive ? 3 : 0.5; // kW of cooling
    const netHeat = heatGenerated - coolingCapacity;
    const equilibriumTemp = 25 + (netHeat / 0.5); // Simplified thermal model

    // Temperature zones
    const getZone = (temp: number) => {
        if (temp < 15) return { label: "Too Cold", color: "text-blue-500", bg: "bg-blue-100", risk: "Reduced capacity, slower charging" };
        if (temp <= 35) return { label: "Optimal", color: "text-green-500", bg: "bg-green-100", risk: "Best performance and longevity" };
        if (temp <= 45) return { label: "Warm", color: "text-yellow-500", bg: "bg-yellow-100", risk: "Accelerated degradation" };
        if (temp <= 60) return { label: "Hot", color: "text-orange-500", bg: "bg-orange-100", risk: "Significant capacity loss, safety concern" };
        return { label: "Critical", color: "text-red-500", bg: "bg-red-100", risk: "Thermal runaway risk!" };
    };

    const zone = getZone(temperature);

    // Draw temperature gauge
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
        const centerX = width / 2;
        const centerY = height - 20;
        const radius = Math.min(width, height) - 40;

        // Clear
        ctx.clearRect(0, 0, width, height);

        // Draw arc background
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius / 2, Math.PI, 0, false);
        ctx.lineWidth = 30;
        ctx.strokeStyle = "#e2e8f0";
        ctx.stroke();

        // Temperature zones
        const zones = [
            { start: 0, end: 0.15, color: "#3b82f6" },   // Cold
            { start: 0.15, end: 0.5, color: "#22c55e" }, // Optimal
            { start: 0.5, end: 0.6, color: "#eab308" },  // Warm
            { start: 0.6, end: 0.8, color: "#f97316" },  // Hot
            { start: 0.8, end: 1, color: "#ef4444" },    // Critical
        ];

        zones.forEach(z => {
            ctx.beginPath();
            ctx.arc(centerX, centerY, radius / 2, Math.PI + (z.start * Math.PI), Math.PI + (z.end * Math.PI), false);
            ctx.lineWidth = 28;
            ctx.strokeStyle = z.color;
            ctx.stroke();
        });

        // Current temperature needle
        const tempPercent = Math.min(1, Math.max(0, (temperature - 0) / 80));
        const angle = Math.PI + (tempPercent * Math.PI);
        const needleLength = radius / 2 - 20;

        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.lineTo(
            centerX + Math.cos(angle) * needleLength,
            centerY + Math.sin(angle) * needleLength
        );
        ctx.lineWidth = 3;
        ctx.strokeStyle = "#1f2937";
        ctx.stroke();

        // Center dot
        ctx.beginPath();
        ctx.arc(centerX, centerY, 8, 0, Math.PI * 2);
        ctx.fillStyle = "#1f2937";
        ctx.fill();

        // Labels
        ctx.font = "11px system-ui";
        ctx.fillStyle = "#64748b";
        ctx.textAlign = "center";
        ctx.fillText("0°C", centerX - radius / 2, centerY + 15);
        ctx.fillText("80°C", centerX + radius / 2, centerY + 15);

    }, [temperature]);

    return (
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-700">
            <div className="flex items-center gap-3 mb-6">
                <Thermometer className="w-6 h-6 text-red-500" />
                <div>
                    <h3 className="text-lg font-semibold">Thermal Management</h3>
                    <p className="text-sm text-slate-500">Why batteries need cooling (and heating)</p>
                </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
                {/* Temperature Gauge */}
                <div>
                    <canvas ref={canvasRef} className="w-full h-[180px]" aria-label="Temperature gauge" />
                    <div className="text-center -mt-4">
                        <div className="text-3xl font-bold">{temperature}°C</div>
                        <div className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium ${zone.bg} ${zone.color}`}>
                            {zone.label}
                        </div>
                    </div>
                </div>

                {/* Controls */}
                <div className="space-y-4">
                    <div>
                        <label className="flex items-center justify-between text-sm mb-2">
                            <span>Cell Temperature</span>
                            <span className="font-mono">{temperature}°C</span>
                        </label>
                        <input
                            type="range"
                            min="0"
                            max="80"
                            value={temperature}
                            onChange={(e) => setTemperature(parseInt(e.target.value))}
                            className="w-full"
                            aria-label="Cell temperature slider"
                        />
                    </div>

                    <div>
                        <label className="flex items-center justify-between text-sm mb-2">
                            <span>Charging Power</span>
                            <span className="font-mono">{chargingPower} kW</span>
                        </label>
                        <input
                            type="range"
                            min="10"
                            max="250"
                            value={chargingPower}
                            onChange={(e) => setChargingPower(parseInt(e.target.value))}
                            className="w-full"
                            aria-label="Charging power slider"
                        />
                    </div>

                    <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800 rounded-lg">
                        <div className="flex items-center gap-2">
                            <Fan className={`w-5 h-5 ${coolingActive ? "text-blue-500 animate-spin" : "text-slate-400"}`} />
                            <span className="text-sm font-medium">Active Cooling</span>
                        </div>
                        <button
                            onClick={() => setCoolingActive(!coolingActive)}
                            className={`w-12 h-6 rounded-full transition-colors ${coolingActive ? "bg-blue-500" : "bg-slate-300"}`}
                            aria-label="Toggle cooling"
                        >
                            <div className={`w-5 h-5 bg-white rounded-full shadow transition-transform ${coolingActive ? "translate-x-6" : "translate-x-0.5"}`} />
                        </button>
                    </div>
                </div>
            </div>

            {/* Risk Assessment */}
            <div className={`mt-6 p-4 rounded-xl ${zone.bg.replace('100', '50')} dark:bg-opacity-20`}>
                <div className="flex items-start gap-3">
                    {temperature > 45 ? (
                        <AlertTriangle className={`w-5 h-5 ${zone.color} flex-shrink-0 mt-0.5`} />
                    ) : (
                        <Shield className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                    )}
                    <div>
                        <h4 className={`font-semibold ${zone.color}`}>{zone.label} Operating Zone</h4>
                        <p className="text-sm text-slate-600 dark:text-slate-400">{zone.risk}</p>
                    </div>
                </div>
            </div>

            {/* BMS Explanation */}
            <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-200 dark:border-blue-800">
                <div className="flex items-start gap-3">
                    <Cpu className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
                    <div>
                        <h4 className="font-semibold text-blue-800 dark:text-blue-200">Battery Management System (BMS)</h4>
                        <p className="text-sm text-blue-700 dark:text-blue-300 mt-1">
                            The BMS monitors every cell's temperature, voltage, and current. It can:
                        </p>
                        <ul className="text-sm text-blue-700 dark:text-blue-300 mt-2 space-y-1">
                            <li>• Reduce charging speed if cells get too hot</li>
                            <li>• Activate liquid or air cooling systems</li>
                            <li>• Balance charge between cells</li>
                            <li>• Disconnect the pack if temperatures become dangerous</li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Data Source */}
            <p className="text-xs text-slate-400 mt-4">
                Thermal behavior based on LFP cell characteristics. Source: Battery University, NREL.
            </p>
        </div>
    );
}
