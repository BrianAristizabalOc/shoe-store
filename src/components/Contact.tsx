"use client";
import { motion } from "framer-motion";
import { Send, Mail, Phone, MapPin } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <section id="contacto" className="py-28 bg-[#0b0b09]">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="text-center mb-14">
          <p className="text-amber-500/70 text-xs font-semibold tracking-[0.25em] uppercase mb-4">Estamos aquí</p>
          <h2 className="text-4xl sm:text-5xl font-extrabold mb-4"><span className="gold-text">Contáctanos</span></h2>
        </motion.div>
        <div className="grid lg:grid-cols-2 gap-12">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="space-y-5">
            {[{ icon: Mail, l: "Email", v: "hola@stryde.co", c: "#f0c040" }, { icon: Phone, l: "Teléfono", v: "+57 300 000 0000", c: "#b8972a" }, { icon: MapPin, l: "Tienda", v: "Bogotá, Colombia", c: "#f0c040" }].map(({ icon: Icon, l, v, c }) => (
              <div key={l} className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0" style={{ background: `${c}15`, border: `1px solid ${c}30` }}>
                  <Icon size={18} style={{ color: c }} />
                </div>
                <div><p className="text-slate-500 text-xs uppercase tracking-wider">{l}</p><p className="text-white font-medium">{v}</p></div>
              </div>
            ))}
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            {sent ? (
              <div className="glass-card rounded-2xl p-10 text-center">
                <div className="text-5xl mb-4">✅</div>
                <h3 className="text-white text-xl font-bold mb-2">¡Mensaje enviado!</h3>
                <p className="text-slate-400">Te responderemos pronto.</p>
              </div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="glass-card rounded-2xl p-8 space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  {["Nombre", "Email"].map(ph => (
                    <input key={ph} required type={ph === "Email" ? "email" : "text"} placeholder={ph}
                      className="w-full bg-white/5 border border-white/8 rounded-xl px-4 py-3 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-amber-400/50 transition-all" />
                  ))}
                </div>
                <input required type="text" placeholder="Asunto"
                  className="w-full bg-white/5 border border-white/8 rounded-xl px-4 py-3 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-amber-400/50 transition-all" />
                <textarea required rows={4} placeholder="Tu mensaje..."
                  className="w-full bg-white/5 border border-white/8 rounded-xl px-4 py-3 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-amber-400/50 transition-all resize-none" />
                <button type="submit" className="group w-full flex items-center justify-center gap-2 py-4 rounded-xl bg-amber-500 text-slate-950 font-bold hover:bg-amber-400 transition-all gold-glow">
                  Enviar <Send size={15} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
