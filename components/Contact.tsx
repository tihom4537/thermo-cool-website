"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Send, CheckCircle } from "lucide-react";

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", company: "", message: "" });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // In production: hook up to an API route or Formspree
    setSent(true);
  };

  return (
    <section id="contact" className="py-28 bg-[#081828] relative overflow-hidden">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] opacity-10 rounded-full"
        style={{ background: "radial-gradient(ellipse, #2E9E56, transparent)" }} />

      <div className="relative z-10" style={{ maxWidth: "1152px", margin: "0 auto", padding: "0 1.5rem" }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <p className="text-[#48C774] text-sm font-bold uppercase tracking-widest mb-3">
            Get In Touch
          </p>
          <h2
            className="text-4xl md:text-5xl font-black text-white mb-5"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            Let&apos;s Build a{" "}
            <span className="gradient-text">Greener Future</span>
          </h2>
          <p className="text-white/55 text-lg max-w-xl mx-auto">
            Whether you&apos;re a brand, investor, manufacturer, or partner — we&apos;d love to talk.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 flex flex-col gap-6"
          >
            <div className="glass rounded-2xl p-7">
              <h3 className="text-white font-bold text-lg mb-6" style={{ fontFamily: "'Montserrat', sans-serif" }}>
                Contact Details
              </h3>
              <div className="space-y-5">
                {[
                  { icon: Phone, label: "Phone", value: "+91-9812478015", href: "tel:+919812478015" },
                  { icon: Mail,  label: "Email", value: "abhisheksheoran98124@gmail.com", href: "mailto:abhisheksheoran98124@gmail.com" },
                  { icon: MapPin, label: "Location", value: "NIT Hamirpur, Himachal Pradesh, India", href: null },
                ].map(({ icon: Icon, label, value, href }) => (
                  <div key={label} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-[#2E9E56]/20 border border-[#2E9E56]/30 flex items-center justify-center flex-shrink-0">
                      <Icon size={16} className="text-[#48C774]" />
                    </div>
                    <div>
                      <p className="text-white/40 text-xs uppercase tracking-wider mb-0.5">{label}</p>
                      {href ? (
                        <a href={href} className="text-white/85 text-sm hover:text-[#48C774] transition-colors break-all">
                          {value}
                        </a>
                      ) : (
                        <p className="text-white/85 text-sm">{value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass rounded-2xl p-6">
              <p className="text-[#48C774] text-xs font-bold uppercase tracking-wider mb-3">Incubated at</p>
              <p className="text-white font-semibold text-sm mb-1">Uttishthati Foundation i-TBI</p>
              <p className="text-white/50 text-xs leading-relaxed">
                NIT Hamirpur, Himachal Pradesh (H.P.)<br />
                An I-TBI Incubator supported by DST, Govt. of India
              </p>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-3"
          >
            <div className="glass rounded-2xl p-8">
              {sent ? (
                <div className="flex flex-col items-center justify-center py-16 text-center gap-4">
                  <CheckCircle size={52} className="text-[#48C774]" />
                  <h3 className="text-white text-2xl font-bold" style={{ fontFamily: "'Montserrat', sans-serif" }}>
                    Message Sent!
                  </h3>
                  <p className="text-white/55">
                    Thank you for reaching out. We&apos;ll get back to you within 24 hours.
                  </p>
                  <button
                    onClick={() => { setSent(false); setForm({ name: "", email: "", company: "", message: "" }); }}
                    className="mt-4 px-6 py-2.5 rounded-full border border-white/20 text-white/70 hover:text-white text-sm transition-colors"
                  >
                    Send Another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <h3 className="text-white font-bold text-lg mb-6" style={{ fontFamily: "'Montserrat', sans-serif" }}>
                    Send a Message
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-white/50 text-xs uppercase tracking-wider mb-2">Name *</label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                        placeholder="Your full name"
                        className="w-full bg-white/5 border border-white/15 hover:border-white/30 focus:border-[#2E9E56] rounded-xl px-4 py-3 text-white placeholder-white/30 text-sm outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-white/50 text-xs uppercase tracking-wider mb-2">Email *</label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                        placeholder="you@company.com"
                        className="w-full bg-white/5 border border-white/15 hover:border-white/30 focus:border-[#2E9E56] rounded-xl px-4 py-3 text-white placeholder-white/30 text-sm outline-none transition-colors"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-white/50 text-xs uppercase tracking-wider mb-2">Company / Organization</label>
                    <input
                      type="text"
                      value={form.company}
                      onChange={e => setForm(f => ({ ...f, company: e.target.value }))}
                      placeholder="Optional"
                      className="w-full bg-white/5 border border-white/15 hover:border-white/30 focus:border-[#2E9E56] rounded-xl px-4 py-3 text-white placeholder-white/30 text-sm outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-white/50 text-xs uppercase tracking-wider mb-2">Message *</label>
                    <textarea
                      required
                      rows={5}
                      value={form.message}
                      onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                      placeholder="Tell us about your interest — partnership, investment, bulk order, or collaboration..."
                      className="w-full bg-white/5 border border-white/15 hover:border-white/30 focus:border-[#2E9E56] rounded-xl px-4 py-3 text-white placeholder-white/30 text-sm outline-none transition-colors resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#2E9E56] hover:bg-[#27ae60] text-white font-bold transition-all hover:scale-[1.02] glow-green"
                  >
                    <Send size={16} />
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
