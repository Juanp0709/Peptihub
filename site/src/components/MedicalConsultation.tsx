import { Stethoscope, MessageCircle, CalendarCheck, ShieldCheck } from "lucide-react";

export default function MedicalConsultation() {
  return (
    <section id="medicos" className="py-20 px-6 bg-[#1B5E20]">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* Left */}
        <div>
          <p className="text-xs font-medium text-[#A5D6A7] uppercase tracking-widest mb-3">
            Orientación médica personalizada
          </p>
          <h2 className="font-serif text-3xl md:text-4xl text-white mb-5 leading-tight">
            ¿No sabes qué péptido
            es para ti?
          </h2>
          <p className="text-[#C8E6C9] text-lg leading-relaxed mb-8">
            Habla con un médico especializado que te guía. Sin protocolos
            genéricos de internet. Sin guesswork. Una consulta real, con alguien
            que entiende de péptidos.
          </p>

          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href="#"
              className="inline-flex items-center justify-center gap-2 bg-white text-[#1B5E20] px-6 py-3 rounded-md text-sm font-medium hover:bg-[#F1F8F1] transition-colors"
            >
              <MessageCircle size={16} />
              Agendar por WhatsApp
            </a>
            <a
              href="#"
              className="inline-flex items-center justify-center gap-2 border border-[#4CAF50] text-white px-6 py-3 rounded-md text-sm font-medium hover:bg-[#2E7D32] transition-colors"
            >
              <CalendarCheck size={16} />
              Agendar consulta
            </a>
          </div>
        </div>

        {/* Right — trust points */}
        <div className="grid grid-cols-1 gap-4">
          {[
            {
              icon: Stethoscope,
              title: "Médicos especializados",
              desc: "Solo trabajamos con profesionales con experiencia real en medicina funcional y péptidos.",
            },
            {
              icon: ShieldCheck,
              title: "Protocolo personalizado",
              desc: "No hay un único protocolo para todos. El médico revisa tu caso antes de recomendar cualquier cosa.",
            },
            {
              icon: CalendarCheck,
              title: "Seguimiento incluido",
              desc: "La consulta no termina con la receta. Puedes hacer seguimiento a tu protocolo con el mismo especialista.",
            },
          ].map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="flex items-start gap-4 bg-[#2E7D32] p-5 rounded-xl border border-[#388E3C]"
            >
              <div className="shrink-0 w-10 h-10 rounded-lg bg-[#1B5E20] border border-[#388E3C] flex items-center justify-center">
                <Icon size={18} className="text-[#A5D6A7]" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white mb-1">{title}</p>
                <p className="text-xs text-[#C8E6C9] leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
