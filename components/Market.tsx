"use client";

import { motion } from "framer-motion";
import { ShoppingCart, Building2, Star, Factory, TrendingUp } from "lucide-react";

const segments = [
  {
    icon: ShoppingCart,
    title: "E-Commerce & FMCG",
    desc: "Existing thermocol buyers across electronics, appliances, FMCG, and cold-chain logistics — the largest volume segment.",
    tag: "High Volume",
    tagColor: "#2E9E56",
    size: "~40% of market",
  },
  {
    icon: Building2,
    title: "Government & Institutional",
    desc: "Public sector organizations with sustainable packaging mandates and increasing procurement requirements.",
    tag: "Policy Driven",
    tagColor: "#1A6B72",
    size: "~25% of market",
  },
  {
    icon: Star,
    title: "Premium Green Brands",
    desc: "Global luxury and consumer electronics brands with strong ESG positioning seeking plastic-free, compostable packaging.",
    tag: "High Margin",
    tagColor: "#F5A623",
    size: "~20% of market",
  },
  {
    icon: Factory,
    title: "Manufacturing Licensing",
    desc: "Other thermocol manufacturers, packaging plants near agricultural belts seeking fast regulatory compliance.",
    tag: "Asset-Light",
    tagColor: "#48C774",
    size: "~15% of market",
  },
];

const goals = [
  "Supply biodegradable thermocol to premium eco-brands",
  "Mass-produce at affordable costs for widespread adoption",
  "Utilize crop stubble, preventing seasonal burning",
  "Replace plastic thermocol with biodegradable alternatives",
  "Reduce carbon footprint via circular economy",
  "Support farmers by monetizing agricultural waste",
];

export default function Market() {
  return (
    <section id="market" className="py-28 bg-[#0E2A47] relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full opacity-10 translate-x-1/3 -translate-y-1/3"
        style={{ background: "radial-gradient(circle, #2E9E56, transparent)" }} />

      <div className="relative z-10" style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 1.5rem" }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-[#48C774] text-sm font-bold uppercase tracking-widest mb-3">
            Market Opportunity
          </p>
          <h2
            className="text-4xl md:text-5xl font-black text-white mb-5"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            A{" "}
            <span className="gradient-text-amber">$24 Billion</span>{" "}
            Green Revolution
          </h2>
          <p className="text-white/55 text-lg max-w-xl mx-auto">
            The global thermocol packaging market is on a 6.09% CAGR trajectory —
            and Thermo-Mool is positioned at its sustainable core.
          </p>
        </motion.div>

        {/* Market stat hero */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/10 rounded-3xl overflow-hidden mb-14"
        >
          {[
            { value: "$24.03B", label: "Market size by 2030", sub: "Source: Zion Market Research", color: "text-[#48C774]" },
            { value: "6.09%",  label: "Compound Annual Growth Rate", sub: "2021–2030 forecast", color: "text-[#F5A623]" },
            { value: "First",  label: "Mover Advantage", sub: "In India's green thermocol space", color: "text-[#48C774]" },
          ].map(({ value, label, sub, color }) => (
            <div key={label} className="bg-[#081828] p-10 text-center hover:bg-[#0E2A47] transition-colors">
              <p className={`text-5xl font-black ${color} mb-2`}>{value}</p>
              <p className="text-white font-semibold text-base mb-1">{label}</p>
              <p className="text-white/35 text-sm">{sub}</p>
            </div>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Segments */}
          <div className="lg:col-span-3">
            <motion.h3
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="text-xl font-bold text-white mb-6"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              Target Segments
            </motion.h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {segments.map(({ icon: Icon, title, desc, tag, tagColor, size }, i) => (
                <motion.div
                  key={title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="glass rounded-2xl p-5 hover:bg-white/10 transition-colors group"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div
                      className="w-9 h-9 rounded-xl flex items-center justify-center"
                      style={{ background: `${tagColor}22`, border: `1px solid ${tagColor}44` }}
                    >
                      <Icon size={16} style={{ color: tagColor }} />
                    </div>
                    <span
                      className="text-xs font-bold px-2.5 py-1 rounded-full"
                      style={{ color: tagColor, background: `${tagColor}20`, border: `1px solid ${tagColor}30` }}
                    >
                      {tag}
                    </span>
                  </div>
                  <h4 className="text-white font-bold text-sm mb-2" style={{ fontFamily: "'Montserrat', sans-serif" }}>
                    {title}
                  </h4>
                  <p className="text-white/50 text-xs leading-relaxed mb-3">{desc}</p>
                  <p className="text-white/30 text-xs font-semibold">{size}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Goals */}
          <div className="lg:col-span-2">
            <motion.h3
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="text-xl font-bold text-white mb-6"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              Our Impact Goals
            </motion.h3>
            <div className="space-y-3">
              {goals.map((goal, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.07 }}
                  className="flex items-start gap-3 glass rounded-xl p-4 hover:bg-white/10 transition-colors"
                >
                  <div className="w-5 h-5 rounded-full bg-[#2E9E56] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <TrendingUp size={10} className="text-white" />
                  </div>
                  <p className="text-white/70 text-sm leading-relaxed">{goal}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
