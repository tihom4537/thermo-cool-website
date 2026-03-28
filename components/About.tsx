"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Eye, Target, Sprout } from "lucide-react";

const cards = [
  {
    icon: Eye,
    title: "Our Vision",
    body: "To transform agricultural waste into valuable, eco-friendly thermocol products and become a trusted global partner for brands committed to sustainability — helping eliminate plastic-based thermocol and reduce air pollution caused by crop stubble burning.",
    accent: "#2E9E56",
  },
  {
    icon: Target,
    title: "Our Mission",
    body: "To manufacture high-quality biodegradable thermocol using agricultural crop stubble, providing sustainable packaging and insulation solutions to premium eco-conscious brands and mass-market industries while actively reducing environmental pollution.",
    accent: "#1A6B72",
  },
  {
    icon: Sprout,
    title: "Our Edge",
    body: "For an established thermocol producer, Thermo-Mool represents future-proofing the core business — not disrupting it. We enable a regulation-proof growth engine in sustainable materials alongside existing operations.",
    accent: "#F5A623",
  },
];

function Card({ icon: Icon, title, body, accent, delay }: typeof cards[0] & { delay: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay }}
      className="relative glass rounded-2xl p-8 hover:bg-white/10 transition-colors group"
    >
      <div
        className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
        style={{ background: `${accent}22`, border: `1px solid ${accent}44` }}
      >
        <Icon size={22} style={{ color: accent }} />
      </div>
      <h3 className="text-xl font-bold text-white mb-3" style={{ fontFamily: "'Montserrat', sans-serif" }}>
        {title}
      </h3>
      <p className="text-white/60 leading-relaxed text-sm">{body}</p>
      <div
        className="absolute bottom-0 left-0 right-0 h-0.5 rounded-b-2xl opacity-0 group-hover:opacity-100 transition-opacity"
        style={{ background: `linear-gradient(to right, transparent, ${accent}, transparent)` }}
      />
    </motion.div>
  );
}

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-28 bg-[#081828] relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] opacity-5 rounded-full"
          style={{ background: "radial-gradient(ellipse, #2E9E56 0%, transparent 70%)" }}
        />
      </div>

      <div className="relative z-10" style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 1.5rem" }}>
        {/* Header */}
        <div ref={ref} className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4 }}
            className="text-[#48C774] text-sm font-bold uppercase tracking-widest mb-3"
          >
            Who We Are
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-5xl font-black text-white mb-5"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            Reimagining{" "}
            <span className="gradient-text">Thermocol</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-white/55 text-lg max-w-2xl mx-auto leading-relaxed"
          >
            Thermo-Mool is a biodegradable thermocol alternative manufactured from{" "}
            <span className="text-white/80 font-semibold">agricultural waste and mycelium</span>,
            delivering comparable insulation and cushioning while eliminating plastic,
            regulatory, and ESG risks.
          </motion.p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((c, i) => (
            <Card key={c.title} {...c} delay={0.1 * i} />
          ))}
        </div>

        {/* Incubator badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-14 flex flex-col sm:flex-row items-center justify-center gap-4 text-center"
        >
          <div className="glass rounded-2xl px-8 py-5 flex flex-col sm:flex-row items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#2E9E56]/20 flex items-center justify-center border border-[#2E9E56]/30">
              <Sprout size={22} className="text-[#48C774]" />
            </div>
            <div className="text-left">
              <p className="text-white font-bold text-base">Uttishthati Foundation i-TBI</p>
              <p className="text-white/50 text-sm">Incubated at NIT Hamirpur · Supported by DST, Govt. of India</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
