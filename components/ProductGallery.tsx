"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { X, ZoomIn } from "lucide-react";

const products = [
  {
    src: "/images/product-1.jpg",
    alt: "Thermo-Mool mycelium block — top view",
    caption: "Mycelium Block",
    desc: "Top view showing natural mycelium network formation",
  },
  {
    src: "/images/product-2.jpg",
    alt: "Raw husk thermocol block",
    caption: "Husk Composite Block",
    desc: "Agricultural crop stubble compressed into packaging form",
  },
  {
    src: "/images/product-3.jpg",
    alt: "Prototype packaging block",
    caption: "Prototype Block",
    desc: "Early prototype demonstrating structural integrity",
  },
  {
    src: "/images/product-4.jpg",
    alt: "Thermo-Mool slab",
    caption: "Husk Slab",
    desc: "High-density slab format for insulation applications",
  },
  {
    src: "/images/product-5.jpg",
    alt: "Mycelium bound packaging block",
    caption: "Mycelium Bound",
    desc: "Mycelium acts as a natural bio-binder, replacing synthetic glue",
  },
  {
    src: "/images/product-6.jpg",
    alt: "Final prototype product",
    caption: "Final Prototype",
    desc: "Refined prototype ready for commercial validation",
  },
];

export default function ProductGallery() {
  const [selected, setSelected] = useState<typeof products[0] | null>(null);

  return (
    <section id="product" className="py-28 bg-[#081828]">
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 1.5rem" }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-[#48C774] text-sm font-bold uppercase tracking-widest mb-3">
            The Product
          </p>
          <h2
            className="text-4xl md:text-5xl font-black text-white mb-5"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            See Thermo-Mool{" "}
            <span className="gradient-text">In Action</span>
          </h2>
          <p className="text-white/55 text-lg max-w-xl mx-auto">
            Real prototypes — from raw agricultural husk to mycelium-bound packaging blocks ready for commercial use.
          </p>
        </motion.div>

        {/* Gallery grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {products.map((p, i) => (
            <motion.div
              key={p.src}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group relative aspect-square rounded-2xl overflow-hidden cursor-pointer"
              onClick={() => setSelected(p)}
            >
              <Image
                src={p.src}
                alt={p.alt}
                fill
                className="object-cover img-polish transition-transform duration-500 group-hover:scale-110"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#081828] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute inset-0 flex flex-col justify-end p-5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <p className="text-white font-bold text-base" style={{ fontFamily: "'Montserrat', sans-serif" }}>
                  {p.caption}
                </p>
                <p className="text-white/70 text-sm mt-1">{p.desc}</p>
              </div>
              {/* Zoom icon */}
              <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <ZoomIn size={14} className="text-white" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Lightbox */}
        <AnimatePresence>
          {selected && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4"
              onClick={() => setSelected(null)}
            >
              <motion.div
                initial={{ scale: 0.85, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.85, opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="relative max-w-2xl w-full rounded-3xl overflow-hidden shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="relative aspect-square">
                  <Image
                    src={selected.src}
                    alt={selected.alt}
                    fill
                    className="object-cover img-polish"
                  />
                </div>
                <div className="bg-[#0E2A47] p-6">
                  <h3 className="text-white font-bold text-xl mb-1" style={{ fontFamily: "'Montserrat', sans-serif" }}>
                    {selected.caption}
                  </h3>
                  <p className="text-white/60">{selected.desc}</p>
                </div>
                <button
                  onClick={() => setSelected(null)}
                  className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center text-white hover:bg-black/70 transition-colors"
                >
                  <X size={16} />
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
