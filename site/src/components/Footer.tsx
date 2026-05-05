export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-[#E0E0E0] py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-3">
              <svg width="24" height="24" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                <circle cx="8" cy="8" r="4" stroke="#1B5E20" strokeWidth="2" fill="none" />
                <circle cx="24" cy="8" r="4" stroke="#1B5E20" strokeWidth="2" fill="none" />
                <circle cx="8" cy="24" r="4" stroke="#1B5E20" strokeWidth="2" fill="none" />
                <circle cx="24" cy="24" r="4" stroke="#1B5E20" strokeWidth="2" fill="none" />
                <rect x="13" y="13" width="6" height="6" rx="1" stroke="#1B5E20" strokeWidth="2" fill="none" />
                <line x1="12" y1="8" x2="13" y2="15" stroke="#1B5E20" strokeWidth="1.5" />
                <line x1="20" y1="8" x2="19" y2="15" stroke="#1B5E20" strokeWidth="1.5" />
                <line x1="8" y1="12" x2="13" y2="16" stroke="#1B5E20" strokeWidth="1.5" />
                <line x1="24" y1="12" x2="19" y2="16" stroke="#1B5E20" strokeWidth="1.5" />
                <line x1="8" y1="20" x2="13" y2="17" stroke="#1B5E20" strokeWidth="1.5" />
                <line x1="24" y1="20" x2="19" y2="17" stroke="#1B5E20" strokeWidth="1.5" />
                <line x1="12" y1="24" x2="13" y2="19" stroke="#1B5E20" strokeWidth="1.5" />
                <line x1="20" y1="24" x2="19" y2="19" stroke="#1B5E20" strokeWidth="1.5" />
              </svg>
              <span className="font-serif text-base font-semibold text-[#1B5E20]">
                PeptiHub Colombia
              </span>
            </div>
            <p className="text-sm text-[#666] leading-relaxed max-w-xs">
              El hub de confianza para quienes quieren entender y comprar péptidos en Colombia.
              Información real. Proveedores verificados. Médicos especializados.
            </p>
          </div>

          {/* Nav links */}
          <div>
            <p className="text-xs font-semibold text-[#222] uppercase tracking-widest mb-4">
              Explorar
            </p>
            <ul className="space-y-2.5">
              {[
                { label: "Artículos", href: "#articulos" },
                { label: "Distribuidores", href: "#distribuidores" },
                { label: "Orientación médica", href: "#medicos" },
                { label: "Testimonios", href: "#testimonios" },
              ].map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="text-sm text-[#666] hover:text-[#1B5E20] transition-colors"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <p className="text-xs font-semibold text-[#222] uppercase tracking-widest mb-4">
              Legal
            </p>
            <ul className="space-y-2.5">
              {[
                { label: "Términos de uso", href: "#" },
                { label: "Política de privacidad", href: "#" },
                { label: "Aviso médico", href: "#" },
              ].map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="text-sm text-[#666] hover:text-[#1B5E20] transition-colors"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-[#E0E0E0] pt-6 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-xs text-[#888]">
            © {year} PeptiHub Colombia. Solo con fines educativos. No reemplaza consejo médico.
          </p>
          <p className="text-xs text-[#bbb]">
            Built with{" "}
            <a
              href="https://tododeia.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#888] transition-colors"
            >
              Claude Web Builder by Tododeia
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
