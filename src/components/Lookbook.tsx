"use client";
import { motion } from "framer-motion";

const items = [
  { img: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=800&auto=format", span: "row-span-2" },
  { img: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?q=80&w=800&auto=format", span: "" },
  { img: "https://images.unsplash.com/photo-1584735175315-9d5df23be04e?q=80&w=800&auto=format", span: "" },
  { img: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=800&auto=format", span: "col-span-2" },
];

export default function Lookbook() {
  return (
    <section id="lookbook" className="py-28 bg-[#0b0b09]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="text-center mb-16">
          <p className="text-amber-500/70 text-xs font-semibold tracking-[0.25em] uppercase mb-4">Estilo en acción</p>
          <h2 className="text-4xl sm:text-5xl font-extrabold mb-4">
            <span className="gold-text">Lookbook</span> 2025
          </h2>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">El arte de combinar. Inspiración para cada ocasión.</p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 auto-rows-[240px]">
          {items.map((item, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.1 }}
              className={`relative group rounded-2xl overflow-hidden ${item.span}`}>
              <img src={item.img} alt="" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{ boxShadow: "inset 0 0 0 1px rgba(184,151,42,0.4)" }} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
