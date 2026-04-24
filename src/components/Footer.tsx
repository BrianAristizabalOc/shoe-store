"use client";
export default function Footer() {
  return (
    <footer className="bg-[#050504] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 pt-14 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          <div>
            <div className="text-2xl font-extrabold tracking-[0.15em] uppercase mb-4">STR<span className="gold-text">YDE</span></div>
            <p className="text-slate-500 text-sm leading-relaxed">Calzado premium para quienes no se conforman con lo ordinario.</p>
            <div className="flex gap-3 mt-6">
              {["ig", "fb", "tw", "yt"].map(s => (
                <a key={s} href="#" className="w-9 h-9 rounded-lg glass border border-white/8 flex items-center justify-center text-slate-500 hover:text-amber-400 hover:border-amber-400/30 transition-all text-xs font-bold">{s}</a>
              ))}
            </div>
          </div>
          {[["Colecciones", ["Urban Core", "Executive Edge", "Trail Blazer", "Heritage"]],
            ["Empresa", ["Nosotros", "Lookbook", "Blog", "Careers"]],
            ["Ayuda", ["Tallas", "Devoluciones", "Envíos", "Contacto"]]].map(([cat, items]) => (
            <div key={cat as string}>
              <h4 className="text-white text-sm font-semibold mb-4">{cat as string}</h4>
              <ul className="space-y-3">
                {(items as string[]).map(item => (
                  <li key={item}><a href="#" className="text-slate-500 text-sm hover:text-amber-400 transition-colors">{item}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-600 text-xs">© {new Date().getFullYear()} STRYDE. Todos los derechos reservados.</p>
          <p className="text-slate-600 text-xs">Hecho con ❤️ en Colombia</p>
        </div>
      </div>
    </footer>
  );
}
