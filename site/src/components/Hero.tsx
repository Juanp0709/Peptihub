import { ArrowRight, ShieldCheck, BookOpen, Stethoscope } from "lucide-react";

export default function Hero() {
  return (
    <section className="pt-32 pb-20 px-6 bg-white">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* Left — copy */}
        <div>
          <div className="inline-flex items-center gap-2 bg-[#E8F5E9] text-[#1B5E20] text-xs font-medium px-3 py-1.5 rounded-full mb-6">
            <ShieldCheck size={13} />
            Distribuidores verificados · Médicos reales
          </div>

          <h1 className="font-serif text-4xl md:text-5xl text-[#1B5E20] leading-tight mb-5">
            Péptidos con información
            que puedes confiar.
          </h1>

          <p className="text-[#555] text-lg leading-relaxed mb-8 max-w-md">
            Aquí encuentras artículos educativos, comparas distribuidores verificados
            y agendas con médicos especializados. Sin guesswork. Sin intermediarios opacos.
          </p>

          <div className="flex flex-wrap gap-3">
            <a
              href="#articulos"
              className="inline-flex items-center gap-2 bg-[#1B5E20] text-white px-6 py-3 rounded-md text-sm font-medium hover:bg-[#2E7D32] transition-colors"
            >
              Explora nuestro blog
              <ArrowRight size={15} />
            </a>
            <a
              href="#distribuidores"
              className="inline-flex items-center gap-2 border border-[#1B5E20] text-[#1B5E20] px-6 py-3 rounded-md text-sm font-medium hover:bg-[#F1F8F1] transition-colors"
            >
              Ver distribuidores
            </a>
          </div>
        </div>

        {/* Right — stats / trust signals */}
        <div className="grid grid-cols-1 gap-4">
          {[
            {
              icon: BookOpen,
              title: "Artículos científicos",
              desc: "Contenido escrito con base en investigación. Nada de rumores ni marketing disfrazado.",
              href: "#articulos",
            },
            {
              icon: ShieldCheck,
              title: "Distribuidores verificados",
              desc: "Solo incluimos proveedores que pasaron por un proceso de validación.",
              href: "#distribuidores",
            },
            {
              icon: Stethoscope,
              title: "Orientación médica",
              desc: "Habla con un médico que entiende de péptidos antes de empezar cualquier protocolo.",
              href: "#medicos",
            },
          ].map(({ icon: Icon, title, desc, href }) => (
            <a
              key={title}
              href={href}
              className="flex items-start gap-4 bg-[#F5F5F5] p-5 rounded-xl border border-[#E0E0E0] hover:border-[#4CAF50] transition-colors group"
            >
              <div className="shrink-0 w-10 h-10 rounded-lg bg-white border border-[#E0E0E0] flex items-center justify-center group-hover:border-[#4CAF50] transition-colors">
                <Icon size={18} className="text-[#1B5E20]" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[#222] mb-1">{title}</p>
                <p className="text-xs text-[#666] leading-relaxed">{desc}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
