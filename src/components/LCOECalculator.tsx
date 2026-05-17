"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { DollarSign, Leaf, Sun, Wind, Battery, Flame, Info, Calculator, Share2, Mail, Check, X } from "lucide-react";

interface TechnologyConfig {
    name: string;
    icon: typeof Sun;
    color: string;
    capitalCost: number;
    fixedOM: number;
    variableOM: number;
    fuelCost: number;
    capacityFactor: number;
    lifespan: number;
    ira_credit: number;
    co2PerMwh: number; // kg CO2/MWh lifecycle emissions
    description: string;
}

const technologies: Record<string, TechnologyConfig> = {
    solar: {
        name: "Solar PV",
        icon: Sun,
        color: "bg-yellow-500",
        capitalCost: 1000,
        fixedOM: 15,
        variableOM: 0,
        fuelCost: 0,
        capacityFactor: 0.25,
        lifespan: 25,
        ira_credit: 30,
        co2PerMwh: 41, // IPCC lifecycle
        description: "Utility-scale solar. 25% capacity factor, 25-year life.",
    },
    wind: {
        name: "Wind",
        icon: Wind,
        color: "bg-blue-500",
        capitalCost: 1300,
        fixedOM: 25,
        variableOM: 0,
        fuelCost: 0,
        capacityFactor: 0.35,
        lifespan: 25,
        ira_credit: 30,
        co2PerMwh: 11, // IPCC lifecycle
        description: "Onshore wind. 35% capacity factor, 25-year life.",
    },
    battery: {
        name: "Battery (4hr)",
        icon: Battery,
        color: "bg-emerald-500",
        capitalCost: 300,
        fixedOM: 10,
        variableOM: 0,
        fuelCost: 0,
        capacityFactor: 0.15,
        lifespan: 15,
        ira_credit: 30,
        co2PerMwh: 20, // Depends on charging source
        description: "4-hour lithium-ion storage. Emissions depend on grid mix.",
    },
    gas: {
        name: "Gas Peaker",
        icon: Flame,
        color: "bg-orange-500",
        capitalCost: 900,
        fixedOM: 12,
        variableOM: 5,
        fuelCost: 45,
        capacityFactor: 0.15,
        lifespan: 30,
        ira_credit: 0,
        co2PerMwh: 490, // IPCC median for CCGT
        description: "Open-cycle gas turbine. Low utilization, high emissions.",
    },
    solar_battery: {
        name: "Solar + Battery",
        icon: Sun,
        color: "bg-gradient-to-r from-yellow-500 to-emerald-500",
        capitalCost: 1600,
        fixedOM: 25,
        variableOM: 0,
        fuelCost: 0,
        capacityFactor: 0.35,
        lifespan: 20,
        ira_credit: 30,
        co2PerMwh: 48, // Combined lifecycle
        description: "Solar with 4-hour storage. Dispatchable clean energy.",
    },
};

