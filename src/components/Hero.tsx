"use client";
import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, Star } from "lucide-react";

const fade = (delay: number) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: "easeOut" as const },
});

export default function Hero() {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center overflow-hidden">
      {/* BG image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1920&auto=format"
          alt="hero"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080806] via-[#080806]/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080806] via-transparent to-transparent" />
      </div>

      {/* Glow */}
      <div className="absolute top-1/3 left-1/4 w-96 h-96 rounded-full opacity-10 pointer-events-none"
        style={{ background: "radial-gradient(circle, #b8972a, transparent 70%)" }} />

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full pt-20">
        <div className="max-w-2xl">
          <motion.div {...fade(0)} className="flex items-center gap-2 mb-6">
            <div className="flex">
              {[...Array(5)].map((_, i) => <Star key={i} size={12} className="text-amber-400 fill-amber-400" />)}
            </div>
            <span className="text-amber-400/70 text-xs tracking-[0.2em] uppercase font-medium">Premium Collection 2025</span>
          </motion.div>

          <motion.h1 {...fade(0.1)} className="text-6xl sm:text-7xl md:text-8xl font-extrabold leading-tight mb-6 tracking-tight">
            <span className="text-white block">Camina</span>
            <span className="gold-text block">con Estilo</span>
          </motion.h1>

          <motion.p {...fade(0.2)} className="text-slate-400 text-lg sm:text-xl max-w-xl mb-10 leading-relaxed">
            Cada par cuenta una historia. Diseños exclusivos que combinan artesanía
            premium con el confort de la tecnología moderna.
          </motion.p>

          <motion.div {...fade(0.3)} className="flex flex-wrap gap-4">
            <a href="#colecciones"
              className="group flex items-center gap-2 px-8 py-4 rounded-full bg-amber-500 text-slate-950 font-bold hover:bg-amber-400 transition-all duration-300 gold-glow">
              Ver Colección
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="#lookbook"
              className="px-8 py-4 rounded-full glass border border-white/10 text-white font-semibold hover:border-amber-400/40 hover:text-amber-400 transition-all duration-300">
              Lookbook
            </a>
          </motion.div>

          <motion.div {...fade(0.4)} className="mt-14 flex gap-10">
            {[["2.5K+", "Modelos"], ["50+", "Marcas"], ["100%", "Cuero Real"]].map(([v, l]) => (
              <div key={l}>
                <div className="text-2xl font-extrabold gold-text">{v}</div>
                <div className="text-slate-500 text-xs mt-0.5">{l}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-slate-600 text-[10px] tracking-[0.25em] uppercase">Scroll</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.6 }}>
          <ArrowDown size={16} className="text-amber-400" />
        </motion.div>
      </motion.div>
    </section>
  );
}
