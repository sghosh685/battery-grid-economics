"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronUp, ChevronDown, X } from "lucide-react";

type SortKey = "name" | "energyDensity" | "cost" | "safety" | "lifespan";
type SortDir = "asc" | "desc";

interface BatteryType {
    name: string;
    energyDensity: number;
    energyDensityLabel: string;
    cost: number;
    costLabel: string;
    safety: number;
    safetyLabel: string;
    lifespan: number;
    lifespanLabel: string;
    useCase: string;
    color: string;
    description: string;
    pros: string[];
    cons: string[];
}

const batteries: BatteryType[] = [
    {
        name: "Lithium-ion (NMC)",
        energyDensity: 5,
        energyDensityLabel: "High (250 Wh/kg)",
        cost: 3,
        costLabel: "$150/kWh",
        safety: 3,
        safetyLabel: "Moderate",
        lifespan: 4,
        lifespanLabel: "1000-2000 cycles",
        useCase: "EVs, Consumer Electronics",
        color: "bg-blue-500",
        description: "The workhorse of modern batteries. Used in most EVs and phones.",
        pros: ["High energy density", "Mature technology", "Good power output"],
        cons: ["Fire risk if damaged", "Uses cobalt (ethical concerns)", "Degrades at high temps"],
    },
    {
        name: "Lithium Iron Phosphate (LFP)",
        energyDensity: 3,
        energyDensityLabel: "Medium (160 Wh/kg)",
        cost: 4,
        costLabel: "$100/kWh",
        safety: 5,
        safetyLabel: "Excellent",
        lifespan: 5,
        lifespanLabel: "3000-5000 cycles",
        useCase: "Grid Storage, Budget EVs",
        color: "bg-green-500",
        description: "Tesla's choice for Megapack. Safer, longer-lasting, cobalt-free.",
        pros: ["Very safe", "Long lifespan", "No cobalt", "Lower cost"],
        cons: ["Lower energy density", "Heavier for same capacity"],
    },
    {
        name: "Solid-State",
        energyDensity: 5,
        energyDensityLabel: "Very High (400+ Wh/kg)",
        cost: 1,
        costLabel: "$400+/kWh (projected)",
        safety: 5,
        safetyLabel: "Excellent",
        lifespan: 5,
        lifespanLabel: "10,000+ cycles (projected)",
        useCase: "Next-Gen EVs (2025+)",
        color: "bg-purple-500",
        description: "The holy grail. Solid electrolyte eliminates fire risk.",
        pros: ["Highest energy density", "Ultra-safe", "Fast charging potential"],
        cons: ["Still in development", "Very expensive", "Manufacturing challenges"],
    },
    {
        name: "Flow Battery (Vanadium)",
        energyDensity: 1,
        energyDensityLabel: "Low (25 Wh/kg)",
        cost: 4,
        costLabel: "$300/kWh (but 20yr life)",
        safety: 5,
        safetyLabel: "Excellent",
        lifespan: 5,
        lifespanLabel: "20,000+ cycles",
        useCase: "Long-Duration Grid Storage",
        color: "bg-cyan-500",
        description: "Liquid electrolytes in tanks. Capacity scales by tank size.",
        pros: ["Unlimited cycles", "Scalable duration", "Non-flammable"],
        cons: ["Very bulky", "Low energy density", "Complex plumbing"],
    },
    {
        name: "Sodium-Ion",
        energyDensity: 3,
        energyDensityLabel: "Medium (140 Wh/kg)",
        cost: 5,
        costLabel: "$60/kWh (projected)",
        safety: 4,
        safetyLabel: "Good",
        lifespan: 4,
        lifespanLabel: "2000-4000 cycles",
        useCase: "Cheap EVs, Grid Storage",
        color: "bg-orange-500",
        description: "CATL's breakthrough. Uses salt instead of lithium.",
        pros: ["Abundant materials", "Very cheap", "Works in cold temps"],
        cons: ["Lower energy density", "Still scaling up production"],
    },
    {
        name: "Iron-Air",
        energyDensity: 2,
        energyDensityLabel: "Medium (80 Wh/kg)",
        cost: 5,
        costLabel: "$20/kWh (projected)",
        safety: 5,
        safetyLabel: "Excellent",
        lifespan: 4,
        lifespanLabel: "3000+ cycles",
        useCase: "100-Hour Grid Storage",
        color: "bg-amber-700",
        description: "Form Energy's innovation. Literally rusting and un-rusting iron.",
        pros: ["Cheapest possible", "100+ hour duration", "Common materials"],
        cons: ["Low efficiency (45%)", "Very new technology", "Slow response"],
    },
];

