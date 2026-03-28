"use client";

import { motion } from "framer-motion";
import { Check, X, Minus } from "lucide-react";

const rows = [
  {
    param:    "Raw Material",
    eps:      "Petroleum (non-renewable)",
    tm:       "Agricultural waste (crop stubble)",
    better:   true,
  },
  {
    param:    "Binder",
    eps:      "Synthetic polymer",
    tm:       "Mycelium (100% bio-binder)",
    better:   true,
  },
  {
    param:    "Toxicity",
    eps:      "High — releases styrene",
    tm:       "Zero — non-toxic, food-safe",
    better:   true,
  },
  {
    param:    "Decomposition",
    eps:      "~2000 years",
    tm:       "Weeks to months",
    better:   true,
  },
  {
    param:    "Recyclability",
    eps:      "Very low (<5% recycled)",
    tm:       "Fully compostable",
    better:   true,
  },
  {
    param:    "Insulation & Cushioning",
    eps:      "High",
    tm:       "Comparable performance",
    better:   false,
  },
  {
    param:    "Regulatory Risk",
    eps:      "High & rapidly rising",
    tm:       "Minimal — future-proof",
    better:   true,
  },
  {
    param:    "Carbon Footprint",
    eps:      "Very high",
    tm:       "Negative (sequesters carbon)",
    better:   true,
  },
];

export default function Comparison() {
  return (
    <section id="comparison" className="py-28 bg-[#0E2A47] relative overflow-hidden">
      {/* Accent */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-10 -translate-y-1/2 translate-x-1/2"
        style={{ background: "radial-gradient(circle, #2E9E56, transparent)" }} />

      <div className="relative z-10" style={{ maxWidth: "960px", margin: "0 auto", padding: "0 1.5rem" }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <p className="text-[#48C774] text-sm font-bold uppercase tracking-widest mb-3">
            Head to Head
          </p>
          <h2
            className="text-4xl md:text-5xl font-black text-white mb-5"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            Thermo-Mool vs{" "}
            <span style={{ color: "#EF4444" }}>EPS Thermocol</span>
          </h2>
          <p className="text-white/55 text-lg max-w-xl mx-auto">
            Every metric that matters — side by side.
          </p>
        </motion.div>

        {/* Table */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="rounded-3xl overflow-hidden border border-white/10 shadow-2xl"
        >
          {/* Table header */}
          <div className="grid grid-cols-3 bg-[#081828]">
            <div className="p-5 text-white/50 text-sm font-bold uppercase tracking-widest">
              Parameter
            </div>
            <div className="p-5 text-center border-l border-white/10">
              <span className="text-red-400 font-bold text-sm uppercase tracking-wider">
                EPS Thermocol
              </span>
              <p className="text-white/30 text-xs mt-0.5">Conventional</p>
            </div>
            <div className="p-5 text-center border-l border-[#2E9E56]/30 bg-[#2E9E56]/8">
              <span className="text-[#48C774] font-bold text-sm uppercase tracking-wider">
                Thermo-Mool ✓
              </span>
              <p className="text-[#48C774]/60 text-xs mt-0.5">Our Solution</p>
            </div>
          </div>

          {/* Rows */}
          {rows.map((row, i) => (
            <motion.div
              key={row.param}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className={`grid grid-cols-3 border-t border-white/8 hover:bg-white/3 transition-colors ${
                i % 2 === 0 ? "bg-transparent" : "bg-white/[0.02]"
              }`}
            >
              <div className="p-4 md:p-5 flex items-center">
                <span className="text-white/80 font-semibold text-sm">{row.param}</span>
              </div>
              <div className="p-4 md:p-5 flex items-center gap-2 border-l border-white/8">
                <X size={14} className="text-red-400 flex-shrink-0" />
                <span className="text-white/50 text-sm">{row.eps}</span>
              </div>
              <div className="p-4 md:p-5 flex items-center gap-2 border-l border-[#2E9E56]/20 bg-[#2E9E56]/5">
                {row.better ? (
                  <Check size={14} className="text-[#48C774] flex-shrink-0" />
                ) : (
                  <Minus size={14} className="text-[#F5A623] flex-shrink-0" />
                )}
                <span className="text-white/80 text-sm font-medium">{row.tm}</span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Footer note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center text-white/35 text-sm mt-6 italic"
        >
          Comparable insulation performance with zero environmental and regulatory liability.
        </motion.p>

        {/* Cost card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-5"
        >
          <div className="glass rounded-2xl p-7 text-center">
            <p className="text-white/50 text-xs uppercase tracking-widest mb-3">Pilot Scale Cost</p>
            <p className="text-4xl font-black text-white mb-1">₹280–₹410</p>
            <p className="text-white/40 text-sm">per kg</p>
          </div>
          <div className="rounded-2xl p-7 text-center border border-[#2E9E56]/40 bg-[#2E9E56]/10">
            <p className="text-[#48C774] text-xs uppercase tracking-widest mb-3">At Scale Cost</p>
            <p className="text-4xl font-black text-[#48C774] mb-1">₹230–₹300</p>
            <p className="text-[#48C774]/60 text-sm">per kg · reducible further</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
