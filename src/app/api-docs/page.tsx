"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Code, Copy, CheckCircle, ArrowRight, Terminal, Braces, Database, Zap } from "lucide-react";

const endpoints = [
    {
        method: "GET",
        path: "/api/grid",
        description: "Get real-time and historical grid data",
        params: [
            { name: "region", type: "string", required: false, default: "caiso", description: "Grid region: caiso, ercot, pjm, nyiso" },
            { name: "hours", type: "integer", required: false, default: "24", description: "Hours of historical data (1-168)" },
        ],
        response: `{
  "region": {
    "id": "caiso",
    "name": "California ISO",
    "operator": "CAISO",
    "timezone": "America/Los_Angeles"
  },
  "current": {
    "timestamp": "2026-01-11T12:30:00Z",
    "demand_mw": 25432,
    "supply_mw": 25689,
    "renewable_percent": 48,
    "carbon_intensity_gco2_kwh": 262,
    "price_usd_mwh": 59.70
  },
  "historical": [...],
  "meta": {
    "data_source": "Simulated (demo mode)",
    "update_frequency": "5 minutes",
    "documentation": "/api/grid/docs"
  }
}`,
    },
];

const codeExamples = {
    curl: `curl -X GET "https://modern-energy-systems.vercel.app/api/grid?region=caiso&hours=24"`,
    javascript: `const response = await fetch('/api/grid?region=caiso&hours=24');
const data = await response.json();
console.log(data.current.renewable_percent);`,
    python: `import requests

response = requests.get(
    'https://modern-energy-systems.vercel.app/api/grid',
    params={'region': 'caiso', 'hours': 24}
)
data = response.json()
print(f"Renewable: {data['current']['renewable_percent']}%")`,
};

