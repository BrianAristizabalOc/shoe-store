"use client";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const stats = [
  { value: 2500, suffix: "+", label: "Modelos Disponibles", color: "#f0c040" },
  { value: 50, suffix: "+", label: "Marcas Premium", color: "#b8972a" },
  { value: 15, suffix: " años", label: "En el Mercado", color: "#f0c040" },
  { value: 98, suffix: "%", label: "Clientes Satisfechos", color: "#b8972a" },
];

function Counter({ target, suffix, color }: { target: number; suffix: string; color: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started.current) {
        started.current = true;
        const steps = 1800 / 16;
        let cur = 0;
        const inc = target / steps;
        const t = setInterval(() => {
          cur += inc;
          if (cur >= target) { setCount(target); clearInterval(t); }
          else setCount(Math.floor(cur));
        }, 16);
      }
    }, { threshold: 0.5 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [target]);
  return <span ref={ref} style={{ color }}>{count}{suffix}</span>;
}

export default function Stats() {
  return (
    <section className="py-20 bg-[#0b0b09] border-y border-white/5">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-8">
        {stats.map((s, i) => (
          <motion.div key={s.label}
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.1 }}
            className="text-center group">
            <div className="text-4xl sm:text-5xl font-extrabold mb-2 tabular-nums">
              <Counter target={s.value} suffix={s.suffix} color={s.color} />
            </div>
            <p className="text-slate-500 text-sm">{s.label}</p>
            <div className="mx-auto mt-3 h-0.5 w-6 rounded-full transition-all duration-300 group-hover:w-12" style={{ background: s.color }} />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
