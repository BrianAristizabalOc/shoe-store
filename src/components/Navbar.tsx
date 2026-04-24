"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const links = [
  { label: "Inicio", href: "#inicio" },
  { label: "Colecciones", href: "#colecciones" },
  { label: "Lookbook", href: "#lookbook" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Contacto", href: "#contacto" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${scrolled ? "glass border-b border-white/5" : "bg-transparent"}`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
        <a href="#inicio" className="text-2xl font-extrabold tracking-[0.15em] uppercase">
          STR<span className="gold-text">YDE</span>
        </a>
        <nav className="hidden md:flex gap-8">
          {links.map(l => (
            <a key={l.href} href={l.href} className="text-slate-400 text-sm font-medium hover:text-amber-400 transition-colors tracking-wide">{l.label}</a>
          ))}
        </nav>
        <a href="#contacto" className="hidden md:block px-5 py-2 rounded-full border border-amber-500/40 text-amber-400 text-sm font-semibold hover:bg-amber-400/10 transition-all duration-300">
          Tienda
        </a>
        <button onClick={() => setOpen(!open)} className="md:hidden text-white p-2">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass border-t border-white/5 px-6 pb-6">
            <nav className="flex flex-col gap-4 pt-4">
              {links.map(l => (
                <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="text-slate-300 hover:text-amber-400 transition-colors font-medium">{l.label}</a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
