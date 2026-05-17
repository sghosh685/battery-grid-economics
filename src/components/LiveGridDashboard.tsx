"use client";

/**
 * Live Grid Dashboard Component (Data Engineer requirement)
 * Shows real-time grid data with auto-refresh
 */

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
    Activity,
    Zap,
    Leaf,
    DollarSign,
    RefreshCw,
    TrendingUp,
    TrendingDown,
    Sun,
    Wind,
    Gauge,
    Download
} from "lucide-react";
import {
    GridDataPoint,
    GRID_REGIONS,
    generateRealtimeData,
    generateHistoricalData,
    formatPower,
    formatPrice,
    formatCarbon,
    getCarbonLevel
} from "@/lib/gridData";

interface LiveGridDashboardProps {
    defaultRegion?: string;
}

export default function LiveGridDashboard({ defaultRegion = "caiso" }: LiveGridDashboardProps) {
    const [region, setRegion] = useState(defaultRegion);
    const [currentData, setCurrentData] = useState<GridDataPoint | null>(null);
    const [historicalData, setHistoricalData] = useState<GridDataPoint[]>([]);
    const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
    const [isRefreshing, setIsRefreshing] = useState(false);

    // Fetch data on mount and every 5 minutes
    useEffect(() => {
        const fetchData = () => {
            setIsRefreshing(true);
            const current = generateRealtimeData(region);
            const historical = generateHistoricalData(region, 24);
            setCurrentData(current);
            setHistoricalData(historical);
            setLastUpdated(new Date());
            setIsRefreshing(false);
        };

        fetchData();
        const interval = setInterval(fetchData, 5 * 60 * 1000); // 5 minutes

        return () => clearInterval(interval);
    }, [region]);

    const handleRefresh = () => {
        setIsRefreshing(true);
        const current = generateRealtimeData(region);
        const historical = generateHistoricalData(region, 24);
        setCurrentData(current);
        setHistoricalData(historical);
        setLastUpdated(new Date());
        setTimeout(() => setIsRefreshing(false), 500);
    };

    // Data Export Functions (Frontend Engineer requirement)
    const exportToJSON = () => {
        const exportData = {
            region,
            exported_at: new Date().toISOString(),
            current: currentData,
            historical: historicalData.map(d => ({
                ...d,
                timestamp: d.timestamp.toISOString()
            }))
        };
        const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `grid-data-${region}-${new Date().toISOString().split("T")[0]}.json`;
        a.click();
        URL.revokeObjectURL(url);
    };

    const exportToCSV = () => {
        const headers = ["timestamp", "demand_mw", "supply_mw", "renewable_percent", "carbon_intensity_gco2_kwh", "price_usd_mwh"];
        const rows = historicalData.map(d => [
            d.timestamp.toISOString(),
            d.demand,
            d.supply,
            d.renewablePercent,
            d.carbonIntensity,
            d.price
        ]);
        const csv = [headers.join(","), ...rows.map(r => r.join(","))].join("\n");
        const blob = new Blob([csv], { type: "text/csv" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `grid-data-${region}-${new Date().toISOString().split("T")[0]}.csv`;
        a.click();
        URL.revokeObjectURL(url);
    };

    const carbonLevel = currentData ? getCarbonLevel(currentData.carbonIntensity) : "medium";
    const carbonColors = {
        low: "text-green-500 bg-green-100 dark:bg-green-900/30",
        medium: "text-yellow-500 bg-yellow-100 dark:bg-yellow-900/30",
        high: "text-red-500 bg-red-100 dark:bg-red-900/30"
    };

    if (!currentData) {
        return (
            <div className="p-8 text-center">
                <RefreshCw className="w-8 h-8 animate-spin mx-auto text-blue-500" />
                <p className="mt-2 text-slate-500">Loading grid data...</p>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold flex items-center gap-2">
                        <Activity className="w-6 h-6 text-blue-500" />
                        Live Grid Dashboard
                    </h2>
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                        Real-time electricity grid data
                    </p>
                </div>

                <div className="flex items-center gap-3">
                    {/* Region Selector */}
                    <select
                        value={region}
                        onChange={(e) => setRegion(e.target.value)}
                        className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800"
                    >
                        {GRID_REGIONS.map((r) => (
                            <option key={r.id} value={r.id}>
                                {r.name}
                            </option>
                        ))}
                    </select>

                    {/* Export Buttons (Frontend Engineer requirement) */}
                    <div className="flex items-center gap-1">
                        <button
                            onClick={exportToJSON}
                            className="px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors flex items-center gap-1"
                            aria-label="Export as JSON"
                        >
                            <Download className="w-4 h-4" />
                            <span className="hidden sm:inline">JSON</span>
                        </button>
                        <button
                            onClick={exportToCSV}
                            className="px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors flex items-center gap-1"
                            aria-label="Export as CSV"
                        >
                            <Download className="w-4 h-4" />
                            <span className="hidden sm:inline">CSV</span>
                        </button>
                    </div>

                    {/* Refresh Button */}
                    <button
                        onClick={handleRefresh}
                        disabled={isRefreshing}
                        className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                        aria-label="Refresh data"
                    >
                        <RefreshCw className={`w-5 h-5 ${isRefreshing ? "animate-spin" : ""}`} />
                    </button>
                </div>
            </div>

            {/* Last Updated */}
            {lastUpdated && (
                <p className="text-xs text-slate-400">
                    Last updated: {lastUpdated.toLocaleTimeString()}
                </p>
            )}

            {/* Stats Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {/* Demand */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white dark:bg-slate-800 rounded-xl p-5 border border-slate-200 dark:border-slate-700"
                >
                    <div className="flex items-center gap-2 text-slate-500 mb-2">
                        <Zap className="w-4 h-4" />
                        <span className="text-sm">Current Demand</span>
                    </div>
                    <div className="text-2xl font-bold">{formatPower(currentData.demand)}</div>
                    <div className="flex items-center gap-1 text-sm text-green-500 mt-1">
                        <TrendingUp className="w-3 h-3" />
                        <span>+2.3% vs yesterday</span>
                    </div>
                </motion.div>

                {/* Renewables */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="bg-white dark:bg-slate-800 rounded-xl p-5 border border-slate-200 dark:border-slate-700"
                >
                    <div className="flex items-center gap-2 text-slate-500 mb-2">
                        <Leaf className="w-4 h-4" />
                        <span className="text-sm">Renewable %</span>
                    </div>
                    <div className="text-2xl font-bold text-green-500">{currentData.renewablePercent}%</div>
                    <div className="flex items-center gap-2 mt-2">
                        <Sun className="w-4 h-4 text-yellow-500" />
                        <Wind className="w-4 h-4 text-blue-400" />
                    </div>
                </motion.div>

                {/* Carbon Intensity */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="bg-white dark:bg-slate-800 rounded-xl p-5 border border-slate-200 dark:border-slate-700"
                >
                    <div className="flex items-center gap-2 text-slate-500 mb-2">
                        <Gauge className="w-4 h-4" />
                        <span className="text-sm">Carbon Intensity</span>
                    </div>
                    <div className="text-2xl font-bold">{formatCarbon(currentData.carbonIntensity)}</div>
                    <div className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs mt-2 ${carbonColors[carbonLevel]}`}>
                        {carbonLevel === "low" && "Low"}
                        {carbonLevel === "medium" && "Medium"}
                        {carbonLevel === "high" && "High"}
                    </div>
                </motion.div>

                {/* Price */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="bg-white dark:bg-slate-800 rounded-xl p-5 border border-slate-200 dark:border-slate-700"
                >
                    <div className="flex items-center gap-2 text-slate-500 mb-2">
                        <DollarSign className="w-4 h-4" />
                        <span className="text-sm">Spot Price</span>
                    </div>
                    <div className="text-2xl font-bold">{formatPrice(currentData.price)}</div>
                    <div className="flex items-center gap-1 text-sm text-red-500 mt-1">
                        <TrendingDown className="w-3 h-3" />
                        <span>-5.2% vs peak</span>
                    </div>
                </motion.div>
            </div>

            {/* Supply/Demand Balance */}
            <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700">
                <h3 className="font-semibold mb-4">Supply vs Demand Balance</h3>
                <div className="flex items-center gap-4">
                    <div className="flex-1">
                        <div className="flex justify-between text-sm mb-1">
                            <span>Demand</span>
                            <span>{formatPower(currentData.demand)}</span>
                        </div>
                        <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                            <div
                                className="h-full bg-blue-500 rounded-full"
                                style={{ width: `${(currentData.demand / Math.max(currentData.demand, currentData.supply)) * 100}%` }}
                            />
                        </div>
                    </div>
                    <div className="flex-1">
                        <div className="flex justify-between text-sm mb-1">
                            <span>Supply</span>
                            <span>{formatPower(currentData.supply)}</span>
                        </div>
                        <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                            <div
                                className="h-full bg-green-500 rounded-full"
                                style={{ width: `${(currentData.supply / Math.max(currentData.demand, currentData.supply)) * 100}%` }}
                            />
                        </div>
                    </div>
                </div>
                <div className="mt-4 text-center">
                    <span className={`text-sm font-medium ${currentData.supply >= currentData.demand ? "text-green-500" : "text-red-500"}`}>
                        {currentData.supply >= currentData.demand
                            ? `Surplus: ${formatPower(currentData.supply - currentData.demand)}`
                            : `Deficit: ${formatPower(currentData.demand - currentData.supply)}`
                        }
                    </span>
                </div>
            </div>

            {/* 24-Hour Trend */}
            <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700">
                <h3 className="font-semibold mb-4">24-Hour Demand Trend</h3>
                <div className="h-40 flex items-end gap-1">
                    {historicalData.slice(-24).map((point, i) => {
                        const maxDemand = Math.max(...historicalData.map(d => d.demand));
                        const height = (point.demand / maxDemand) * 100;
                        const isNow = i === historicalData.length - 1;

                        return (
                            <div
                                key={i}
                                className="flex-1 flex flex-col items-center"
                            >
                                <div
                                    className={`w-full rounded-t transition-all ${isNow
                                        ? "bg-blue-500"
                                        : point.renewablePercent > 40
                                            ? "bg-green-400 dark:bg-green-600"
                                            : "bg-slate-300 dark:bg-slate-600"
                                        }`}
                                    style={{ height: `${height}%` }}
                                />
                                {i % 4 === 0 && (
                                    <span className="text-xs text-slate-400 mt-1">
                                        {point.timestamp.getHours()}:00
                                    </span>
                                )}
                            </div>
                        );
                    })}
                </div>
                <div className="flex items-center gap-4 mt-4 text-xs text-slate-500">
                    <div className="flex items-center gap-1">
                        <div className="w-3 h-3 bg-green-400 rounded" />
                        <span>&gt;40% renewable</span>
                    </div>
                    <div className="flex items-center gap-1">
                        <div className="w-3 h-3 bg-slate-300 rounded" />
                        <span>&lt;40% renewable</span>
                    </div>
                    <div className="flex items-center gap-1">
                        <div className="w-3 h-3 bg-blue-500 rounded" />
                        <span>Now</span>
                    </div>
                </div>
            </div>

            {/* Data Source */}
            <p className="text-xs text-slate-400 text-center">
                Data simulated for demonstration. In production, would connect to CAISO/ERCOT APIs.
            </p>
        </div>
    );
}
