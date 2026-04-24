"use client";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const collections = [
  { name: "Urban Core", desc: "Diseño urbano, comodidad extrema", img: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=800&auto=format", tag: "Sneakers" },
  { name: "Executive Edge", desc: "Elegancia que impone respeto", img: "https://images.unsplash.com/photo-1614252369475-531eba835eb1?q=80&w=800&auto=format", tag: "Formal" },
  { name: "Trail Blazer", desc: "Hecho para conquistar terrenos", img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=800&auto=format", tag: "Outdoor" },
  { name: "Classic Luxe", desc: "Artesanía italiana redefinida", img: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?q=80&w=800&auto=format", tag: "Luxury" },
  { name: "Sport Pro", desc: "Tecnología al servicio del atleta", img: "https://images.unsplash.com/photo-1539185441755-769473a23570?q=80&w=800&auto=format", tag: "Sport" },
  { name: "Heritage", desc: "Lo clásico nunca pasa de moda", img: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?q=80&w=800&auto=format", tag: "Clásico" },
];

export default function Collections() {
  return (
    <section id="colecciones" className="py-28 bg-[#080806]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="text-center mb-16">
          <p className="text-amber-500/70 text-xs font-semibold tracking-[0.25em] uppercase mb-4">Temporada 2025</p>
          <h2 className="text-4xl sm:text-5xl font-extrabold mb-4">
            Nuestras <span className="gold-text">Colecciones</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">Cada colección, una declaración. Encuentra el par que define quién eres.</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {collections.map((c, i) => (
            <motion.div key={c.name}
              initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.07 }}
              className="group relative rounded-2xl overflow-hidden cursor-pointer aspect-[3/4]">
              <img src={c.img} alt={c.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080806] via-[#080806]/30 to-transparent" />
              <div className="absolute inset-0 bg-amber-500/0 group-hover:bg-amber-500/10 transition-all duration-500" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-amber-400/80 mb-1 block">{c.tag}</span>
                <div className="flex items-end justify-between">
                  <div>
                    <h3 className="text-white font-bold text-xl">{c.name}</h3>
                    <p className="text-slate-400 text-sm mt-0.5">{c.desc}</p>
                  </div>
                  <div className="w-9 h-9 rounded-full bg-amber-500 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 shrink-0 ml-3">
                    <ArrowUpRight size={16} className="text-slate-950" />
                  </div>
                </div>
              </div>
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{ boxShadow: "inset 0 0 0 1px rgba(184,151,42,0.4)" }} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
