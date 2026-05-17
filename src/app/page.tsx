"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Zap,
  Battery,
  BarChart3,
  MapPin,
  ArrowRight,
  TrendingUp,
  Globe,
  Lightbulb,
  Trophy
} from "lucide-react";
import ProgressTracker from "@/components/ProgressTracker";


const modules = [
  {
    href: "/grid-challenge",
    title: "The Grid Challenge",
    description: "Understand how traditional grids work and why renewables break the old model. Explore the Duck Curve problem.",
    icon: Zap,
    color: "from-yellow-500 to-orange-500",
    tag: "Foundation"
  },
  {
    href: "/battery-solutions",
    title: "Battery Solutions",
    description: "Deep-dive into battery technologies, chemistries, and trade-offs. Interactive periodic table and degradation simulator.",
    icon: Battery,
    color: "from-blue-500 to-cyan-500",
    tag: "Technology"
  },
  {
    href: "/simulator",
    title: "Grid Simulator",
    description: "Build your own grid! Drag-and-drop power sources and balance supply with demand in real-time.",
    icon: BarChart3,
    color: "from-emerald-500 to-teal-500",
    tag: "Interactive",
    featured: true
  },
  {
    href: "/case-studies/south-australia",
    title: "Case Studies",
    description: "Real-world examples of battery storage transforming grids. South Australia's Big Battery and more.",
    icon: MapPin,
    color: "from-purple-500 to-pink-500",
    tag: "Real World"
  },
];

const stats = [
  { value: "$500B+", label: "Battery Market by 2030", icon: TrendingUp },
  { value: "60Hz", label: "Grid Frequency Target", icon: Zap },
  { value: "100%", label: "Renewable Grid Possible", icon: Globe },
];

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
        {/* Animated gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-900 to-emerald-900 animate-gradient" />

        {/* Grid pattern overlay */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.2'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />

        {/* Floating orbs */}
        <motion.div
          animate={{ y: [0, -20, 0], x: [0, 10, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ y: [0, 20, 0], x: [0, -10, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-sm text-white/80 mb-8">
              <Lightbulb className="w-4 h-4 text-yellow-400" />
              Interactive Clean Tech Education
            </div>

            {/* Main headline */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              Understand the{" "}
              <span className="bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
                Energy Transition
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-white/70 max-w-3xl mx-auto mb-10">
              An interactive exploration of how battery storage and smart grids
              enable the clean energy transition. Learn the engineering, economics,
              and policy shaping our renewable future.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
              <Link
                href="/simulator"
                className="group flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-500 to-emerald-500 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-blue-500/25 transition-all"
              >
                Launch Grid Simulator
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/grid-challenge"
                className="flex items-center gap-2 px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-semibold rounded-xl border border-white/20 hover:bg-white/20 transition-all"
              >
                Start Learning
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 sm:gap-8 max-w-2xl mx-auto">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  className="text-center"
                >
                  <div className="flex items-center justify-center mb-2">
                    <stat.icon className="w-5 h-5 text-emerald-400 mr-2" />
                    <span className="text-2xl sm:text-3xl font-bold text-white">{stat.value}</span>
                  </div>
                  <span className="text-xs sm:text-sm text-white/60">{stat.label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <div className="w-6 h-10 rounded-full border-2 border-white/30 flex items-start justify-center pt-2">
            <div className="w-1 h-2 bg-white/50 rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* Modules Section */}
      <section className="py-24 bg-slate-50 dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-slate-900 dark:text-white">
              Explore the Modules
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              From understanding grid fundamentals to building your own virtual power system,
              each module builds on the last.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {modules.map((module, index) => (
              <motion.div
                key={module.href}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Link
                  href={module.href}
                  className={`group block p-6 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 card-hover ${module.featured ? "ring-2 ring-emerald-500 ring-offset-2 dark:ring-offset-slate-900" : ""
                    }`}
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${module.color} flex items-center justify-center flex-shrink-0`}>
                      <module.icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-xs font-medium px-2 py-1 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
                          {module.tag}
                        </span>
                        {module.featured && (
                          <span className="text-xs font-medium px-2 py-1 rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400">
                            ⭐ Featured
                          </span>
                        )}
                      </div>
                      <h3 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        {module.title}
                      </h3>
                      <p className="text-slate-600 dark:text-slate-400 text-sm">
                        {module.description}
                      </p>
                    </div>
                    <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-blue-500 group-hover:translate-x-1 transition-all flex-shrink-0" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          {/* Progress Tracker - Now Visible */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 max-w-md mx-auto"
          >
            <div className="flex items-center gap-2 mb-4 text-center justify-center">
              <Trophy className="w-5 h-5 text-yellow-500" />
              <span className="text-lg font-semibold text-slate-900 dark:text-white">Track Your Learning</span>
            </div>
            <ProgressTracker />
          </motion.div>
        </div>
      </section>

      {/* The Story Section */}
      <section className="py-24 bg-white dark:bg-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-slate-900 dark:text-white">
              The Energy Transition Story
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Batteries and grids are inseparable in the clean energy transition.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: "1",
                title: "The Problem",
                subtitle: "Renewables Fluctuate",
                description: "Solar only works during the day. Wind is unpredictable. Traditional grids can't handle this variability.",
                icon: "⚡",
              },
              {
                step: "2",
                title: "The Solution",
                subtitle: "Batteries Store/Release",
                description: "Battery storage captures excess energy when supply is high and releases it when demand peaks.",
                icon: "🔋",
              },
              {
                step: "3",
                title: "The Result",
                subtitle: "Smart Grids Balance",
                description: "Modern grids use real-time data and storage to maintain 60Hz frequency and reliable power.",
                icon: "🌐",
              },
            ].map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="relative text-center p-8 rounded-2xl bg-slate-50 dark:bg-slate-900"
              >
                <div className="text-4xl mb-4">{item.icon}</div>
                <div className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-blue-500 text-white text-sm font-bold mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold mb-1 text-slate-900 dark:text-white">{item.title}</h3>
                <p className="text-emerald-600 dark:text-emerald-400 font-medium mb-3">{item.subtitle}</p>
                <p className="text-slate-600 dark:text-slate-400 text-sm">{item.description}</p>

                {index < 2 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                    <ArrowRight className="w-8 h-8 text-slate-300 dark:text-slate-600" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-blue-600 to-emerald-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              Ready to Build Your Own Grid?
            </h2>
            <p className="text-lg text-white/80 mb-8 max-w-2xl mx-auto">
              Our interactive grid simulator lets you experiment with different
              power sources and understand the economics of the energy transition.
            </p>
            <Link
              href="/simulator"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-blue-600 font-semibold rounded-xl hover:bg-slate-100 transition-colors"
            >
              Launch Grid Simulator
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
