import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Andrés M.",
    location: "Bogotá",
    text: "Llevaba meses buscando información sobre BPC-157 y todo lo que encontraba era confuso o claramente de alguien queriendo vender algo. PeptiHub fue lo primero que me dio información clara sin presionarme.",
    rating: 5,
  },
  {
    name: "Carolina R.",
    location: "Medellín",
    text: "La consulta con el médico me cambió el enfoque. Yo creía que necesitaba un péptido y después de hablar con él entendí que primero había que resolver otras cosas. Eso es lo que uno necesita, honestidad.",
    rating: 5,
  },
  {
    name: "Felipe G.",
    location: "Cali",
    text: "Compré con uno de los distribuidores verificados. El proceso fue transparente, llegó bien empacado y en el tiempo prometido. Sin dramas. Volvería a comprar.",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section id="testimonios" className="py-20 px-6 bg-[#F5F5F5]">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12 text-center">
          <p className="text-xs font-medium text-[#4CAF50] uppercase tracking-widest mb-2">
            Lo que dicen
          </p>
          <h2 className="font-serif text-3xl md:text-4xl text-[#1B5E20]">
            Experiencias reales.
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="bg-white rounded-xl border border-[#E0E0E0] p-6 flex flex-col"
            >
              <div className="flex gap-0.5 mb-4" aria-label={`${t.rating} de 5 estrellas`}>
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    className="text-[#4CAF50] fill-[#4CAF50]"
                    aria-hidden="true"
                  />
                ))}
              </div>
              <blockquote className="text-sm text-[#555] leading-relaxed flex-1 italic mb-4">
                &ldquo;{t.text}&rdquo;
              </blockquote>
              <figcaption>
                <p className="text-sm font-semibold text-[#222]">{t.name}</p>
                <p className="text-xs text-[#888]">{t.location}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
