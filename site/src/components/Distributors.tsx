import { CheckCircle, MessageCircle, ExternalLink } from "lucide-react";

const distributors = [
  {
    name: "DistribuidorA Colombia",
    location: "Bogotá, COL",
    products: ["BPC-157", "TB-500", "CJC-1295", "Ipamorelin"],
    features: ["Envío nacional", "Factura electrónica", "Asesoría por WhatsApp"],
    verified: true,
    whatsapp: "#",
    website: "#",
  },
  {
    name: "DistribuidorB Colombia",
    location: "Medellín, COL",
    products: ["Semaglutide", "PT-141", "Melanotan II", "GHK-Cu"],
    features: ["Envío 24-48h", "Pago seguro", "Certificados de calidad"],
    verified: true,
    whatsapp: "#",
    website: "#",
    featured: true,
  },
  {
    name: "DistribuidorC Colombia",
    location: "Cali, COL",
    products: ["Epithalon", "Semax", "Selank", "DSIP"],
    features: ["Péptidos nootrópicos", "Stock permanente", "Asesoría especializada"],
    verified: true,
    whatsapp: "#",
    website: "#",
  },
];

export default function Distributors() {
  return (
    <section id="distribuidores" className="py-20 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <p className="text-xs font-medium text-[#4CAF50] uppercase tracking-widest mb-2">
            Distribuidores
          </p>
          <h2 className="font-serif text-3xl md:text-4xl text-[#1B5E20] mb-4">
            Compara y elige con información.
          </h2>
          <p className="text-[#555] max-w-xl">
            Todos los distribuidores de esta lista pasaron por un proceso de validación.
            Puedes contactarlos directo, sin intermediarios.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {distributors.map((dist) => (
            <div
              key={dist.name}
              className={`relative rounded-xl border p-6 flex flex-col transition-shadow hover:shadow-md ${
                dist.featured
                  ? "border-[#4CAF50] shadow-sm"
                  : "border-[#E0E0E0]"
              }`}
            >
              {dist.featured && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="bg-[#4CAF50] text-white text-xs font-medium px-3 py-1 rounded-full whitespace-nowrap">
                    Más contactado
                  </span>
                </div>
              )}

              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="font-serif text-lg text-[#222] mb-0.5">
                    {dist.name}
                  </h3>
                  <p className="text-xs text-[#888]">{dist.location}</p>
                </div>
                {dist.verified && (
                  <div className="flex items-center gap-1 text-[#1B5E20]" title="Verificado por PeptiHub">
                    <CheckCircle size={16} />
                    <span className="text-xs font-medium">Verificado</span>
                  </div>
                )}
              </div>

              <div className="mb-4">
                <p className="text-xs font-medium text-[#888] mb-2">Productos principales</p>
                <div className="flex flex-wrap gap-1.5">
                  {dist.products.map((p) => (
                    <span
                      key={p}
                      className="text-xs bg-[#F5F5F5] border border-[#E0E0E0] text-[#444] px-2 py-0.5 rounded"
                    >
                      {p}
                    </span>
                  ))}
                </div>
              </div>

              <ul className="mb-6 space-y-1.5 flex-1">
                {dist.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-xs text-[#555]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#4CAF50] shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>

              <div className="flex gap-2">
                <a
                  href={dist.whatsapp}
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-[#1B5E20] text-white text-xs font-medium py-2.5 rounded-md hover:bg-[#2E7D32] transition-colors"
                  aria-label={`Contactar ${dist.name} por WhatsApp`}
                >
                  <MessageCircle size={13} />
                  WhatsApp
                </a>
                <a
                  href={dist.website}
                  className="inline-flex items-center justify-center gap-1.5 border border-[#E0E0E0] text-[#555] text-xs font-medium px-3 py-2.5 rounded-md hover:border-[#1B5E20] hover:text-[#1B5E20] transition-colors"
                  aria-label={`Ver sitio de ${dist.name}`}
                >
                  <ExternalLink size={13} />
                  Ver
                </a>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-6 text-center text-xs text-[#888]">
          ¿Eres distribuidor y quieres aparecer aquí?{" "}
          <a href="#" className="text-[#1B5E20] underline underline-offset-2">
            Contáctanos
          </a>
        </p>
      </div>
    </section>
  );
}
