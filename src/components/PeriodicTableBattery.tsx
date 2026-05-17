"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

interface Element {
    symbol: string;
    name: string;
    number: number;
    category: string;
    batteryRole?: string;
    batteries?: string[];
    color: string;
}

// Simplified periodic table with battery-relevant elements highlighted
const batteryElements: Record<string, Element> = {
    Li: {
        symbol: "Li", name: "Lithium", number: 3, category: "Alkali Metal",
        batteryRole: "Primary charge carrier in most modern batteries. Lightest metal, highest electrochemical potential.",
        batteries: ["Lithium-ion (NMC)", "Lithium Iron Phosphate (LFP)", "Solid-State"],
        color: "bg-gradient-to-br from-pink-500 to-rose-600"
    },
    Na: {
        symbol: "Na", name: "Sodium", number: 11, category: "Alkali Metal",
        batteryRole: "Abundant alternative to lithium. Works similarly but heavier and cheaper.",
        batteries: ["Sodium-Ion"],
        color: "bg-gradient-to-br from-orange-500 to-amber-600"
    },
    Mg: {
        symbol: "Mg", name: "Magnesium", number: 12, category: "Alkaline Earth",
        batteryRole: "Research focus for next-gen batteries. Double the charge of lithium per ion.",
        batteries: ["Magnesium-Ion (experimental)"],
        color: "bg-gradient-to-br from-lime-500 to-green-600"
    },
    Al: {
        symbol: "Al", name: "Aluminum", number: 13, category: "Post-Transition Metal",
        batteryRole: "Current collector in batteries. Triple the charge of lithium per ion.",
        batteries: ["Aluminum-Ion (experimental)"],
        color: "bg-gradient-to-br from-slate-400 to-slate-500"
    },
    V: {
        symbol: "V", name: "Vanadium", number: 23, category: "Transition Metal",
        batteryRole: "Electrolyte in flow batteries. Can exist in 4 oxidation states.",
        batteries: ["Vanadium Flow Battery"],
        color: "bg-gradient-to-br from-cyan-500 to-teal-600"
    },
    Mn: {
        symbol: "Mn", name: "Manganese", number: 25, category: "Transition Metal",
        batteryRole: "Stabilizes cathode structure. Cheaper than cobalt.",
        batteries: ["Lithium-ion (NMC)", "LMO batteries"],
        color: "bg-gradient-to-br from-purple-400 to-purple-600"
    },
    Fe: {
        symbol: "Fe", name: "Iron", number: 26, category: "Transition Metal",
        batteryRole: "Core of LFP batteries and iron-air. Abundant and safe.",
        batteries: ["Lithium Iron Phosphate (LFP)", "Iron-Air"],
        color: "bg-gradient-to-br from-amber-700 to-amber-900"
    },
    Co: {
        symbol: "Co", name: "Cobalt", number: 27, category: "Transition Metal",
        batteryRole: "High energy density but expensive and ethically problematic. Being phased out.",
        batteries: ["Lithium-ion (NMC)", "LCO (phones)"],
        color: "bg-gradient-to-br from-blue-600 to-indigo-700"
    },
    Ni: {
        symbol: "Ni", name: "Nickel", number: 28, category: "Transition Metal",
        batteryRole: "Increases energy density. Key component of NMC cathodes.",
        batteries: ["Lithium-ion (NMC)", "NCA batteries"],
        color: "bg-gradient-to-br from-emerald-500 to-teal-600"
    },
    Zn: {
        symbol: "Zn", name: "Zinc", number: 30, category: "Transition Metal",
        batteryRole: "Used in alkaline batteries and emerging zinc-air technologies.",
        batteries: ["Alkaline", "Zinc-Air"],
        color: "bg-gradient-to-br from-slate-500 to-slate-600"
    },
    P: {
        symbol: "P", name: "Phosphorus", number: 15, category: "Nonmetal",
        batteryRole: "Part of LFP cathode (LiFePO₄). Also researched for high-capacity anodes.",
        batteries: ["Lithium Iron Phosphate (LFP)"],
        color: "bg-gradient-to-br from-red-500 to-red-700"
    },
    C: {
        symbol: "C", name: "Carbon", number: 6, category: "Nonmetal",
        batteryRole: "Graphite anode in most Li-ion batteries. Also used as conductive additive.",
        batteries: ["All Lithium-ion types"],
        color: "bg-gradient-to-br from-gray-700 to-gray-900"
    },
    Si: {
        symbol: "Si", name: "Silicon", number: 14, category: "Metalloid",
        batteryRole: "Next-gen anode material. 10x capacity of graphite but swells during cycling.",
        batteries: ["Silicon-anode Li-ion (emerging)"],
        color: "bg-gradient-to-br from-indigo-400 to-indigo-600"
    },
    S: {
        symbol: "S", name: "Sulfur", number: 16, category: "Nonmetal",
        batteryRole: "Cathode for lithium-sulfur batteries. Very high theoretical capacity.",
        batteries: ["Lithium-Sulfur (experimental)"],
        color: "bg-gradient-to-br from-yellow-500 to-yellow-600"
    },
    O: {
        symbol: "O", name: "Oxygen", number: 8, category: "Nonmetal",
        batteryRole: "Cathode reactant in metal-air batteries. Free from atmosphere.",
        batteries: ["Iron-Air", "Zinc-Air", "Lithium-Air"],
        color: "bg-gradient-to-br from-rose-400 to-rose-600"
    },
};

