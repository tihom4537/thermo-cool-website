"use client";

import { motion } from "framer-motion";
import { Wheat, Scissors, Layers, Box, Flame, Package, Sprout } from "lucide-react";

const steps = [
  {
    step: "01",
    icon: Wheat,
    title: "Collection of Husk",
    desc: "Crop stubble and agricultural waste (rice/wheat husk) is collected from farms, diverting it from burning.",
    color: "#F5A623",
  },
  {
    step: "02",
    icon: Scissors,
    title: "Chopping & Preparation",
    desc: "The husk is chopped to a uniform size, cleaned, and sterilized to create an optimal mycelium growth substrate.",
    color: "#F5A623",
  },
  {
    step: "03",
    icon: Sprout,
    title: "Mycelium Inoculation",
    desc: "Mushroom mycelium spawn is mixed into the prepared husk. The mycelium grows and naturally binds the fibers together.",
    color: "#2E9E56",
  },
  {
    step: "04",
    icon: Layers,
    title: "Semi-Solid Formation",
    desc: "As mycelium colonizes, the mixture forms a dense semi-solid mass with the structural properties of thermocol.",
    color: "#2E9E56",
  },
  {
    step: "05",
    icon: Box,
    title: "Molding",
    desc: "The mycelium-husk composite is packed into custom molds to achieve the desired shape for packaging applications.",
    color: "#1A6B72",
  },
  {
    step: "06",
    icon: Flame,
    title: "Baking & Curing",
    desc: "Molds are heat-cured to deactivate the mycelium and lock in the final structure, ensuring dimensional stability.",
    color: "#1A6B72",
  },
  {
    step: "07",
    icon: Package,
    title: "Final Product",
    desc: "The finished biodegradable packaging block — ready for use. At end-of-life, it composts in weeks.",
    color: "#48C774",
  },
];

export default function Process() {
  return (
    <section id="process" className="py-28 bg-[#081828] relative overflow-hidden">
      {/* Subtle background */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-80 h-80 rounded-full opacity-8"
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
            How It&apos;s Made
          </p>
          <h2
            className="text-4xl md:text-5xl font-black text-white mb-5"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            Manufacturing{" "}
            <span className="gradient-text">Process</span>
          </h2>
          <p className="text-white/55 text-lg max-w-xl mx-auto">
            A 7-step process that transforms worthless crop stubble into
            high-performance biodegradable packaging — nature doing the heavy lifting.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting line */}
          <div className="hidden lg:block absolute left-1/2 top-8 bottom-8 w-px bg-gradient-to-b from-transparent via-[#2E9E56]/40 to-transparent -translate-x-1/2 z-0" />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 relative z-10">
            {steps.map(({ step, icon: Icon, title, desc, color }, i) => {
              const isRight = i % 2 === 1;
              return (
                <motion.div
                  key={step}
                  initial={{ opacity: 0, x: isRight ? 40 : -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: i * 0.07 }}
                  className={`glass rounded-2xl p-6 flex items-start gap-5 hover:bg-white/10 transition-colors group ${
                    i === steps.length - 1 && steps.length % 2 !== 0
                      ? "lg:col-span-2 lg:max-w-lg lg:mx-auto"
                      : ""
                  }`}
                >
                  {/* Step number */}
                  <div className="flex-shrink-0">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center font-black text-sm transition-transform group-hover:scale-110"
                      style={{ background: `${color}22`, border: `1.5px solid ${color}55` }}
                    >
                      <Icon size={20} style={{ color }} />
                    </div>
                    <p className="text-center text-xs font-black mt-2" style={{ color: `${color}88` }}>
                      {step}
                    </p>
                  </div>

                  <div>
                    <h3
                      className="text-white font-bold text-base mb-2"
                      style={{ fontFamily: "'Montserrat', sans-serif" }}
                    >
                      {title}
                    </h3>
                    <p className="text-white/55 text-sm leading-relaxed">{desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* End note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-14 text-center"
        >
          <div className="inline-flex items-center gap-3 glass-green rounded-full px-7 py-3.5">
            <Sprout size={18} className="text-[#48C774]" />
            <span className="text-white/80 text-sm font-medium">
              At end of life, the product composts completely in just{" "}
              <span className="text-[#48C774] font-bold">weeks to months</span>
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
