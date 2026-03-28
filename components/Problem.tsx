"use client";

import { motion } from "framer-motion";
import { AlertTriangle, Flame, Factory, TrendingUp } from "lucide-react";

const problems = [
  {
    icon: AlertTriangle,
    stat: "~2000",
    unit: "years",
    desc: "EPS thermocol takes ~2000 years to decompose, leaching toxins into soil and water throughout.",
    color: "#EF4444",
  },
  {
    icon: Flame,
    stat: "23M",
    unit: "tonnes",
    desc: "Tonnes of crop stubble are burned in India annually, causing catastrophic air pollution and health crises.",
    color: "#F5A623",
  },
  {
    icon: Factory,
    stat: "High",
    unit: "risk",
    desc: "Rising plastic bans and ESG mandates put EPS-dependent businesses at severe regulatory and reputational risk.",
    color: "#EF4444",
  },
  {
    icon: TrendingUp,
    stat: "$24B",
    unit: "market",
    desc: "The global thermocol market is shifting. Brands without sustainable alternatives will lose contracts to compliant competitors.",
    color: "#F5A623",
  },
];

export default function Problem() {
  return (
    <section className="py-28 bg-[#0E2A47] relative overflow-hidden">
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 1.5rem" }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-red-400 text-sm font-bold uppercase tracking-widest mb-3">
            The Problem
          </p>
          <h2
            className="text-4xl md:text-5xl font-black text-white mb-5"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            Plastic Thermocol is a{" "}
            <span style={{
              background: "linear-gradient(135deg, #EF4444, #F5A623)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}>
              Crisis
            </span>
          </h2>
          <p className="text-white/55 text-lg max-w-2xl mx-auto">
            EPS thermocol is a planetary liability. Regulations are tightening,
            clients are demanding change, and the window for action is closing fast.
          </p>
        </motion.div>

        {/* Problem cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {problems.map(({ icon: Icon, stat, unit, desc, color }, i) => (
            <motion.div
              key={stat + unit}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass rounded-2xl p-6 hover:bg-white/10 transition-colors"
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                style={{ background: `${color}22`, border: `1px solid ${color}44` }}
              >
                <Icon size={18} style={{ color }} />
              </div>
              <p className="text-3xl font-black text-white mb-0.5">{stat}</p>
              <p className="text-sm font-semibold mb-3" style={{ color }}>{unit}</p>
              <p className="text-white/55 text-sm leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Solution teaser */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl overflow-hidden"
          style={{
            background: "linear-gradient(135deg, #081828 0%, #0D3320 50%, #081828 100%)",
            border: "1px solid rgba(46,158,86,0.3)",
          }}
        >
          <div className="p-10 md:p-14 text-center">
            <p className="text-[#48C774] text-sm font-bold uppercase tracking-widest mb-4">
              The Solution
            </p>
            <h3
              className="text-3xl md:text-4xl font-black text-white mb-4"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              Thermo-Mool turns the problem into profit
            </h3>
            <p className="text-white/60 text-lg max-w-2xl mx-auto mb-8">
              By converting crop stubble into high-performance biodegradable thermocol,
              we eliminate waste, unlock new revenue streams, and make your business
              regulation-proof — all at once.
            </p>
            <a
              href="#product"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#2E9E56] hover:bg-[#27ae60] text-white font-bold transition-all hover:scale-105 glow-green"
            >
              Explore the Product ↓
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
