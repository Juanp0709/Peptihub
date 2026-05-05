import { ArrowRight, Clock } from "lucide-react";

const articles = [
  {
    tag: "Introducción",
    title: "¿Qué son los péptidos y por qué importan?",
    excerpt:
      "Los péptidos son cadenas cortas de aminoácidos que actúan como mensajeros en el cuerpo. Aprende cómo funcionan, qué los diferencia de las proteínas y por qué han ganado tanta atención en el mundo de la medicina regenerativa.",
    readTime: "6 min",
    slug: "#",
  },
  {
    tag: "BPC-157",
    title: "BPC-157: lo que dice la evidencia hasta hoy",
    excerpt:
      "Este péptido de origen gástrico es uno de los más estudiados. Revisamos los estudios disponibles, qué muestran, qué no prueban todavía, y por qué es clave entender la diferencia.",
    readTime: "8 min",
    slug: "#",
  },
  {
    tag: "Protocolo",
    title: "Cómo elegir un péptido sin perderte en el proceso",
    excerpt:
      "Antes de comprar cualquier péptido, hay preguntas que debes responder. Objetivo, historial de salud, vía de administración. Esta guía te ayuda a ordenar el proceso.",
    readTime: "5 min",
    slug: "#",
  },
];

export default function Blog() {
  return (
    <section id="articulos" className="py-20 px-6 bg-[#F5F5F5]">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="text-xs font-medium text-[#4CAF50] uppercase tracking-widest mb-2">
              Educación
            </p>
            <h2 className="font-serif text-3xl md:text-4xl text-[#1B5E20]">
              Artículos para entender,<br />no solo para comprar.
            </h2>
          </div>
          <a
            href="#"
            className="hidden md:inline-flex items-center gap-2 text-sm text-[#1B5E20] font-medium hover:gap-3 transition-all"
          >
            Ver todos los artículos
            <ArrowRight size={15} />
          </a>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {articles.map((article) => (
            <article
              key={article.title}
              className="bg-white rounded-xl border border-[#E0E0E0] p-6 flex flex-col hover:border-[#4CAF50] transition-colors"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-medium text-[#1B5E20] bg-[#E8F5E9] px-2.5 py-1 rounded-full">
                  {article.tag}
                </span>
                <span className="flex items-center gap-1 text-xs text-[#888]">
                  <Clock size={11} />
                  {article.readTime}
                </span>
              </div>
              <h3 className="font-serif text-lg text-[#222] mb-3 leading-snug">
                {article.title}
              </h3>
              <p className="text-sm text-[#666] leading-relaxed flex-1">
                {article.excerpt}
              </p>
              <a
                href={article.slug}
                className="mt-5 inline-flex items-center gap-1.5 text-sm text-[#1B5E20] font-medium hover:gap-2.5 transition-all"
              >
                Leer artículo
                <ArrowRight size={14} />
              </a>
            </article>
          ))}
        </div>

        <div className="mt-8 text-center md:hidden">
          <a
            href="#"
            className="inline-flex items-center gap-2 text-sm text-[#1B5E20] font-medium"
          >
            Ver todos los artículos
            <ArrowRight size={15} />
          </a>
        </div>
      </div>
    </section>
  );
}
