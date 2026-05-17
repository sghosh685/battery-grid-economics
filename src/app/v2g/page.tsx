"use client";

/**
 * V2G (Vehicle-to-Grid) Page
 * Educational module on bidirectional EV charging
 */

import { useState, useMemo } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
    Car,
    Zap,
    Home,
    Battery,
    DollarSign,
    ArrowRight,
    ArrowLeftRight,
    Shield,
    Sun,
    TrendingDown,
    Check,
    X,
    Info,
    ChevronDown,
    ChevronUp
} from "lucide-react";
import V2GSimulator from "@/components/V2GSimulator";
import {
    V2G_VEHICLES,
    V2G_USE_CASES,
    V2G_VS_V2H,
    getV2GCapableVehicles
} from "@/lib/v2gData";

export default function V2GPage() {
    const [expandedVehicle, setExpandedVehicle] = useState<string | null>(null);
    const [makeFilter, setMakeFilter] = useState<string>("All");
    const [statusFilter, setStatusFilter] = useState<string>("All");
    const v2gCapable = getV2GCapableVehicles();

    // Get unique makes for filter
    const uniqueMakes = useMemo(() => {
        const makes = [...new Set(V2G_VEHICLES.map(v => v.make))];
        return ["All", ...makes.sort()];
    }, []);

    // Filter vehicles based on selection
    const filteredVehicles = useMemo(() => {
        return V2G_VEHICLES.filter(v => {
            const matchesMake = makeFilter === "All" || v.make === makeFilter;
            const matchesStatus = statusFilter === "All" || v.v2gStatus === statusFilter;
            return matchesMake && matchesStatus;
        });
    }, [makeFilter, statusFilter]);

    return (
        <div className="min-h-screen pt-20">
            {/* Hero Section */}
            <section className="py-16 bg-gradient-to-br from-emerald-600 via-green-700 to-teal-800 text-white relative overflow-hidden">
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-20 left-10 w-40 h-40 border border-white rounded-full" />
                    <div className="absolute bottom-10 right-20 w-60 h-60 border border-white rounded-full" />
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center max-w-4xl mx-auto"
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm text-sm mb-6">
                            <Car className="w-4 h-4" />
                            Phase 3: Emerging Technology
                        </div>

                        <h1 className="text-4xl sm:text-6xl font-bold mb-6">
                            Vehicle-to-Grid
                            <span className="block text-emerald-200">(V2G)</span>
                        </h1>

                        <p className="text-xl text-white/80 mb-8">
                            Your EV isn&apos;t just transportation — it&apos;s a mobile power plant.
                            Learn how bidirectional charging lets you power your home,
                            earn money, and stabilize the grid.
                        </p>

                        <div className="flex flex-wrap justify-center gap-4">
                            <a
                                href="#simulator"
                                className="inline-flex items-center gap-2 px-6 py-3 bg-white text-emerald-700 font-semibold rounded-xl hover:bg-emerald-50 transition-colors"
                            >
                                Try the Simulator
                                <ArrowRight className="w-5 h-5" />
                            </a>
                            <a
                                href="#vehicles"
                                className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-500/30 backdrop-blur-sm text-white font-semibold rounded-xl hover:bg-emerald-500/40 transition-colors"
                            >
                                Compatible Vehicles
                            </a>
                        </div>
                    </motion.div>

                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-4 mt-12 max-w-3xl mx-auto">
                        {[
                            { value: `${v2gCapable.length}+`, label: "V2G Vehicles" },
                            { value: "100+ hrs", label: "Backup Power" },
                            { value: "$500+/yr", label: "Potential Savings" }
                        ].map((stat, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 + i * 0.1 }}
                                className="text-center p-4 rounded-xl bg-white/10 backdrop-blur-sm"
                            >
                                <div className="text-2xl sm:text-3xl font-bold">{stat.value}</div>
                                <div className="text-sm text-white/70">{stat.label}</div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* What is V2G? */}
            <section className="py-16 bg-white dark:bg-slate-900">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-3xl font-bold mb-6">What is V2G?</h2>
                            <p className="text-lg text-slate-600 dark:text-slate-400 mb-6">
                                <strong>Vehicle-to-Grid (V2G)</strong> technology allows electric vehicles
                                to send stored energy back to the power grid. Instead of just consuming
                                electricity, your EV becomes a distributed energy resource.
                            </p>
                            <ul className="space-y-4">
                                {[
                                    "EVs have large batteries (40-200 kWh) that sit idle 95% of the time",
                                    "V2G lets you sell power back during peak demand for profit",
                                    "Helps stabilize the grid as more renewables come online",
                                    "Can power your home during outages (V2H capability)"
                                ].map((item, i) => (
                                    <li key={i} className="flex items-start gap-3">
                                        <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="bg-slate-50 dark:bg-slate-800 rounded-2xl p-8">
                            <div className="flex items-center justify-center gap-4">
                                <div className="flex flex-col items-center">
                                    <div className="w-20 h-20 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                                        <Zap className="w-10 h-10 text-blue-500" />
                                    </div>
                                    <span className="mt-2 font-medium">Grid</span>
                                </div>
                                <ArrowLeftRight className="w-8 h-8 text-green-500" />
                                <div className="flex flex-col items-center">
                                    <div className="w-20 h-20 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                                        <Car className="w-10 h-10 text-green-500" />
                                    </div>
                                    <span className="mt-2 font-medium">EV</span>
                                </div>
                                <ArrowLeftRight className="w-8 h-8 text-amber-500" />
                                <div className="flex flex-col items-center">
                                    <div className="w-20 h-20 rounded-full bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center">
                                        <Home className="w-10 h-10 text-amber-500" />
                                    </div>
                                    <span className="mt-2 font-medium">Home</span>
                                </div>
                            </div>
                            <p className="text-center mt-6 text-sm text-slate-500">
                                Bidirectional power flow enables V2G, V2H, and V2L
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Use Cases */}
            <section className="py-16 bg-slate-50 dark:bg-slate-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold text-center mb-12">V2G Use Cases</h2>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {V2G_USE_CASES.map((useCase, i) => {
                            const icons: Record<string, React.ReactNode> = {
                                TrendingDown: <TrendingDown className="w-8 h-8 text-green-500" />,
                                Home: <Home className="w-8 h-8 text-amber-500" />,
                                Zap: <Zap className="w-8 h-8 text-blue-500" />,
                                Sun: <Sun className="w-8 h-8 text-yellow-500" />
                            };
                            return (
                                <motion.div
                                    key={useCase.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 }}
                                    className="bg-white dark:bg-slate-900 rounded-xl p-6 border border-slate-200 dark:border-slate-700"
                                >
                                    <div className="mb-4">{icons[useCase.icon]}</div>
                                    <h3 className="text-lg font-semibold mb-2">{useCase.title}</h3>
                                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">
                                        {useCase.description}
                                    </p>
                                    <div className="text-sm font-medium text-green-600 dark:text-green-400">
                                        {useCase.savings}
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* V2G Simulator */}
            <section id="simulator" className="py-16 bg-white dark:bg-slate-900">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold text-center mb-4">Interactive V2G Simulator</h2>
                    <p className="text-center text-slate-600 dark:text-slate-400 mb-8">
                        Explore how V2G works with your vehicle and see potential savings
                    </p>
                    <V2GSimulator />
                </div>
            </section>

            {/* V2G vs V2H vs V2L */}
            <section className="py-16 bg-slate-50 dark:bg-slate-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold text-center mb-12">V2G vs V2H vs V2L</h2>
                    <div className="grid md:grid-cols-3 gap-6">
                        {Object.entries(V2G_VS_V2H).map(([key, data]) => (
                            <div
                                key={key}
                                className={`rounded-xl p-6 border-2 ${key === "v2g"
                                    ? "border-green-500 bg-green-50 dark:bg-green-900/20"
                                    : key === "v2h"
                                        ? "border-amber-500 bg-amber-50 dark:bg-amber-900/20"
                                        : "border-blue-500 bg-blue-50 dark:bg-blue-900/20"
                                    }`}
                            >
                                <h3 className="text-xl font-bold mb-2">{data.name}</h3>
                                <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
                                    {data.description}
                                </p>
                                <div className="mb-4">
                                    <h4 className="text-sm font-semibold text-green-600 dark:text-green-400 mb-2">Pros</h4>
                                    <ul className="space-y-1">
                                        {data.pros.map((pro, i) => (
                                            <li key={i} className="flex items-start gap-2 text-sm">
                                                <Check className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                                                <span>{pro}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                <div>
                                    <h4 className="text-sm font-semibold text-red-600 dark:text-red-400 mb-2">Cons</h4>
                                    <ul className="space-y-1">
                                        {data.cons.map((con, i) => (
                                            <li key={i} className="flex items-start gap-2 text-sm">
                                                <X className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                                                <span>{con}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Warranty & Battery Impact - Professional stakeholder request */}
            <section className="py-16 bg-white dark:bg-slate-900">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold text-center mb-4">Battery Warranty & V2G</h2>
                    <p className="text-center text-slate-600 dark:text-slate-400 mb-8 max-w-2xl mx-auto">
                        A common concern: does V2G void your warranty or degrade your battery faster?
                    </p>
                    <div className="grid md:grid-cols-2 gap-8">
                        <div className="bg-green-50 dark:bg-green-900/20 rounded-xl p-6 border border-green-200 dark:border-green-800">
                            <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                                <Check className="w-5 h-5 text-green-500" />
                                Good News
                            </h3>
                            <ul className="space-y-3 text-sm">
                                <li className="flex items-start gap-2">
                                    <Check className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                                    <span><strong>Ford, GM, Nissan</strong> explicitly support V2G/V2H in their warranties</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <Check className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                                    <span><strong>LFP batteries</strong> can handle 3,000-5,000 cycles with minimal degradation</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <Check className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                                    <span><strong>V2G cycles are shallow</strong> (10-30% DoD), much gentler than driving</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <Check className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                                    <span><strong>BMS systems</strong> protect battery from harmful charge/discharge patterns</span>
                                </li>
                            </ul>
                        </div>
                        <div className="bg-amber-50 dark:bg-amber-900/20 rounded-xl p-6 border border-amber-200 dark:border-amber-800">
                            <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                                <Shield className="w-5 h-5 text-amber-500" />
                                Considerations
                            </h3>
                            <ul className="space-y-3 text-sm">
                                <li className="flex items-start gap-2">
                                    <Info className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
                                    <span><strong>Tesla</strong> does not currently support V2G and warranty language is cautious</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <Info className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
                                    <span><strong>NMC batteries</strong> may degrade slightly faster than LFP with heavy cycling</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <Info className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
                                    <span><strong>Use approved equipment</strong> to maintain warranty coverage</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <Info className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
                                    <span><strong>Check your region</strong> — V2G regulations vary by state/country</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <p className="text-center text-sm text-slate-500 mt-6">
                        Always verify current warranty terms with your manufacturer before enabling V2G.
                    </p>
                </div>
            </section>

            {/* Compatible Vehicles */}
            <section id="vehicles" className="py-16 bg-white dark:bg-slate-900">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold text-center mb-4">Compatible Vehicles</h2>
                    <p className="text-center text-slate-600 dark:text-slate-400 mb-8">
                        {V2G_VEHICLES.length} vehicles tracked • {v2gCapable.length} with full V2G
                    </p>

                    {/* Filters - Engineer stakeholder request */}
                    <div className="flex flex-wrap justify-center gap-4 mb-6">
                        <div className="flex items-center gap-2">
                            <label className="text-sm font-medium">Make:</label>
                            <select
                                value={makeFilter}
                                onChange={(e) => setMakeFilter(e.target.value)}
                                className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm"
                            >
                                {uniqueMakes.map(make => (
                                    <option key={make} value={make}>{make}</option>
                                ))}
                            </select>
                        </div>
                        <div className="flex items-center gap-2">
                            <label className="text-sm font-medium">Status:</label>
                            <select
                                value={statusFilter}
                                onChange={(e) => setStatusFilter(e.target.value)}
                                className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm"
                            >
                                <option value="All">All</option>
                                <option value="Available">Available</option>
                                <option value="V2L Only">V2L Only</option>
                                <option value="Planned">Planned</option>
                                <option value="Not Supported">Not Supported</option>
                            </select>
                        </div>
                    </div>

                    {/* Status Legend */}
                    <div className="flex flex-wrap justify-center gap-4 mb-8">
                        {[
                            { status: "Available", color: "bg-green-500" },
                            { status: "V2L Only", color: "bg-blue-500" },
                            { status: "Planned", color: "bg-yellow-500" },
                            { status: "Not Supported", color: "bg-slate-400" }
                        ].map(({ status, color }) => (
                            <button
                                key={status}
                                onClick={() => setStatusFilter(statusFilter === status ? "All" : status)}
                                className={`flex items-center gap-2 text-sm px-2 py-1 rounded-lg transition-colors ${statusFilter === status ? "bg-slate-200 dark:bg-slate-700" : "hover:bg-slate-100 dark:hover:bg-slate-800"}`}
                            >
                                <div className={`w-3 h-3 rounded-full ${color}`} />
                                <span>{status}</span>
                            </button>
                        ))}
                    </div>

                    <p className="text-center text-sm text-slate-500 mb-4">
                        Showing {filteredVehicles.length} of {V2G_VEHICLES.length} vehicles
                    </p>

                    {/* Vehicle Grid */}
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {filteredVehicles.map((vehicle) => (
                            <motion.div
                                key={vehicle.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden"
                            >
                                <div
                                    onClick={() => setExpandedVehicle(expandedVehicle === vehicle.id ? null : vehicle.id)}
                                    className="p-4 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                                >
                                    <div className="flex items-start justify-between">
                                        <div>
                                            <h3 className="font-semibold">
                                                {vehicle.make} {vehicle.model}
                                            </h3>
                                            <p className="text-sm text-slate-500">{vehicle.year}</p>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${vehicle.v2gStatus === "Available"
                                                ? "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400"
                                                : vehicle.v2gStatus === "V2L Only"
                                                    ? "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400"
                                                    : vehicle.v2gStatus === "Planned"
                                                        ? "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400"
                                                        : "bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-400"
                                                }`}>
                                                {vehicle.v2gStatus}
                                            </span>
                                            {expandedVehicle === vehicle.id ? (
                                                <ChevronUp className="w-5 h-5 text-slate-400" />
                                            ) : (
                                                <ChevronDown className="w-5 h-5 text-slate-400" />
                                            )}
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4 mt-3 text-sm">
                                        <div className="flex items-center gap-1">
                                            <Battery className="w-4 h-4 text-slate-400" />
                                            <span>{vehicle.batteryCapacity} kWh</span>
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <Zap className="w-4 h-4 text-slate-400" />
                                            <span>{vehicle.v2gStandard}</span>
                                        </div>
                                    </div>
                                </div>
                                {expandedVehicle === vehicle.id && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        className="px-4 pb-4 border-t border-slate-200 dark:border-slate-700"
                                    >
                                        <div className="pt-4 space-y-2 text-sm">
                                            <div className="flex justify-between">
                                                <span className="text-slate-500">Usable Capacity</span>
                                                <span>{vehicle.usableCapacity} kWh</span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span className="text-slate-500">Max Discharge</span>
                                                <span>{vehicle.maxDischargeRate > 0 ? `${vehicle.maxDischargeRate} kW` : "N/A"}</span>
                                            </div>
                                            {vehicle.notes && (
                                                <div className="pt-2 text-slate-600 dark:text-slate-400 border-t border-slate-200 dark:border-slate-700">
                                                    <Info className="w-4 h-4 inline mr-1" />
                                                    {vehicle.notes}
                                                </div>
                                            )}
                                        </div>
                                    </motion.div>
                                )}
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-16 bg-gradient-to-r from-emerald-600 to-teal-700 text-white">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-3xl font-bold mb-4">Ready to Explore More?</h2>
                    <p className="text-lg text-white/80 mb-8">
                        V2G is just one part of the energy transition. Explore how battery storage
                        is reshaping our grid.
                    </p>
                    <div className="flex flex-wrap justify-center gap-4">
                        <Link
                            href="/battery-solutions"
                            className="inline-flex items-center gap-2 px-6 py-3 bg-white text-emerald-700 font-semibold rounded-xl hover:bg-emerald-50 transition-colors"
                        >
                            <Battery className="w-5 h-5" />
                            Battery Solutions
                        </Link>
                        <Link
                            href="/live"
                            className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-500/30 text-white font-semibold rounded-xl hover:bg-emerald-500/40 transition-colors"
                        >
                            <Zap className="w-5 h-5" />
                            Live Grid Dashboard
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
