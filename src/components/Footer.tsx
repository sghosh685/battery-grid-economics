import Link from "next/link";
import { Zap, Github, Twitter, Linkedin, Scale, BookOpen, FileText, Radio, Plug, Code } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Brand */}
                    <div className="col-span-1 md:col-span-1">
                        <Link href="/" className="flex items-center gap-2 mb-4">
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-emerald-500 flex items-center justify-center">
                                <Zap className="w-6 h-6 text-white" />
                            </div>
                            <span className="font-bold text-lg">Modern Energy</span>
                        </Link>
                        <p className="text-slate-600 dark:text-slate-400 text-sm">
                            Interactive clean energy education for a sustainable future.
                        </p>
                    </div>

                    {/* Modules */}
                    <div>
                        <h4 className="font-semibold mb-4">Modules</h4>
                        <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                            <li><Link href="/grid-challenge" className="hover:text-blue-600 transition-colors">Grid Challenge</Link></li>
                            <li><Link href="/battery-solutions" className="hover:text-blue-600 transition-colors">Battery Solutions</Link></li>
                            <li><Link href="/simulator" className="hover:text-blue-600 transition-colors">Grid Simulator</Link></li>
                            <li><Link href="/live" className="hover:text-blue-600 transition-colors flex items-center gap-1"><Radio className="w-3 h-3" /> Live Dashboard</Link></li>
                            <li><Link href="/v2g" className="hover:text-blue-600 transition-colors flex items-center gap-1"><Plug className="w-3 h-3" /> V2G</Link></li>
                            <li><Link href="/case-studies" className="hover:text-blue-600 transition-colors">Case Studies</Link></li>
                        </ul>
                    </div>

                    {/* Learn */}
                    <div>
                        <h4 className="font-semibold mb-4">Learn</h4>
                        <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                            <li><Link href="/learn" className="hover:text-blue-600 transition-colors flex items-center gap-1"><span className="w-3 h-3 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full"></span> Learning Dashboard</Link></li>
                            <li><Link href="/policy" className="hover:text-blue-600 transition-colors flex items-center gap-1"><Scale className="w-3 h-3" /> Policy</Link></li>
                            <li><Link href="/glossary" className="hover:text-blue-600 transition-colors flex items-center gap-1"><BookOpen className="w-3 h-3" /> Glossary</Link></li>
                            <li><Link href="/resources" className="hover:text-blue-600 transition-colors flex items-center gap-1"><FileText className="w-3 h-3" /> Resources</Link></li>
                            <li><Link href="/api-docs" className="hover:text-blue-600 transition-colors flex items-center gap-1"><Code className="w-3 h-3" /> API Docs</Link></li>
                        </ul>
                    </div>

                    {/* External */}
                    <div>
                        <h4 className="font-semibold mb-4">External</h4>
                        <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                            <li><a href="https://www.caiso.com" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 transition-colors">CAISO Data</a></li>
                            <li><a href="https://www.eia.gov" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 transition-colors">EIA Statistics</a></li>
                            <li><a href="https://batteryuniversity.com" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 transition-colors">Battery University</a></li>
                            <li><a href="https://atb.nrel.gov" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 transition-colors">NREL ATB</a></li>
                        </ul>
                    </div>
                </div>

                {/* Bottom */}
                <div className="mt-12 pt-8 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row justify-between items-center gap-4">
                    <p className="text-sm text-slate-500">
                        © 2026 Modern Energy Systems. Built with 💚 for a sustainable future.
                    </p>
                    <div className="flex items-center gap-4">
                        <a href="#" className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors" aria-label="GitHub">
                            <Github className="w-5 h-5" />
                        </a>
                        <a href="#" className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors" aria-label="Twitter">
                            <Twitter className="w-5 h-5" />
                        </a>
                        <a href="#" className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors" aria-label="LinkedIn">
                            <Linkedin className="w-5 h-5" />
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