export default function LCOECalculator() {
    const [selectedTech, setSelectedTech] = useState<string>("solar");
    const [compareTo, setCompareTo] = useState<string>("gas");
    const [capacity, setCapacity] = useState(100);
    const [discountRate, setDiscountRate] = useState(7);
    const [includeIRA, setIncludeIRA] = useState(true);
    const [showShareModal, setShowShareModal] = useState(false);
    const [showEmailCapture, setShowEmailCapture] = useState(false);
    const [emailSubmitted, setEmailSubmitted] = useState(false);
    const [email, setEmail] = useState("");

    const calculateLCOE = (techKey: string) => {
        const tech = technologies[techKey];
        const annualGeneration = capacity * 1000 * tech.capacityFactor * 8760 / 1000;
        let adjustedCapitalCost = capacity * 1000 * tech.capitalCost;
        if (includeIRA) adjustedCapitalCost *= (1 - tech.ira_credit / 100);
        const r = discountRate / 100;
        const n = tech.lifespan;
        const crf = (r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
        const annualCapitalCost = adjustedCapitalCost * crf;
        const annualFixedOM = capacity * 1000 * tech.fixedOM;
        const annualVariableOM = annualGeneration * tech.variableOM;
        const annualFuel = annualGeneration * tech.fuelCost;
        const totalAnnualCost = annualCapitalCost + annualFixedOM + annualVariableOM + annualFuel;
        const lcoe = totalAnnualCost / annualGeneration;
        const annualCO2 = annualGeneration * tech.co2PerMwh / 1000; // tonnes

        return {
            lcoe: Math.round(lcoe),
            annualGeneration: Math.round(annualGeneration),
            capitalComponent: Math.round(annualCapitalCost / annualGeneration),
            omComponent: Math.round((annualFixedOM + annualVariableOM) / annualGeneration),
            fuelComponent: Math.round(annualFuel / annualGeneration),
            co2PerMwh: tech.co2PerMwh,
            annualCO2: Math.round(annualCO2),
        };
    };

    const results = Object.keys(technologies).map(key => ({
        key,
        ...technologies[key],
        ...calculateLCOE(key),
    })).sort((a, b) => a.lcoe - b.lcoe);

    const selected = technologies[selectedTech];
    const selectedResult = calculateLCOE(selectedTech);
    const compareResult = calculateLCOE(compareTo);

    // CO2 avoided calculation
    const co2Avoided = compareResult.annualCO2 - selectedResult.annualCO2;

    const handleShare = async () => {
        const shareText = `⚡ My LCOE Analysis:\n${selected.name}: $${selectedResult.lcoe}/MWh (${selectedResult.co2PerMwh} kg CO₂/MWh)\n${technologies[compareTo].name}: $${compareResult.lcoe}/MWh (${compareResult.co2PerMwh} kg CO₂/MWh)\n\n${co2Avoided > 0 ? `🌱 ${co2Avoided.toLocaleString()} tonnes CO₂ avoided/year` : ''}\n\nCalculated at: modernernergy.io`;

        if (navigator.share) {
            try {
                await navigator.share({ text: shareText });
            } catch { setShowShareModal(true); }
        } else {
            await navigator.clipboard.writeText(shareText);
            setShowShareModal(true);
        }
    };

    const handleEmailSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log("Email captured:", email);
        setEmailSubmitted(true);
        setTimeout(() => setShowEmailCapture(false), 2000);
    };

    const getCO2Rating = (co2: number) => {
        if (co2 < 50) return { label: "Very Clean", color: "text-green-600", bg: "bg-green-100" };
        if (co2 < 100) return { label: "Clean", color: "text-emerald-600", bg: "bg-emerald-100" };
        if (co2 < 300) return { label: "Moderate", color: "text-yellow-600", bg: "bg-yellow-100" };
        return { label: "High Carbon", color: "text-red-600", bg: "bg-red-100" };
    };

    return (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden" role="application" aria-label="LCOE Calculator">
            {/* Header */}
            <div className="bg-gradient-to-r from-green-600 to-emerald-600 p-6 text-white">
                <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                        <Calculator className="w-6 h-6" aria-hidden="true" />
                        <h3 className="text-xl font-bold">LCOE Calculator</h3>
                    </div>
                    <div className="flex gap-2">
                        <button
                            onClick={handleShare}
                            className="flex items-center gap-1 px-3 py-1.5 bg-white/20 rounded-lg text-sm hover:bg-white/30 transition-colors"
                            aria-label="Share your calculation"
                        >
                            <Share2 className="w-4 h-4" />
                            Share
                        </button>
                    </div>
                </div>
                <p className="text-white/80 text-sm">
                    Compare cost AND emissions of electricity generation technologies.
                </p>
            </div>

            <div className="p-6">
                {/* Controls with ARIA */}
                <div className="grid md:grid-cols-3 gap-4 mb-6">
                    <div>
                        <label htmlFor="tech-select" className="block text-sm font-medium mb-2">Primary Technology</label>
                        <select
                            id="tech-select"
                            value={selectedTech}
                            onChange={(e) => setSelectedTech(e.target.value)}
                            className="w-full p-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800"
                            aria-describedby="tech-desc"
                        >
                            {Object.entries(technologies).map(([key, tech]) => (
                                <option key={key} value={key}>{tech.name}</option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label htmlFor="compare-select" className="block text-sm font-medium mb-2">Compare To</label>
                        <select
                            id="compare-select"
                            value={compareTo}
                            onChange={(e) => setCompareTo(e.target.value)}
                            className="w-full p-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800"
                        >
                            {Object.entries(technologies).map(([key, tech]) => (
                                <option key={key} value={key}>{tech.name}</option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label htmlFor="capacity-slider" className="flex items-center justify-between text-sm font-medium mb-2">
                            <span>Project Size</span>
                            <span className="text-slate-500" aria-live="polite">{capacity} MW</span>
                        </label>
                        <input
                            id="capacity-slider"
                            type="range"
                            min="10"
                            max="500"
                            value={capacity}
                            onChange={(e) => setCapacity(parseInt(e.target.value))}
                            className="w-full"
                            aria-valuenow={capacity}
                            aria-valuemin={10}
                            aria-valuemax={500}
                            aria-valuetext={`${capacity} megawatts`}
                        />
                    </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4 mb-6">
                    <div>
                        <label htmlFor="discount-slider" className="flex items-center justify-between text-sm font-medium mb-2">
                            <span>Discount Rate</span>
                            <span className="text-slate-500" aria-live="polite">{discountRate}%</span>
                        </label>
                        <input
                            id="discount-slider"
                            type="range"
                            min="3"
                            max="12"
                            value={discountRate}
                            onChange={(e) => setDiscountRate(parseInt(e.target.value))}
                            className="w-full"
                            aria-valuenow={discountRate}
                            aria-valuemin={3}
                            aria-valuemax={12}
                            aria-valuetext={`${discountRate} percent`}
                        />
                    </div>

                    {/* IRA Toggle */}
                    <div className="flex items-center justify-between p-3 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
                        <div className="flex items-center gap-2">
                            <DollarSign className="w-5 h-5 text-blue-600" aria-hidden="true" />
                            <div>
                                <div className="font-medium text-sm">IRA Tax Credits</div>
                                <div className="text-xs text-slate-500">30% ITC</div>
                            </div>
                        </div>
                        <button
                            onClick={() => setIncludeIRA(!includeIRA)}
                            role="switch"
                            aria-checked={includeIRA}
                            aria-label="Include IRA tax credits"
                            className={`w-12 h-6 rounded-full transition-colors ${includeIRA ? "bg-blue-500" : "bg-slate-300"}`}
                        >
                            <div className={`w-5 h-5 bg-white rounded-full shadow transition-transform ${includeIRA ? "translate-x-6" : "translate-x-0.5"}`} />
                        </button>
                    </div>
                </div>

                {/* Comparison Cards */}
                <div className="grid md:grid-cols-2 gap-4 mb-6">
                    {[
                        { key: selectedTech, result: selectedResult, label: "Primary" },
                        { key: compareTo, result: compareResult, label: "Compare" },
                    ].map(({ key, result, label }) => {
                        const tech = technologies[key];
                        const co2Rating = getCO2Rating(result.co2PerMwh);
                        return (
                            <div key={key} className="bg-slate-50 dark:bg-slate-800 rounded-xl p-5">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className={`w-10 h-10 rounded-lg ${tech.color} flex items-center justify-center text-white`}>
                                        <tech.icon className="w-5 h-5" aria-hidden="true" />
                                    </div>
                                    <div>
                                        <div className="text-xs text-slate-500">{label}</div>
                                        <h4 className="font-bold">{tech.name}</h4>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-3 mb-4">
                                    <div className="text-center p-3 bg-white dark:bg-slate-900 rounded-lg">
                                        <div className="text-2xl font-bold text-green-600">${result.lcoe}</div>
                                        <div className="text-xs text-slate-500">$/MWh</div>
                                    </div>
                                    <div className="text-center p-3 bg-white dark:bg-slate-900 rounded-lg">
                                        <div className={`text-2xl font-bold ${co2Rating.color}`}>{result.co2PerMwh}</div>
                                        <div className="text-xs text-slate-500">kg CO₂/MWh</div>
                                    </div>
                                </div>

                                <div className={`text-center py-1 px-2 rounded-full text-xs font-medium ${co2Rating.bg} ${co2Rating.color}`}>
                                    {co2Rating.label}
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* CO2 Avoided Card */}
                {selectedTech !== compareTo && (
                    <div className={`p-4 rounded-xl mb-6 ${co2Avoided > 0 ? "bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800" : "bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800"}`}>
                        <div className="flex items-center gap-3">
                            <Leaf className={`w-6 h-6 ${co2Avoided > 0 ? "text-green-500" : "text-yellow-500"}`} aria-hidden="true" />
                            <div>
                                <div className="font-semibold">
                                    {co2Avoided > 0
                                        ? `${Math.abs(co2Avoided).toLocaleString()} tonnes CO₂ avoided per year`
                                        : `${Math.abs(co2Avoided).toLocaleString()} tonnes CO₂ more per year`}
                                </div>
                                <div className="text-sm text-slate-600 dark:text-slate-400">
                                    Switching from {technologies[compareTo].name} to {selected.name}
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Full Comparison Table */}
                <h4 className="font-semibold mb-4">All Technologies</h4>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm" role="table">
                        <thead>
                            <tr className="bg-slate-100 dark:bg-slate-800">
                                <th className="text-left p-3 rounded-tl-lg">Technology</th>
                                <th className="text-right p-3">$/MWh</th>
                                <th className="text-right p-3">kg CO₂/MWh</th>
                                <th className="text-right p-3 rounded-tr-lg">Rating</th>
                            </tr>
                        </thead>
                        <tbody>
                            {results.map((tech) => {
                                const co2Rating = getCO2Rating(tech.co2PerMwh);
                                return (
                                    <tr
                                        key={tech.key}
                                        onClick={() => setSelectedTech(tech.key)}
                                        className={`cursor-pointer transition-colors ${tech.key === selectedTech ? "bg-green-50 dark:bg-green-900/20" : "hover:bg-slate-50 dark:hover:bg-slate-800"}`}
                                    >
                                        <td className="p-3 flex items-center gap-2">
                                            <div className={`w-6 h-6 rounded ${tech.color} flex items-center justify-center text-white`}>
                                                <tech.icon className="w-3 h-3" aria-hidden="true" />
                                            </div>
                                            {tech.name}
                                        </td>
                                        <td className="p-3 text-right font-mono">${tech.lcoe}</td>
                                        <td className="p-3 text-right font-mono">{tech.co2PerMwh}</td>
                                        <td className="p-3 text-right">
                                            <span className={`px-2 py-0.5 rounded-full text-xs ${co2Rating.bg} ${co2Rating.color}`}>
                                                {co2Rating.label}
                                            </span>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>

                {/* Email Capture */}
                {!showEmailCapture ? (
                    <button
                        onClick={() => setShowEmailCapture(true)}
                        className="w-full mt-6 py-3 bg-slate-100 dark:bg-slate-800 rounded-xl text-sm hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors flex items-center justify-center gap-2"
                    >
                        <Mail className="w-4 h-4" />
                        Get LCOE updates & new calculators
                    </button>
                ) : (
                    <form onSubmit={handleEmailSubmit} className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
                        {emailSubmitted ? (
                            <div className="flex items-center justify-center gap-2 text-green-600">
                                <Check className="w-5 h-5" /> Thanks! We'll keep you updated.
                            </div>
                        ) : (
                            <div className="flex gap-2">
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="your@email.com"
                                    required
                                    className="flex-1 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800"
                                />
                                <button type="submit" className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">
                                    Subscribe
                                </button>
                                <button type="button" onClick={() => setShowEmailCapture(false)} className="p-2 text-slate-400 hover:text-slate-600">
                                    <X className="w-5 h-5" />
                                </button>
                            </div>
                        )}
                    </form>
                )}

                {/* Disclaimer */}
                <div className="mt-6 p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg border border-yellow-200 dark:border-yellow-800">
                    <div className="flex items-start gap-2">
                        <Info className="w-4 h-4 text-yellow-600 flex-shrink-0 mt-0.5" aria-hidden="true" />
                        <p className="text-xs text-yellow-700 dark:text-yellow-300">
                            <strong>Sources:</strong> Cost data from NREL ATB 2024, Lazard LCOE 16.0.
                            Emissions data from IPCC AR5 lifecycle analysis.
                        </p>
                    </div>
                </div>
            </div>

            {/* Share Modal */}
            {showShareModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={() => setShowShareModal(false)}>
                    <div className="bg-white dark:bg-slate-800 rounded-xl p-6 max-w-sm w-full" onClick={e => e.stopPropagation()}>
                        <div className="text-center">
                            <Check className="w-12 h-12 text-green-500 mx-auto mb-3" />
                            <h4 className="font-bold mb-2">Copied to Clipboard!</h4>
                            <p className="text-sm text-slate-500">Share your LCOE analysis on social media.</p>
                            <button
                                onClick={() => setShowShareModal(false)}
                                className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-lg"
                            >
                                Done
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
