"use client";

/**
 * V2G Simulator Component
 * Interactive visualization of Vehicle-to-Grid power flow
 */

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import {
    Car,
    Home,
    Zap,
    ArrowRight,
    ArrowLeft,
    Battery,
    Sun,
    Moon,
    DollarSign,
    Info
} from "lucide-react";
import {
    V2G_VEHICLES,
    calculateV2GEconomics,
    calculateBackupHours,
    V2GVehicle
} from "@/lib/v2gData";

type PowerMode = "charging" | "idle" | "v2h" | "v2g";

interface SimulatorState {
    selectedVehicle: V2GVehicle;
    batteryLevel: number; // 0-100
    powerMode: PowerMode;
    homeUsage: number; // kWh/day
    peakRate: number; // $/kWh
    offPeakRate: number; // $/kWh
    timeOfDay: "day" | "night";
}

export default function V2GSimulator() {
    const [state, setState] = useState<SimulatorState>({
        selectedVehicle: V2G_VEHICLES[0],
        batteryLevel: 80,
        powerMode: "idle",
        homeUsage: 30,
        peakRate: 0.35,
        offPeakRate: 0.10,
        timeOfDay: "day"
    });

    // Calculate economics
    const economics = useMemo(() => {
        return calculateV2GEconomics({
            vehicleBattery: state.selectedVehicle.batteryCapacity,
            homeUsage: state.homeUsage,
            gridPeakRate: state.peakRate,
            gridOffPeakRate: state.offPeakRate,
            peakHours: 6,
            cyclesPerYear: 300
        });
    }, [state.selectedVehicle, state.homeUsage, state.peakRate, state.offPeakRate]);

    // Calculate backup hours
    const backupHours = useMemo(() => {
        return calculateBackupHours(
            state.selectedVehicle.batteryCapacity * (state.batteryLevel / 100),
            state.homeUsage
        );
    }, [state.selectedVehicle, state.batteryLevel, state.homeUsage]);

    // Power flow animation
    const getPowerFlowDirection = () => {
        if (state.powerMode === "charging") return "toEV";
        if (state.powerMode === "v2h" || state.powerMode === "v2g") return "fromEV";
        return "none";
    };

    return (
        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden">
            {/* Header */}
            <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-700 bg-gradient-to-r from-green-500 to-emerald-600 text-white">
                <h2 className="text-xl font-bold flex items-center gap-2">
                    <Car className="w-6 h-6" />
                    V2G Simulator
                </h2>
                <p className="text-sm text-white/80">
                    Explore how your EV can power your home and the grid
                </p>
            </div>

            <div className="p-6">
                {/* Vehicle Selector */}
                <div className="mb-6">
                    <label className="block text-sm font-medium mb-2">Select Vehicle</label>
                    <select
                        value={state.selectedVehicle.id}
                        onChange={(e) => {
                            const vehicle = V2G_VEHICLES.find(v => v.id === e.target.value);
                            if (vehicle) setState({ ...state, selectedVehicle: vehicle });
                        }}
                        className="w-full px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
                    >
                        {V2G_VEHICLES.map(v => (
                            <option key={v.id} value={v.id}>
                                {v.make} {v.model} ({v.batteryCapacity} kWh) — {v.v2gStatus}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Power Flow Visualization */}
                <div className="relative bg-slate-50 dark:bg-slate-900 rounded-xl p-6 mb-6">
                    <div className="flex items-center justify-between gap-4">
                        {/* Grid */}
                        <motion.div
                            className={`flex flex-col items-center p-4 rounded-xl transition-colors ${state.powerMode === "v2g"
                                ? "bg-green-100 dark:bg-green-900/30 ring-2 ring-green-500"
                                : state.powerMode === "charging"
                                    ? "bg-blue-100 dark:bg-blue-900/30 ring-2 ring-blue-500"
                                    : "bg-slate-100 dark:bg-slate-800"
                                }`}
                        >
                            <Zap className={`w-10 h-10 ${state.powerMode === "v2g" ? "text-green-500" :
                                state.powerMode === "charging" ? "text-blue-500" : "text-slate-400"
                                }`} />
                            <span className="text-sm font-medium mt-2">Grid</span>
                            <span className="text-xs text-slate-500">
                                {state.timeOfDay === "day" ? `$${state.peakRate}/kWh` : `$${state.offPeakRate}/kWh`}
                            </span>
                        </motion.div>

                        {/* Power Flow Arrows */}
                        <div className="flex-1 flex items-center justify-center relative h-12">
                            {getPowerFlowDirection() === "toEV" && (
                                <motion.div
                                    initial={{ x: -20, opacity: 0 }}
                                    animate={{ x: 0, opacity: 1 }}
                                    className="flex items-center gap-1"
                                >
                                    <ArrowRight className="w-6 h-6 text-blue-500" />
                                    <motion.div
                                        animate={{ x: [0, 10, 0] }}
                                        transition={{ repeat: Infinity, duration: 1 }}
                                        className="w-3 h-3 bg-blue-500 rounded-full"
                                    />
                                    <ArrowRight className="w-6 h-6 text-blue-500" />
                                </motion.div>
                            )}
                            {getPowerFlowDirection() === "fromEV" && (
                                <motion.div
                                    initial={{ x: 20, opacity: 0 }}
                                    animate={{ x: 0, opacity: 1 }}
                                    className="flex items-center gap-1"
                                >
                                    <ArrowLeft className="w-6 h-6 text-green-500" />
                                    <motion.div
                                        animate={{ x: [0, -10, 0] }}
                                        transition={{ repeat: Infinity, duration: 1 }}
                                        className="w-3 h-3 bg-green-500 rounded-full"
                                    />
                                    <ArrowLeft className="w-6 h-6 text-green-500" />
                                </motion.div>
                            )}
                            {getPowerFlowDirection() === "none" && (
                                <div className="text-slate-300 dark:text-slate-600 text-sm">— idle —</div>
                            )}
                        </div>

                        {/* EV */}
                        <motion.div
                            className={`flex flex-col items-center p-4 rounded-xl transition-colors ${state.powerMode !== "idle"
                                ? "bg-emerald-100 dark:bg-emerald-900/30 ring-2 ring-emerald-500"
                                : "bg-slate-100 dark:bg-slate-800"
                                }`}
                        >
                            <Car className="w-10 h-10 text-emerald-500" />
                            <span className="text-sm font-medium mt-2">
                                {state.selectedVehicle.make} {state.selectedVehicle.model.split(" ")[0]}
                            </span>
                            <div className="flex items-center gap-1 mt-1">
                                <Battery className={`w-4 h-4 ${state.batteryLevel > 60 ? "text-green-500" :
                                    state.batteryLevel > 30 ? "text-yellow-500" : "text-red-500"
                                    }`} />
                                <span className="text-xs font-medium">{state.batteryLevel}%</span>
                            </div>
                        </motion.div>

                        {/* Power Flow to Home */}
                        <div className="flex-1 flex items-center justify-center relative h-12">
                            {state.powerMode === "v2h" && (
                                <motion.div
                                    initial={{ x: -20, opacity: 0 }}
                                    animate={{ x: 0, opacity: 1 }}
                                    className="flex items-center gap-1"
                                >
                                    <ArrowRight className="w-6 h-6 text-amber-500" />
                                    <motion.div
                                        animate={{ x: [0, 10, 0] }}
                                        transition={{ repeat: Infinity, duration: 1 }}
                                        className="w-3 h-3 bg-amber-500 rounded-full"
                                    />
                                    <ArrowRight className="w-6 h-6 text-amber-500" />
                                </motion.div>
                            )}
                            {state.powerMode !== "v2h" && (
                                <div className="text-slate-300 dark:text-slate-600 text-sm">—</div>
                            )}
                        </div>

                        {/* Home */}
                        <motion.div
                            className={`flex flex-col items-center p-4 rounded-xl transition-colors ${state.powerMode === "v2h"
                                ? "bg-amber-100 dark:bg-amber-900/30 ring-2 ring-amber-500"
                                : "bg-slate-100 dark:bg-slate-800"
                                }`}
                        >
                            <Home className={`w-10 h-10 ${state.powerMode === "v2h" ? "text-amber-500" : "text-slate-400"
                                }`} />
                            <span className="text-sm font-medium mt-2">Home</span>
                            <span className="text-xs text-slate-500">{state.homeUsage} kWh/day</span>
                        </motion.div>
                    </div>

                    {/* Time of Day Toggle */}
                    <div className="mt-4 flex justify-center">
                        <button
                            onClick={() => setState({ ...state, timeOfDay: state.timeOfDay === "day" ? "night" : "day" })}
                            className="flex items-center gap-2 px-4 py-2 rounded-full bg-slate-200 dark:bg-slate-700 text-sm"
                        >
                            {state.timeOfDay === "day" ? (
                                <>
                                    <Sun className="w-4 h-4 text-yellow-500" />
                                    <span>Peak Hours (Day)</span>
                                </>
                            ) : (
                                <>
                                    <Moon className="w-4 h-4 text-indigo-400" />
                                    <span>Off-Peak (Night)</span>
                                </>
                            )}
                        </button>
                    </div>
                </div>

                {/* Mode Buttons */}
                <div className="grid grid-cols-4 gap-2 mb-6">
                    {[
                        { mode: "charging" as PowerMode, label: "Charge", icon: Zap, activeClasses: "border-blue-500 bg-blue-50 dark:bg-blue-900/30", iconActive: "text-blue-500" },
                        { mode: "idle" as PowerMode, label: "Idle", icon: Battery, activeClasses: "border-slate-500 bg-slate-50 dark:bg-slate-900/30", iconActive: "text-slate-500" },
                        { mode: "v2h" as PowerMode, label: "V2H", icon: Home, activeClasses: "border-amber-500 bg-amber-50 dark:bg-amber-900/30", iconActive: "text-amber-500" },
                        { mode: "v2g" as PowerMode, label: "V2G", icon: Zap, activeClasses: "border-green-500 bg-green-50 dark:bg-green-900/30", iconActive: "text-green-500" },
                    ].map(({ mode, label, icon: Icon, activeClasses, iconActive }) => (
                        <button
                            key={mode}
                            onClick={() => setState({ ...state, powerMode: mode })}
                            disabled={mode !== "charging" && mode !== "idle" && state.selectedVehicle.v2gStatus !== "Available"}
                            className={`flex flex-col items-center gap-1 p-3 rounded-lg border-2 transition-all ${state.powerMode === mode
                                ? activeClasses
                                : "border-slate-200 dark:border-slate-700 hover:border-slate-300"
                                } ${mode !== "charging" && mode !== "idle" && state.selectedVehicle.v2gStatus !== "Available"
                                    ? "opacity-50 cursor-not-allowed" : ""
                                }`}
                        >
                            <Icon className={`w-5 h-5 ${state.powerMode === mode ? iconActive : "text-slate-400"}`} />
                            <span className="text-xs font-medium">{label}</span>
                        </button>
                    ))}
                </div>

                {/* Sliders */}
                <div className="space-y-4 mb-6">
                    <div>
                        <div className="flex justify-between text-sm mb-1">
                            <span>Battery Level</span>
                            <span className="font-medium">{state.batteryLevel}%</span>
                        </div>
                        <input
                            type="range"
                            min="10"
                            max="100"
                            value={state.batteryLevel}
                            onChange={(e) => setState({ ...state, batteryLevel: parseInt(e.target.value) })}
                            className="w-full accent-emerald-500"
                        />
                    </div>
                    <div>
                        <div className="flex justify-between text-sm mb-1">
                            <span>Daily Home Usage</span>
                            <span className="font-medium">{state.homeUsage} kWh</span>
                        </div>
                        <input
                            type="range"
                            min="10"
                            max="60"
                            value={state.homeUsage}
                            onChange={(e) => setState({ ...state, homeUsage: parseInt(e.target.value) })}
                            className="w-full accent-amber-500"
                        />
                    </div>
                    {/* Custom Electricity Rates - Professional stakeholder request */}
                    <div className="grid grid-cols-2 gap-4 pt-2 border-t border-slate-200 dark:border-slate-700">
                        <div>
                            <label className="block text-xs text-slate-500 mb-1">Peak Rate ($/kWh)</label>
                            <input
                                type="number"
                                step="0.01"
                                min="0.10"
                                max="1.00"
                                value={state.peakRate}
                                onChange={(e) => setState({ ...state, peakRate: parseFloat(e.target.value) || 0.35 })}
                                className="w-full px-3 py-1.5 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
                            />
                        </div>
                        <div>
                            <label className="block text-xs text-slate-500 mb-1">Off-Peak Rate ($/kWh)</label>
                            <input
                                type="number"
                                step="0.01"
                                min="0.05"
                                max="0.50"
                                value={state.offPeakRate}
                                onChange={(e) => setState({ ...state, offPeakRate: parseFloat(e.target.value) || 0.10 })}
                                className="w-full px-3 py-1.5 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
                            />
                        </div>
                    </div>
                </div>

                {/* Results */}
                <div className="grid grid-cols-2 gap-4">
                    <div className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl p-4 text-white">
                        <div className="flex items-center gap-2 mb-2">
                            <DollarSign className="w-5 h-5" />
                            <span className="text-sm font-medium">Annual Savings</span>
                        </div>
                        <div className="text-2xl font-bold">${economics.netAnnualBenefit}</div>
                        <div className="text-xs text-white/70 mt-1">
                            Payback: {economics.paybackYears === Infinity ? "N/A" : `${economics.paybackYears} years`}
                        </div>
                    </div>
                    <div className="bg-gradient-to-br from-amber-500 to-orange-600 rounded-xl p-4 text-white">
                        <div className="flex items-center gap-2 mb-2">
                            <Home className="w-5 h-5" />
                            <span className="text-sm font-medium">Backup Power</span>
                        </div>
                        <div className="text-2xl font-bold">{backupHours} hours</div>
                        <div className="text-xs text-white/70 mt-1">
                            At current battery level
                        </div>
                    </div>
                </div>

                {/* Vehicle V2G Status */}
                {state.selectedVehicle.v2gStatus !== "Available" && (
                    <div className="mt-4 p-3 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg flex items-start gap-2">
                        <Info className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                        <div className="text-sm text-yellow-800 dark:text-yellow-200">
                            <strong>{state.selectedVehicle.make} {state.selectedVehicle.model}</strong> — {state.selectedVehicle.v2gStatus}.
                            {state.selectedVehicle.notes && <span className="block text-xs mt-1">{state.selectedVehicle.notes}</span>}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
