"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sun, Wind, Battery, Flame, Zap, Minus, AlertTriangle, CheckCircle, DollarSign, Leaf, Share2, HelpCircle } from "lucide-react";

interface PowerSource {
    id: string;
    type: "solar" | "wind" | "battery" | "gas" | "nuclear";
    capacity: number;
}

interface SourceConfig {
    type: "solar" | "wind" | "battery" | "gas" | "nuclear";
    label: string;
    icon: typeof Sun;
    color: string;
    costPerMwh: number;
    co2PerMwh: number; // kg CO2 per MWh (lifecycle)
    description: string;
    defaultCapacity: number;
    source: string; // Data source citation
}

// Carbon intensity data from IPCC AR5 lifecycle assessments
const sourceConfigs: Record<string, SourceConfig> = {
    solar: {
        type: "solar",
        label: "Solar Farm",
        icon: Sun,
        color: "bg-yellow-500",
        costPerMwh: 35,
        co2PerMwh: 41, // IPCC median lifecycle
        description: "100 MW solar PV array. Lifecycle emissions include manufacturing.",
        defaultCapacity: 100,
        source: "IPCC AR5 WGIII Annex III",
    },
    wind: {
        type: "wind",
        label: "Wind Farm",
        icon: Wind,
        color: "bg-blue-500",
        costPerMwh: 45,
        co2PerMwh: 11, // IPCC median lifecycle
        description: "100 MW onshore wind farm. Very low lifecycle emissions.",
        defaultCapacity: 100,
        source: "IPCC AR5 WGIII Annex III",
    },
    battery: {
        type: "battery",
        label: "Battery Storage",
        icon: Battery,
        color: "bg-emerald-500",
        costPerMwh: 80,
        co2PerMwh: 0, // Storage doesn't generate, it shifts
        description: "100 MW / 400 MWh LFP battery. Emissions depend on charging source.",
        defaultCapacity: 100,
        source: "NREL ATB 2024",
    },
    gas: {
        type: "gas",
        label: "Gas Peaker",
        icon: Flame,
        color: "bg-orange-500",
        costPerMwh: 150,
        co2PerMwh: 490, // Natural gas combined cycle
        description: "100 MW gas turbine. High emissions from combustion.",
        defaultCapacity: 100,
        source: "EIA Emissions Factors 2024",
    },
    nuclear: {
        type: "nuclear",
        label: "Nuclear Plant",
        icon: Zap,
        color: "bg-purple-500",
        costPerMwh: 90,
        co2PerMwh: 12, // IPCC median lifecycle
        description: "100 MW nuclear capacity. Very low lifecycle emissions.",
        defaultCapacity: 100,
        source: "IPCC AR5 WGIII Annex III",
    },
};