export default function APIDocsPage() {
    const [copiedCode, setCopiedCode] = useState<string | null>(null);
    const [activeTab, setActiveTab] = useState<"curl" | "javascript" | "python">("curl");

    const copyCode = (code: string, key: string) => {
        navigator.clipboard.writeText(code);
        setCopiedCode(key);
        setTimeout(() => setCopiedCode(null), 2000);
    };

    return (
        <div className="min-h-screen pt-20">
            {/* Hero */}
            <section className="py-12 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm text-sm mb-6">
                            <Code className="w-4 h-4" />
                            Developer API
                        </div>
                        <h1 className="text-4xl sm:text-5xl font-bold mb-4">
                            Grid Data API
                        </h1>
                        <p className="text-xl text-white/70 max-w-2xl">
                            Access real-time electricity grid data via our REST API.
                            Build applications, research tools, or integrate with your systems.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Quick Start */}
            <section className="py-8 bg-slate-50 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid sm:grid-cols-3 gap-4">
                        {[
                            { icon: Zap, label: "No Auth Required", desc: "Get started immediately" },
                            { icon: Database, label: "4 Regions", desc: "CAISO, ERCOT, PJM, NYISO" },
                            { icon: Terminal, label: "JSON Response", desc: "Easy to parse" },
                        ].map((feature, i) => (
                            <div key={i} className="flex items-center gap-3 p-4 bg-white dark:bg-slate-900 rounded-lg">
                                <feature.icon className="w-6 h-6 text-blue-500" />
                                <div>
                                    <div className="font-semibold">{feature.label}</div>
                                    <div className="text-sm text-slate-500">{feature.desc}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Endpoints */}
            <section className="py-12 bg-white dark:bg-slate-900">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-2xl font-bold mb-8">Endpoints</h2>

                    {endpoints.map((endpoint, i) => (
                        <div key={i} className="mb-8 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
                            {/* Endpoint Header */}
                            <div className="flex items-center gap-3 px-6 py-4 border-b border-slate-200 dark:border-slate-700">
                                <span className="px-2 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs font-mono font-bold rounded">
                                    {endpoint.method}
                                </span>
                                <code className="text-blue-600 dark:text-blue-400 font-mono">{endpoint.path}</code>
                            </div>

                            <div className="p-6">
                                <p className="text-slate-600 dark:text-slate-400 mb-6">{endpoint.description}</p>

                                {/* Parameters */}
                                <h4 className="font-semibold mb-3">Parameters</h4>
                                <div className="overflow-x-auto mb-6">
                                    <table className="w-full text-sm">
                                        <thead>
                                            <tr className="border-b border-slate-200 dark:border-slate-700">
                                                <th className="text-left py-2 pr-4">Name</th>
                                                <th className="text-left py-2 pr-4">Type</th>
                                                <th className="text-left py-2 pr-4">Required</th>
                                                <th className="text-left py-2 pr-4">Default</th>
                                                <th className="text-left py-2">Description</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {endpoint.params.map((param, j) => (
                                                <tr key={j} className="border-b border-slate-100 dark:border-slate-800">
                                                    <td className="py-2 pr-4 font-mono text-blue-600 dark:text-blue-400">{param.name}</td>
                                                    <td className="py-2 pr-4 text-slate-500">{param.type}</td>
                                                    <td className="py-2 pr-4">{param.required ? "Yes" : "No"}</td>
                                                    <td className="py-2 pr-4 font-mono text-slate-500">{param.default}</td>
                                                    <td className="py-2 text-slate-600 dark:text-slate-400">{param.description}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>

                                {/* Response */}
                                <h4 className="font-semibold mb-3">Response</h4>
                                <div className="relative">
                                    <pre className="bg-slate-900 text-slate-100 rounded-lg p-4 overflow-x-auto text-sm">
                                        <code>{endpoint.response}</code>
                                    </pre>
                                    <button
                                        onClick={() => copyCode(endpoint.response, `response-${i}`)}
                                        className="absolute top-2 right-2 p-2 bg-slate-800 hover:bg-slate-700 rounded text-slate-400 hover:text-white transition-colors"
                                    >
                                        {copiedCode === `response-${i}` ? <CheckCircle className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Code Examples */}
            <section className="py-12 bg-slate-50 dark:bg-slate-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-2xl font-bold mb-8">Code Examples</h2>

                    <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
                        {/* Tabs */}
                        <div className="flex border-b border-slate-200 dark:border-slate-700">
                            {(["curl", "javascript", "python"] as const).map((tab) => (
                                <button
                                    key={tab}
                                    onClick={() => setActiveTab(tab)}
                                    className={`px-4 py-3 text-sm font-medium transition-colors ${activeTab === tab
                                            ? "bg-blue-500 text-white"
                                            : "text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800"
                                        }`}
                                >
                                    {tab.charAt(0).toUpperCase() + tab.slice(1)}
                                </button>
                            ))}
                        </div>

                        {/* Code */}
                        <div className="relative">
                            <pre className="bg-slate-900 text-slate-100 p-6 overflow-x-auto text-sm">
                                <code>{codeExamples[activeTab]}</code>
                            </pre>
                            <button
                                onClick={() => copyCode(codeExamples[activeTab], activeTab)}
                                className="absolute top-4 right-4 p-2 bg-slate-800 hover:bg-slate-700 rounded text-slate-400 hover:text-white transition-colors"
                            >
                                {copiedCode === activeTab ? <CheckCircle className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-12 bg-blue-600 text-white">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-2xl font-bold mb-4">Try It Now</h2>
                    <p className="text-blue-100 mb-6">
                        The API is free to use. No authentication required for basic access.
                    </p>
                    <div className="flex flex-wrap justify-center gap-4">
                        <Link
                            href="/live"
                            className="inline-flex items-center gap-2 px-6 py-3 bg-white text-blue-600 font-semibold rounded-xl hover:bg-blue-50 transition-colors"
                        >
                            View Live Dashboard
                            <ArrowRight className="w-5 h-5" />
                        </Link>
                        <a
                            href="/api/grid?region=caiso&hours=24"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-6 py-3 bg-blue-500 text-white font-semibold rounded-xl hover:bg-blue-400 transition-colors"
                        >
                            <Braces className="w-5 h-5" />
                            Test API Endpoint
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
}
