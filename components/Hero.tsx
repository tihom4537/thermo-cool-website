"use client";

import { motion } from "framer-motion";
import { ArrowDown, Leaf, Zap, Shield } from "lucide-react";
import Image from "next/image";

const stats = [
  { value: "$24B",  label: "Market by 2030",  color: "#48C774" },
  { value: "6.09%", label: "CAGR Growth",     color: "#F5A623" },
  { value: "100%",  label: "Compostable",      color: "#48C774" },
  { value: "0",     label: "Toxicity",         color: "#F5A623" },
];

const badges = [
  { icon: Leaf,   text: "Agri-Waste Based" },
  { icon: Zap,    text: "Mycelium Bound" },
  { icon: Shield, text: "Regulation-Proof" },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-[#0E2A47]">

      {/* Background mesh */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full opacity-20"
          style={{ background: "radial-gradient(circle, #2E9E56 0%, transparent 70%)" }} />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] rounded-full opacity-15"
          style={{ background: "radial-gradient(circle, #1A6B72 0%, transparent 70%)" }} />
        <div className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }} />
      </div>

      {/* Main content — reliable container via inline style */}
      <div
        className="relative z-10 w-full pt-24 pb-16"
        style={{ maxWidth: "1280px", margin: "0 auto", padding: "6rem 1.5rem 4rem" }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* ── Left: Text ── */}
          <div className="flex flex-col">
            {/* Pill */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 self-start"
              style={{
                background: "rgba(46,158,86,0.15)",
                border: "1px solid rgba(46,158,86,0.35)",
              }}
            >
              <div className="w-2 h-2 rounded-full bg-[#48C774] animate-pulse" />
              <span className="text-[#48C774] text-sm font-semibold">
                NIT Hamirpur · Uttishthati Foundation i-TBI
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl md:text-6xl lg:text-7xl font-black leading-tight mb-4"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              <span className="text-white">Thermo</span>
              <span className="gradient-text">-Mool</span>
              <br />
              <span className="text-white/70 text-4xl md:text-5xl font-semibold mt-1 block">
                थर्मो-मूल
              </span>
            </motion.h1>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl md:text-2xl font-light text-white/70 mb-3"
            >
              From Agricultural Waste to{" "}
              <span className="text-[#F5A623] font-semibold">Strategic Advantage</span>
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-base text-white/55 leading-relaxed mb-7"
            >
              The world&apos;s first biodegradable thermocol made from crop stubble and
              mycelium — matching EPS performance while eliminating plastic,
              regulatory risk, and environmental damage.
            </motion.p>

            {/* Badges */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="flex flex-wrap gap-3 mb-8"
            >
              {badges.map(({ icon: Icon, text }) => (
                <div
                  key={text}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm text-white/80 font-medium glass"
                >
                  <Icon size={14} className="text-[#48C774]" />
                  {text}
                </div>
              ))}
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap gap-4"
            >
              <a
                href="#contact"
                className="px-7 py-3.5 rounded-full text-white font-bold text-base transition-all duration-200 hover:scale-105 glow-green"
                style={{ background: "#2E9E56" }}
              >
                Partner With Us
              </a>
              <a
                href="#product"
                className="px-7 py-3.5 rounded-full text-white/80 hover:text-white font-semibold text-base transition-all duration-200"
                style={{ border: "1px solid rgba(255,255,255,0.2)" }}
              >
                See the Product ↓
              </a>
            </motion.div>
          </div>

          {/* ── Right: Image + info chips ── */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col items-center gap-5"
          >
            {/* Product image */}
            <div
              className="relative w-full rounded-3xl overflow-hidden glow-green"
              style={{
                maxWidth: "440px",
                aspectRatio: "1 / 1",
                animation: "float 6s ease-in-out infinite",
              }}
            >
              <Image
                src="/images/product-5.jpg"
                alt="Thermo-Mool biodegradable block"
                fill
                className="object-cover img-polish"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0E2A47]/50 via-transparent to-transparent" />
            </div>

            {/* Inline stat chips — below the image, no overlap */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.4 }}
              className="flex gap-4 w-full justify-center flex-wrap"
            >
              <div className="glass rounded-2xl px-5 py-4 text-center">
                <p className="text-2xl font-black text-[#48C774]">~2000</p>
                <p className="text-xs text-white/50 mt-0.5">Years EPS lasts</p>
                <p className="text-xs text-[#F5A623] font-semibold">vs Weeks for ours</p>
              </div>
              <div className="glass-green rounded-2xl px-5 py-4 text-center">
                <p className="text-2xl font-black text-[#48C774]">Zero</p>
                <p className="text-xs text-white/50 mt-0.5">Toxic emissions</p>
                <p className="text-xs text-white/40 font-medium">100% compostable</p>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 rounded-2xl overflow-hidden"
          style={{ border: "1px solid rgba(255,255,255,0.1)" }}
        >
          {stats.map(({ value, label, color }) => (
            <div
              key={label}
              className="px-6 py-5 text-center hover:bg-white/5 transition-colors"
              style={{ background: "#0E2A47", borderRight: "1px solid rgba(255,255,255,0.08)" }}
            >
              <p className="text-3xl font-black mb-1" style={{ color }}>{value}</p>
              <p className="text-xs text-white/50 uppercase tracking-wider">{label}</p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
      >
        <span className="text-white/30 text-xs tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        >
          <ArrowDown size={18} className="text-white/30" />
        </motion.div>
      </motion.div>
    </section>
  );
}
