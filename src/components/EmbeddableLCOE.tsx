"use client";

/**
 * Embeddable LCOE Widget (Partnerships Lead requirement)
 * A standalone, iframe-friendly version of the LCOE Calculator
 * for third-party embedding
 */

import { useState } from "react";
import { Calculator, Share2, ExternalLink } from "lucide-react";

interface Technology {
    id: string;
    name: string;
    capex: number; // $/kW
    opex: number; // $/kW-yr
    capacity_factor: number;
    lifetime: number;
    discount_rate: number;
    co2_per_mwh: number;
    ira_credit: number; // % reduction from IRA
}

const technologies: Technology[] = [
    { id: "solar", name: "Solar PV", capex: 1000, opex: 15, capacity_factor: 0.25, lifetime: 30, discount_rate: 0.07, co2_per_mwh: 41, ira_credit: 0.30 },
    { id: "wind", name: "Onshore Wind", capex: 1300, opex: 25, capacity_factor: 0.35, lifetime: 25, discount_rate: 0.07, co2_per_mwh: 11, ira_credit: 0.30 },
    { id: "battery", name: "Battery (4hr)", capex: 1200, opex: 10, capacity_factor: 0.15, lifetime: 15, discount_rate: 0.08, co2_per_mwh: 0, ira_credit: 0.30 },
    { id: "gas", name: "Gas Peaker", capex: 800, opex: 20, capacity_factor: 0.20, lifetime: 30, discount_rate: 0.08, co2_per_mwh: 450, ira_credit: 0 },
];

function calculateLCOE(tech: Technology, includeIRA: boolean = true): number {
    const iraMultiplier = includeIRA ? (1 - tech.ira_credit) : 1;
    const adjustedCapex = tech.capex * iraMultiplier;

    // CRF = Capital Recovery Factor
    const crf = (tech.discount_rate * Math.pow(1 + tech.discount_rate, tech.lifetime)) /
        (Math.pow(1 + tech.discount_rate, tech.lifetime) - 1);

    const annualizedCapex = adjustedCapex * crf;
    const annualGeneration = 8760 * tech.capacity_factor; // hours/year * CF

    const lcoe = (annualizedCapex + tech.opex) / annualGeneration * 1000; // $/MWh
    return Math.round(lcoe * 10) / 10;
}

interface EmbeddableLCOEProps {
    theme?: "light" | "dark";
    showBranding?: boolean;
}

export default function EmbeddableLCOE({
    theme = "light",
    showBranding = true
}: EmbeddableLCOEProps) {
    const [selectedTech, setSelectedTech] = useState<string>("solar");
    const [includeIRA, setIncludeIRA] = useState(true);

    const tech = technologies.find(t => t.id === selectedTech)!;
    const lcoe = calculateLCOE(tech, includeIRA);
    const lcoeWithoutIRA = calculateLCOE(tech, false);

    const bgColor = theme === "dark" ? "bg-slate-900" : "bg-white";
    const textColor = theme === "dark" ? "text-white" : "text-slate-900";
    const borderColor = theme === "dark" ? "border-slate-700" : "border-slate-200";
    const mutedText = theme === "dark" ? "text-slate-400" : "text-slate-500";

    return (
        <div className={`${bgColor} ${textColor} p-6 rounded-xl border ${borderColor} max-w-md`}>
            {/* Header */}
            <div className="flex items-center gap-2 mb-4">
                <Calculator className="w-5 h-5 text-blue-500" />
                <h3 className="font-semibold">LCOE Calculator</h3>
            </div>

            {/* Technology Selector */}
            <div className="mb-4">
                <label className={`text-sm ${mutedText} mb-1 block`}>Technology</label>
                <select
                    value={selectedTech}
                    onChange={(e) => setSelectedTech(e.target.value)}
                    className={`w-full p-2 rounded-lg border ${borderColor} ${bgColor} ${textColor}`}
                >
                    {technologies.map(t => (
                        <option key={t.id} value={t.id}>{t.name}</option>
                    ))}
                </select>
            </div>

            {/* IRA Toggle */}
            <div className="flex items-center gap-2 mb-4">
                <input
                    type="checkbox"
                    id="ira-toggle"
                    checked={includeIRA}
                    onChange={(e) => setIncludeIRA(e.target.checked)}
                    className="w-4 h-4"
                />
                <label htmlFor="ira-toggle" className="text-sm">
                    Include IRA Tax Credits
                </label>
            </div>

            {/* Result */}
            <div className={`p-4 rounded-lg ${theme === "dark" ? "bg-slate-800" : "bg-slate-50"} mb-4`}>
                <div className={`text-sm ${mutedText}`}>Levelized Cost of Energy</div>
                <div className="text-3xl font-bold text-blue-500">
                    ${lcoe}<span className="text-lg font-normal">/MWh</span>
                </div>
                {includeIRA && tech.ira_credit > 0 && (
                    <div className="text-sm text-green-500 mt-1">
                        {Math.round(tech.ira_credit * 100)}% IRA savings (was ${lcoeWithoutIRA}/MWh)
                    </div>
                )}
            </div>

            {/* CO2 Info */}
            <div className={`text-sm ${mutedText} mb-4`}>
                CO₂ Intensity: <span className={textColor}>{tech.co2_per_mwh} g/kWh</span>
            </div>

            {/* Footer */}
            {showBranding && (
                <div className={`flex items-center justify-between pt-4 border-t ${borderColor}`}>
                    <a
                        href="https://modern-energy-systems.vercel.app/simulator"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-blue-500 hover:text-blue-600 flex items-center gap-1"
                    >
                        Full Calculator
                        <ExternalLink className="w-3 h-3" />
                    </a>
                    <span className={`text-xs ${mutedText}`}>
                        Powered by Modern Energy Systems
                    </span>
                </div>
            )}
        </div>
    );
}

/**
 * Embed code generator for the widget
 */
export function getEmbedCode(theme: "light" | "dark" = "light"): string {
    return `<iframe
  src="https://modern-energy-systems.vercel.app/embed/lcoe?theme=${theme}"
  width="400"
  height="350"
  frameborder="0"
  style="border-radius: 12px;"
></iframe>`;
}
