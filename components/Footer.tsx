import { Leaf, Phone, Mail, MapPin, ExternalLink } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#060F1C] border-t border-white/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-[#2E9E56] flex items-center justify-center">
                <Leaf size={20} className="text-white" />
              </div>
              <span className="font-['Montserrat'] text-xl font-bold text-white">
                Thermo<span className="text-[#48C774]">-Mool</span>
              </span>
            </div>
            <p className="text-white/55 text-sm leading-relaxed max-w-xs mb-5">
              Biodegradable thermocol alternative manufactured from agricultural
              waste and mycelium. Eliminating plastic, one block at a time.
            </p>
            <div className="flex items-center gap-2">
              <span className="text-xs text-white/40">Incubated at</span>
              <span className="text-xs text-[#48C774] font-semibold">
                Uttishthati Foundation i-TBI · NIT Hamirpur · Supported by DST
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <p className="text-white text-sm font-semibold mb-4 uppercase tracking-widest">
              Quick Links
            </p>
            <ul className="space-y-2.5">
              {["About", "Product", "Why Us", "Process", "Market", "Contact"].map(
                (item) => (
                  <li key={item}>
                    <a
                      href={`#${item.toLowerCase().replace(" ", "")}`}
                      className="text-white/50 hover:text-[#48C774] text-sm transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-white text-sm font-semibold mb-4 uppercase tracking-widest">
              Get In Touch
            </p>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5">
                <Phone size={14} className="text-[#2E9E56] mt-0.5 flex-shrink-0" />
                <span className="text-white/55 text-sm">+91-9812478015</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail size={14} className="text-[#2E9E56] mt-0.5 flex-shrink-0" />
                <span className="text-white/55 text-sm break-all">
                  abhisheksheoran98124@gmail.com
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin size={14} className="text-[#2E9E56] mt-0.5 flex-shrink-0" />
                <span className="text-white/55 text-sm">
                  NIT Hamirpur, Himachal Pradesh
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-white/35 text-xs">
            © 2026 Thermo-Mool. All rights reserved.
          </p>
          <div className="flex items-center gap-1.5 text-white/35 text-xs">
            <span>Turning agricultural waste into</span>
            <span className="text-[#2E9E56] font-semibold">strategic advantage</span>
            <ExternalLink size={10} />
          </div>
        </div>
      </div>
    </footer>
  );
}