export default function BatteryChemistryTable() {
    const [sortKey, setSortKey] = useState<SortKey>("energyDensity");
    const [sortDir, setSortDir] = useState<SortDir>("desc");
    const [selected, setSelected] = useState<BatteryType | null>(null);

    const handleSort = (key: SortKey) => {
        if (sortKey === key) {
            setSortDir(sortDir === "asc" ? "desc" : "asc");
        } else {
            setSortKey(key);
            setSortDir("desc");
        }
    };

    const sortedBatteries = [...batteries].sort((a, b) => {
        const aVal = a[sortKey];
        const bVal = b[sortKey];
        if (typeof aVal === "string" && typeof bVal === "string") {
            return sortDir === "asc" ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
        }
        return sortDir === "asc" ? (aVal as number) - (bVal as number) : (bVal as number) - (aVal as number);
    });

    const SortIcon = ({ column }: { column: SortKey }) => (
        <span className="inline-flex flex-col ml-1">
            <ChevronUp className={`w-3 h-3 -mb-1 ${sortKey === column && sortDir === "asc" ? "text-blue-500" : "text-slate-400"}`} />
            <ChevronDown className={`w-3 h-3 ${sortKey === column && sortDir === "desc" ? "text-blue-500" : "text-slate-400"}`} />
        </span>
    );

    const RatingBar = ({ value, color }: { value: number; color: string }) => (
        <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map((i) => (
                <div
                    key={i}
                    className={`w-4 h-2 rounded-sm ${i <= value ? color : "bg-slate-200 dark:bg-slate-700"}`}
                />
            ))}
        </div>
    );

    return (
        <>
            <div className="overflow-x-auto bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700">
                <table className="w-full min-w-[800px]">
                    <thead>
                        <tr className="border-b border-slate-200 dark:border-slate-700">
                            <th
                                className="text-left px-4 py-3 font-semibold cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800"
                                onClick={() => handleSort("name")}
                            >
                                Chemistry <SortIcon column="name" />
                            </th>
                            <th
                                className="text-left px-4 py-3 font-semibold cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800"
                                onClick={() => handleSort("energyDensity")}
                            >
                                Energy Density <SortIcon column="energyDensity" />
                            </th>
                            <th
                                className="text-left px-4 py-3 font-semibold cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800"
                                onClick={() => handleSort("cost")}
                            >
                                Cost (lower = better) <SortIcon column="cost" />
                            </th>
                            <th
                                className="text-left px-4 py-3 font-semibold cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800"
                                onClick={() => handleSort("safety")}
                            >
                                Safety <SortIcon column="safety" />
                            </th>
                            <th
                                className="text-left px-4 py-3 font-semibold cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800"
                                onClick={() => handleSort("lifespan")}
                            >
                                Lifespan <SortIcon column="lifespan" />
                            </th>
                            <th className="text-left px-4 py-3 font-semibold">Use Case</th>
                        </tr>
                    </thead>
                    <tbody>
                        {sortedBatteries.map((battery, i) => (
                            <motion.tr
                                key={battery.name}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.05 }}
                                onClick={() => setSelected(battery)}
                                className="border-b last:border-b-0 border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer transition-colors"
                            >
                                <td className="px-4 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className={`w-3 h-3 rounded-full ${battery.color}`} />
                                        <span className="font-medium">{battery.name}</span>
                                    </div>
                                </td>
                                <td className="px-4 py-4">
                                    <RatingBar value={battery.energyDensity} color="bg-blue-500" />
                                    <span className="text-xs text-slate-500 mt-1 block">{battery.energyDensityLabel}</span>
                                </td>
                                <td className="px-4 py-4">
                                    <RatingBar value={battery.cost} color="bg-green-500" />
                                    <span className="text-xs text-slate-500 mt-1 block">{battery.costLabel}</span>
                                </td>
                                <td className="px-4 py-4">
                                    <RatingBar value={battery.safety} color="bg-emerald-500" />
                                    <span className="text-xs text-slate-500 mt-1 block">{battery.safetyLabel}</span>
                                </td>
                                <td className="px-4 py-4">
                                    <RatingBar value={battery.lifespan} color="bg-purple-500" />
                                    <span className="text-xs text-slate-500 mt-1 block">{battery.lifespanLabel}</span>
                                </td>
                                <td className="px-4 py-4">
                                    <span className="text-sm text-slate-600 dark:text-slate-400">{battery.useCase}</span>
                                </td>
                            </motion.tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Detail Modal */}
            <AnimatePresence>
                {selected && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
                        onClick={() => setSelected(null)}
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="bg-white dark:bg-slate-800 rounded-2xl p-6 max-w-lg w-full max-h-[80vh] overflow-y-auto"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="flex items-center justify-between mb-4">
                                <div className="flex items-center gap-3">
                                    <div className={`w-4 h-4 rounded-full ${selected.color}`} />
                                    <h3 className="text-xl font-bold">{selected.name}</h3>
                                </div>
                                <button onClick={() => setSelected(null)} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg">
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            <p className="text-slate-600 dark:text-slate-400 mb-6">{selected.description}</p>

                            <div className="grid grid-cols-2 gap-4 mb-6">
                                <div>
                                    <h4 className="font-semibold text-green-600 dark:text-green-400 mb-2">✓ Pros</h4>
                                    <ul className="space-y-1 text-sm text-slate-600 dark:text-slate-400">
                                        {selected.pros.map((pro, i) => (
                                            <li key={i}>• {pro}</li>
                                        ))}
                                    </ul>
                                </div>
                                <div>
                                    <h4 className="font-semibold text-red-600 dark:text-red-400 mb-2">✗ Cons</h4>
                                    <ul className="space-y-1 text-sm text-slate-600 dark:text-slate-400">
                                        {selected.cons.map((con, i) => (
                                            <li key={i}>• {con}</li>
                                        ))}
                                    </ul>
                                </div>
                            </div>

                            <div className="bg-slate-50 dark:bg-slate-900 rounded-xl p-4">
                                <h4 className="font-semibold mb-2">Best For:</h4>
                                <p className="text-slate-600 dark:text-slate-400">{selected.useCase}</p>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