const periodicTable = [
    ["H", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "He"],
    ["Li", "Be", "", "", "", "", "", "", "", "", "", "", "B", "C", "N", "O", "F", "Ne"],
    ["Na", "Mg", "", "", "", "", "", "", "", "", "", "", "Al", "Si", "P", "S", "Cl", "Ar"],
    ["K", "Ca", "Sc", "Ti", "V", "Cr", "Mn", "Fe", "Co", "Ni", "Cu", "Zn", "Ga", "Ge", "As", "Se", "Br", "Kr"],
    ["Rb", "Sr", "Y", "Zr", "Nb", "Mo", "Tc", "Ru", "Rh", "Pd", "Ag", "Cd", "In", "Sn", "Sb", "Te", "I", "Xe"],
];

export default function PeriodicTableBattery() {
    const [selected, setSelected] = useState<Element | null>(null);

    return (
        <>
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 sm:p-6 border border-slate-200 dark:border-slate-700 overflow-x-auto">
                <div className="min-w-[700px]">
                    {periodicTable.map((row, rowIndex) => (
                        <div key={rowIndex} className="flex gap-1 mb-1">
                            {row.map((symbol, colIndex) => {
                                if (!symbol) {
                                    return <div key={colIndex} className="w-10 h-10 sm:w-12 sm:h-12" />;
                                }

                                const element = batteryElements[symbol];
                                const isBatteryElement = !!element;

                                return (
                                    <motion.button
                                        key={symbol}
                                        whileHover={{ scale: 1.1, zIndex: 10 }}
                                        whileTap={{ scale: 0.95 }}
                                        onClick={() => element && setSelected(element)}
                                        disabled={!isBatteryElement}
                                        className={`w-10 h-10 sm:w-12 sm:h-12 rounded-lg flex flex-col items-center justify-center text-white font-medium transition-all ${isBatteryElement
                                                ? `${element.color} cursor-pointer shadow-lg hover:shadow-xl`
                                                : "bg-slate-200 dark:bg-slate-700 text-slate-400 dark:text-slate-500 cursor-default"
                                            }`}
                                    >
                                        <span className="text-xs sm:text-sm font-bold">{symbol}</span>
                                    </motion.button>
                                );
                            })}
                        </div>
                    ))}
                </div>

                {/* Legend */}
                <div className="mt-6 flex flex-wrap gap-4 text-sm">
                    <div className="flex items-center gap-2">
                        <div className="w-4 h-4 rounded bg-gradient-to-br from-pink-500 to-rose-600" />
                        <span className="text-slate-600 dark:text-slate-400">Battery-relevant elements (click to learn more)</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-4 h-4 rounded bg-slate-200 dark:bg-slate-700" />
                        <span className="text-slate-600 dark:text-slate-400">Other elements</span>
                    </div>
                </div>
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
                            className="bg-white dark:bg-slate-800 rounded-2xl p-6 max-w-md w-full"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="flex items-start justify-between mb-4">
                                <div className="flex items-center gap-4">
                                    <div className={`w-16 h-16 rounded-xl ${selected.color} flex items-center justify-center text-white`}>
                                        <span className="text-2xl font-bold">{selected.symbol}</span>
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold">{selected.name}</h3>
                                        <p className="text-sm text-slate-500">Atomic #{selected.number} • {selected.category}</p>
                                    </div>
                                </div>
                                <button onClick={() => setSelected(null)} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg">
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            <div className="mb-4">
                                <h4 className="font-semibold mb-2">Role in Batteries</h4>
                                <p className="text-slate-600 dark:text-slate-400 text-sm">{selected.batteryRole}</p>
                            </div>

                            {selected.batteries && (
                                <div>
                                    <h4 className="font-semibold mb-2">Used In</h4>
                                    <div className="flex flex-wrap gap-2">
                                        {selected.batteries.map((battery, i) => (
                                            <span key={i} className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-full text-sm">
                                                {battery}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