export default function GridSimulator() {
    const [sources, setSources] = useState<PowerSource[]>([
        { id: "solar-1", type: "solar", capacity: 200 },
        { id: "battery-1", type: "battery", capacity: 100 },
    ]);
    const [hour, setHour] = useState(12);
    const [isPlaying, setIsPlaying] = useState(false);
    const [weatherCondition, setWeatherCondition] = useState<"clear" | "cloudy" | "calm">("clear");
    const [showFeedback, setShowFeedback] = useState(false);
    const [feedbackSent, setFeedbackSent] = useState(false);

    // Calculate demand based on hour (simplified duck curve)
    const calculateDemand = useCallback((h: number) => {
        let base = 300;
        if (h >= 6 && h <= 9) base += (h - 6) * 30;
        else if (h > 9 && h < 17) base += 90;
        else if (h >= 17 && h <= 21) base += 90 + (h <= 19 ? (h - 17) * 40 : (21 - h) * 30);
        else if (h > 21) base += Math.max(0, (24 - h) * 20);
        return base;
    }, []);

    // Calculate generation from sources
    const calculateGeneration = useCallback((h: number, weather: string) => {
        let total = 0;
        const breakdown: Record<string, number> = { solar: 0, wind: 0, battery: 0, gas: 0, nuclear: 0 };

        sources.forEach((source) => {
            let output = 0;

            if (source.type === "solar") {
                if (h >= 6 && h <= 18) {
                    const hourFromNoon = Math.abs(h - 12);
                    output = source.capacity * Math.cos((hourFromNoon / 6) * (Math.PI / 2));
                    if (weather === "cloudy") output *= 0.3;
                }
            } else if (source.type === "wind") {
                output = source.capacity * (weather === "calm" ? 0.1 : 0.6);
            } else if (source.type === "gas") {
                output = source.capacity;
            } else if (source.type === "nuclear") {
                output = source.capacity * 0.9; // 90% capacity factor
            } else if (source.type === "battery") {
                output = 0;
            }

            breakdown[source.type] += output;
            total += output;
        });

        return { total, breakdown };
    }, [sources]);

    const demand = calculateDemand(hour);
    const generation = calculateGeneration(hour, weatherCondition);

    // Battery balancing
    const batteryCapacity = sources.filter(s => s.type === "battery").reduce((sum, s) => sum + s.capacity, 0);
    const initialBalance = generation.total - demand;
    let batteryOutput = 0;

    if (initialBalance < 0) {
        batteryOutput = Math.min(Math.abs(initialBalance), batteryCapacity);
    } else if (initialBalance > 0) {
        batteryOutput = -Math.min(initialBalance, batteryCapacity);
    }

    const finalGeneration = generation.total + batteryOutput;
    const balance = finalGeneration - demand;
    const frequency = 60 + (balance / demand) * 0.5;

    // Calculate cost
    const calculateCost = () => {
        let cost = 0;
        sources.forEach((source) => {
            const config = sourceConfigs[source.type];
            const output = generation.breakdown[source.type] / sources.filter(s => s.type === source.type).length;
            cost += output * config.costPerMwh;
        });
        if (batteryOutput > 0) {
            cost += batteryOutput * sourceConfigs.battery.costPerMwh;
        }
        return cost;
    };

    // Calculate carbon emissions (Carbon Accounting Specialist requirement)
    const calculateEmissions = () => {
        let totalCO2 = 0;
        const emissionsBySource: Record<string, number> = {};

        sources.forEach((source) => {
            const config = sourceConfigs[source.type];
            const output = generation.breakdown[source.type] / sources.filter(s => s.type === source.type).length;
            const emissions = output * config.co2PerMwh / 1000; // Convert to tonnes
            emissionsBySource[source.type] = (emissionsBySource[source.type] || 0) + emissions;
            totalCO2 += emissions;
        });

        return { totalCO2, emissionsBySource };
    };

    const hourlyCost = calculateCost();
    const { totalCO2, emissionsBySource } = calculateEmissions();

    // Grid carbon intensity (kg CO2 per MWh)
    const gridCarbonIntensity = finalGeneration > 0 ? (totalCO2 * 1000) / finalGeneration : 0;

    // Add source
    const addSource = (type: keyof typeof sourceConfigs) => {
        const config = sourceConfigs[type];
        setSources([
            ...sources,
            {
                id: `${type}-${Date.now()}`,
                type: type as PowerSource["type"],
                capacity: config.defaultCapacity,
            },
        ]);
    };

    // Remove source
    const removeSource = (id: string) => {
        setSources(sources.filter((s) => s.id !== id));
    };

    // Share grid design (Growth Lead requirement)
    const shareGrid = () => {
        const gridConfig = sources.map(s => `${s.type}:${s.capacity}MW`).join(", ");
        const text = `🔋 My grid design: ${gridConfig}\n📊 Carbon intensity: ${gridCarbonIntensity.toFixed(0)} kg CO₂/MWh\n⚡ Try it at: ${window.location.href}`;

        if (navigator.share) {
            navigator.share({ title: "My Grid Design", text });
        } else {
            navigator.clipboard.writeText(text);
            alert("Grid design copied to clipboard!");
        }
    };

    // Auto-play
    useEffect(() => {
        if (!isPlaying) return;
        const interval = setInterval(() => {
            setHour((h) => (h + 1) % 24);
        }, 1000);
        return () => clearInterval(interval);
    }, [isPlaying]);

    const getHourLabel = (h: number) => {
        if (h === 0) return "12am";
        if (h === 12) return "12pm";
        return h < 12 ? `${h}am` : `${h - 12}pm`;
    };

    // Carbon intensity rating
    const getCarbonRating = () => {
        if (gridCarbonIntensity < 50) return { label: "Very Clean", color: "text-green-500", bg: "bg-green-100 dark:bg-green-900/30" };
        if (gridCarbonIntensity < 150) return { label: "Clean", color: "text-emerald-500", bg: "bg-emerald-100 dark:bg-emerald-900/30" };
        if (gridCarbonIntensity < 300) return { label: "Moderate", color: "text-yellow-500", bg: "bg-yellow-100 dark:bg-yellow-900/30" };
        return { label: "High Carbon", color: "text-red-500", bg: "bg-red-100 dark:bg-red-900/30" };
    };

    const carbonRating = getCarbonRating();

    return (
        <div className="space-y-6" role="application" aria-label="Grid Simulator">
            {/* Controls Row */}
            <div className="grid md:grid-cols-3 gap-4">
                {/* Time Control */}
                <div className="bg-white dark:bg-slate-800 rounded-xl p-4 border border-slate-200 dark:border-slate-700">
                    <h3 className="font-semibold mb-3 flex items-center gap-2">
                        <Zap className="w-4 h-4 text-yellow-500" aria-hidden="true" />
                        <span>Time of Day</span>
                    </h3>
                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => setIsPlaying(!isPlaying)}
                            className="px-3 py-2 bg-blue-500 text-white rounded-lg text-sm font-medium hover:bg-blue-600 transition-colors"
                            aria-label={isPlaying ? "Pause simulation" : "Play simulation"}
                        >
                            {isPlaying ? "⏸" : "▶"}
                        </button>
                        <input
                            type="range"
                            min="0"
                            max="23"
                            value={hour}
                            onChange={(e) => {
                                setIsPlaying(false);
                                setHour(parseInt(e.target.value));
                            }}
                            className="flex-1"
                            aria-label="Hour of day"
                        />
                        <span className="font-mono font-bold w-16 text-right" aria-live="polite">{getHourLabel(hour)}</span>
                    </div>
                </div>

                {/* Weather */}
                <div className="bg-white dark:bg-slate-800 rounded-xl p-4 border border-slate-200 dark:border-slate-700">
                    <h3 className="font-semibold mb-3">Weather Scenario</h3>
                    <div className="flex gap-2" role="group" aria-label="Weather conditions">
                        {[
                            { value: "clear", emoji: "☀️", label: "Clear" },
                            { value: "cloudy", emoji: "☁️", label: "Cloudy" },
                            { value: "calm", emoji: "🍃", label: "Calm" },
                        ].map((w) => (
                            <button
                                key={w.value}
                                onClick={() => setWeatherCondition(w.value as typeof weatherCondition)}
                                className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-colors ${weatherCondition === w.value
                                        ? "bg-blue-500 text-white"
                                        : "bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600"
                                    }`}
                                aria-pressed={weatherCondition === w.value}
                            >
                                <span aria-hidden="true">{w.emoji}</span> {w.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Grid Status */}
                <div
                    className={`rounded-xl p-4 border-2 ${Math.abs(balance) < 10
                            ? "bg-green-50 dark:bg-green-900/20 border-green-500"
                            : Math.abs(balance) < 30
                                ? "bg-yellow-50 dark:bg-yellow-900/20 border-yellow-500"
                                : "bg-red-50 dark:bg-red-900/20 border-red-500"
                        }`}
                    role="status"
                    aria-live="polite"
                >
                    <h3 className="font-semibold mb-2 flex items-center gap-2">
                        {Math.abs(balance) < 10 ? (
                            <CheckCircle className="w-5 h-5 text-green-500" aria-hidden="true" />
                        ) : (
                            <AlertTriangle className="w-5 h-5 text-yellow-500" aria-hidden="true" />
                        )}
                        Grid Status
                    </h3>
                    <div className="text-2xl font-bold mb-1">
                        {frequency.toFixed(2)} Hz
                    </div>
                    <div className="text-sm text-slate-600 dark:text-slate-400">
                        {balance > 0 ? `+${balance.toFixed(0)}` : balance.toFixed(0)} MW {balance > 0 ? "surplus" : balance < 0 ? "deficit" : "balanced"}
                    </div>
                </div>
            </div>

            {/* Main Grid Display */}
            <div className="grid lg:grid-cols-2 gap-6">
                {/* Power Sources */}
                <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="font-semibold">Power Sources</h3>
                        <button
                            onClick={shareGrid}
                            className="flex items-center gap-1 px-3 py-1 text-sm text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors"
                            aria-label="Share grid design"
                        >
                            <Share2 className="w-4 h-4" aria-hidden="true" />
                            Share
                        </button>
                    </div>

                    {/* Add Source Buttons */}
                    <div className="grid grid-cols-5 gap-2 mb-4" role="group" aria-label="Add power sources">
                        {Object.entries(sourceConfigs).map(([type, config]) => (
                            <button
                                key={type}
                                onClick={() => addSource(type as keyof typeof sourceConfigs)}
                                className={`py-3 px-2 rounded-lg ${config.color} text-white font-medium text-sm hover:opacity-90 transition-opacity flex flex-col items-center gap-1`}
                                aria-label={`Add ${config.label}`}
                                title={`${config.label}: ${config.co2PerMwh} kg CO₂/MWh`}
                            >
                                <config.icon className="w-5 h-5" aria-hidden="true" />
                                <span className="text-xs">+ {config.label.split(" ")[0]}</span>
                            </button>
                        ))}
                    </div>

                    {/* Active Sources */}
                    <div className="space-y-2 max-h-[300px] overflow-y-auto" role="list" aria-label="Active power sources">
                        <AnimatePresence>
                            {sources.map((source) => {
                                const config = sourceConfigs[source.type];
                                let currentOutput = generation.breakdown[source.type] / sources.filter(s => s.type === source.type).length;
                                if (source.type === "battery") {
                                    currentOutput = batteryOutput / sources.filter(s => s.type === "battery").length;
                                }

                                return (
                                    <motion.div
                                        key={source.id}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: 20 }}
                                        className="flex items-center gap-3 p-3 rounded-lg bg-slate-50 dark:bg-slate-900"
                                        role="listitem"
                                    >
                                        <div className={`w-10 h-10 rounded-lg ${config.color} flex items-center justify-center text-white`} aria-hidden="true">
                                            <config.icon className="w-5 h-5" />
                                        </div>
                                        <div className="flex-1">
                                            <div className="font-medium text-sm">{config.label}</div>
                                            <div className="text-xs text-slate-500">
                                                {source.capacity} MW → {currentOutput.toFixed(0)} MW | {config.co2PerMwh} kg CO₂/MWh
                                            </div>
                                        </div>
                                        <button
                                            onClick={() => removeSource(source.id)}
                                            className="p-2 hover:bg-red-100 dark:hover:bg-red-900/30 rounded-lg text-red-500 transition-colors"
                                            aria-label={`Remove ${config.label}`}
                                        >
                                            <Minus className="w-4 h-4" aria-hidden="true" />
                                        </button>
                                    </motion.div>
                                );
                            })}
                        </AnimatePresence>

                        {sources.length === 0 && (
                            <div className="text-center text-slate-500 py-8">
                                Add power sources above to start building your grid
                            </div>
                        )}
                    </div>
                </div>

                {/* Supply/Demand & Carbon */}
                <div className="space-y-4">
                    <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700">
                        <h3 className="font-semibold mb-4">Supply vs Demand</h3>

                        <div className="space-y-4">
                            {/* Demand Bar */}
                            <div>
                                <div className="flex justify-between text-sm mb-1">
                                    <span className="text-slate-600 dark:text-slate-400">Demand</span>
                                    <span className="font-mono">{demand.toFixed(0)} MW</span>
                                </div>
                                <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-lg overflow-hidden" role="progressbar" aria-valuenow={demand} aria-valuemax={600} aria-label="Power demand">
                                    <motion.div
                                        className="h-full bg-red-500"
                                        initial={{ width: 0 }}
                                        animate={{ width: `${Math.min(100, (demand / 600) * 100)}%` }}
                                        transition={{ duration: 0.3 }}
                                    />
                                </div>
                            </div>

                            {/* Generation Breakdown */}
                            <div>
                                <div className="flex justify-between text-sm mb-1">
                                    <span className="text-slate-600 dark:text-slate-400">Generation</span>
                                    <span className="font-mono">{finalGeneration.toFixed(0)} MW</span>
                                </div>
                                <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-lg overflow-hidden flex" role="progressbar" aria-valuenow={finalGeneration} aria-valuemax={600} aria-label="Power generation">
                                    {Object.entries(generation.breakdown).map(([type, value]) => {
                                        if (value === 0 && type !== "battery") return null;
                                        const config = sourceConfigs[type as keyof typeof sourceConfigs];
                                        let displayValue = value;
                                        if (type === "battery") displayValue = batteryOutput > 0 ? batteryOutput : 0;
                                        const percentage = (displayValue / 600) * 100;

                                        return (
                                            <motion.div
                                                key={type}
                                                className={`h-full ${config.color}`}
                                                initial={{ width: 0 }}
                                                animate={{ width: `${Math.max(0, percentage)}%` }}
                                                transition={{ duration: 0.3 }}
                                                title={`${config.label}: ${displayValue.toFixed(0)} MW`}
                                            />
                                        );
                                    })}
                                </div>

                                {/* Legend */}
                                <div className="flex flex-wrap gap-3 mt-2">
                                    {Object.entries(generation.breakdown).map(([type, value]) => {
                                        const config = sourceConfigs[type as keyof typeof sourceConfigs];
                                        let displayValue = value;
                                        if (type === "battery") displayValue = batteryOutput;
                                        if (displayValue === 0) return null;

                                        return (
                                            <div key={type} className="flex items-center gap-1 text-xs">
                                                <div className={`w-3 h-3 rounded ${config.color}`} aria-hidden="true" />
                                                <span>{config.label.split(" ")[0]}: {displayValue.toFixed(0)} MW</span>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Carbon Emissions Card (Carbon Accounting Specialist) */}
                    <div className={`rounded-xl p-4 border ${carbonRating.bg}`}>
                        <div className="flex items-center justify-between mb-2">
                            <h4 className="font-semibold flex items-center gap-2">
                                <Leaf className="w-4 h-4 text-green-600" aria-hidden="true" />
                                Carbon Impact
                            </h4>
                            <span className={`text-sm font-medium ${carbonRating.color}`}>{carbonRating.label}</span>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <div className="text-2xl font-bold">{gridCarbonIntensity.toFixed(0)}</div>
                                <div className="text-xs text-slate-500">kg CO₂/MWh</div>
                            </div>
                            <div>
                                <div className="text-2xl font-bold">{totalCO2.toFixed(1)}</div>
                                <div className="text-xs text-slate-500">tonnes CO₂/hr</div>
                            </div>
                        </div>
                        <p className="text-xs text-slate-500 mt-2">
                            <span className="font-medium">Source:</span> IPCC AR5 lifecycle emissions data
                        </p>
                    </div>

                    {/* Cost Card */}
                    <div className="bg-slate-50 dark:bg-slate-900 rounded-xl p-4 border border-slate-200 dark:border-slate-700">
                        <div className="flex items-center justify-between">
                            <span className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                                <DollarSign className="w-4 h-4" aria-hidden="true" />
                                Hourly Cost
                            </span>
                            <span className="text-xl font-bold">${hourlyCost.toFixed(0)}/hr</span>
                        </div>
                        <div className="text-xs text-slate-500 mt-1">
                            Average: ${(hourlyCost / Math.max(1, finalGeneration) * 1000).toFixed(0)}/MWh
                        </div>
                    </div>
                </div>
            </div>

            {/* Tips */}
            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-4 border border-blue-200 dark:border-blue-800">
                <h4 className="font-semibold text-blue-800 dark:text-blue-200 mb-2">💡 Try This:</h4>
                <ul className="text-sm text-blue-700 dark:text-blue-300 space-y-1">
                    <li>• Add only solar and watch the evening ramp-up challenge (the "neck" of the duck)</li>
                    <li>• Add batteries to store midday solar surplus and release it in the evening</li>
                    <li>• Try "cloudy" weather to see why you can't rely on solar alone</li>
                    <li>• Compare the carbon intensity: solar+battery vs. gas peakers</li>
                    <li>• Add nuclear for 24/7 low-carbon baseload power</li>
                </ul>
            </div>

            {/* Feedback Button (UX Researcher requirement) */}
            <div className="text-center">
                {!feedbackSent ? (
                    <button
                        onClick={() => setShowFeedback(true)}
                        className="inline-flex items-center gap-2 px-4 py-2 text-sm text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
                    >
                        <HelpCircle className="w-4 h-4" aria-hidden="true" />
                        Was this simulator helpful?
                    </button>
                ) : (
                    <div className="text-sm text-green-600 dark:text-green-400">Thanks for your feedback! 🙏</div>
                )}
            </div>

            {/* Feedback Modal */}
            <AnimatePresence>
                {showFeedback && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
                        onClick={() => setShowFeedback(false)}
                    >
                        <motion.div
                            initial={{ scale: 0.9 }}
                            animate={{ scale: 1 }}
                            exit={{ scale: 0.9 }}
                            className="bg-white dark:bg-slate-800 rounded-2xl p-6 max-w-md w-full"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <h3 className="text-lg font-semibold mb-4">Quick Feedback</h3>
                            <div className="space-y-3">
                                {["Very helpful!", "Somewhat helpful", "Could be better", "Needs improvement"].map((option) => (
                                    <button
                                        key={option}
                                        onClick={() => {
                                            setShowFeedback(false);
                                            setFeedbackSent(true);
                                            // In production, send to analytics
                                        }}
                                        className="w-full py-2 px-4 text-left rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                                    >
                                        {option}
                                    </button>
                                ))}
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Data Sources Footer (Content Strategist requirement) */}
            <div className="text-xs text-slate-400 text-center">
                Data sources: IPCC AR5 WGIII, NREL ATB 2024, EIA. Lifecycle emissions are median values.
            </div>
        </div>
    );
}
