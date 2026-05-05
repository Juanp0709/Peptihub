"use client";

import { useState } from "react";
import { X, FlaskConical } from "lucide-react";

export default function DisclaimerPopup() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="disclaimer-title"
      className="fixed bottom-6 right-6 z-50 max-w-sm w-full bg-white border border-[#E0E0E0] rounded-xl shadow-lg p-5"
    >
      <button
        onClick={() => setVisible(false)}
        className="absolute top-3 right-3 text-[#888] hover:text-[#222] transition-colors"
        aria-label="Cerrar aviso"
      >
        <X size={16} />
      </button>

      <div className="flex items-start gap-3">
        <div className="mt-0.5 shrink-0 w-8 h-8 rounded-full bg-[#E8F5E9] flex items-center justify-center">
          <FlaskConical size={16} className="text-[#1B5E20]" />
        </div>
        <div>
          <p id="disclaimer-title" className="text-sm font-semibold text-[#222] mb-1">
            Contenido educativo
          </p>
          <p className="text-xs text-[#666] leading-relaxed mb-3">
            Este sitio ofrece información científica sobre péptidos. No reemplaza el
            consejo médico. Si buscas un protocolo personalizado, habla con un especialista.
          </p>
          <div className="flex gap-2 flex-wrap">
            <a
              href="#medicos"
              onClick={() => setVisible(false)}
              className="text-xs bg-[#1B5E20] text-white px-3 py-1.5 rounded-md hover:bg-[#2E7D32] transition-colors"
            >
              Agendar consulta
            </a>
            <button
              onClick={() => setVisible(false)}
              className="text-xs text-[#1B5E20] underline underline-offset-2"
            >
              Leer términos
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
