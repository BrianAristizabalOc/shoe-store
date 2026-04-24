"use client";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  { name: "Camila Restrepo", role: "Diseñadora de Moda", text: "La calidad de las suelas y el cuero es incomparable. Llevo 3 años comprando aquí y nunca me han fallado.", avatar: "CR" },
  { name: "Andrés Morales", role: "Ejecutivo Comercial", text: "Los Oxford de la línea Executive Edge son perfectos para mis reuniones. Elegancia y comodidad en un solo par.", avatar: "AM" },
  { name: "Valentina Torres", role: "Atleta Profesional", text: "Los Sport Pro cambiaron mi rendimiento por completo. Soporte increíble sin sacrificar el estilo.", avatar: "VT" },
];

export default function Testimonials() {
  return (
    <section id="nosotros" className="py-28 bg-[#080806]">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(184,151,42,0.04), transparent)" }}
      />
      <div className="max-w-6xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="text-center mb-16">
          <p className="text-amber-500/70 text-xs font-semibold tracking-[0.25em] uppercase mb-4">Lo que dicen</p>
          <h2 className="text-4xl sm:text-5xl font-extrabold mb-4">Clientes que <span className="gold-text">Confían</span></h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div key={t.name}
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.12 }}
              className="glass-card rounded-2xl p-7">
              <Quote size={24} className="text-amber-500/30 mb-4" />
              <p className="text-slate-300 text-sm leading-relaxed mb-6">{t.text}</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center text-slate-950 font-bold text-sm">
                  {t.avatar}
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">{t.name}</p>
                  <p className="text-slate-500 text-xs">{t.role}</p>
                </div>
                <div className="ml-auto flex">
                  {[...Array(5)].map((_, j) => <Star key={j} size={10} className="text-amber-400 fill-amber-400" />)}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
