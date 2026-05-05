"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    { label: "Artículos", href: "#articulos" },
    { label: "Distribuidores", href: "#distribuidores" },
    { label: "Médicos", href: "#medicos" },
    { label: "Testimonios", href: "#testimonios" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-[#E0E0E0]">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2" aria-label="PeptiHub Colombia">
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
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
          <span className="font-serif text-lg font-semibold text-[#1B5E20] tracking-tight">
            PeptiHub
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Navegación principal">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-[#444] hover:text-[#1B5E20] transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#medicos"
            className="text-sm bg-[#1B5E20] text-white px-4 py-2 rounded-md hover:bg-[#2E7D32] transition-colors"
          >
            Agendar consulta
          </a>
        </nav>

        {/* Mobile toggle */}
        <button
          className="md:hidden p-2 rounded-md text-[#222]"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <nav
          className="md:hidden bg-white border-t border-[#E0E0E0] px-6 py-4 flex flex-col gap-4"
          aria-label="Menú móvil"
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-[#444] hover:text-[#1B5E20] transition-colors"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#medicos"
            className="text-sm bg-[#1B5E20] text-white px-4 py-2 rounded-md text-center hover:bg-[#2E7D32] transition-colors"
            onClick={() => setOpen(false)}
          >
            Agendar consulta
          </a>
        </nav>
      )}
    </header>
  );
}
