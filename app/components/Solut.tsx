"use client";


import Image from "next/image";

// Card data structured as JSON
const cardsData = [
  {
    "title": "Laboratorios",
    "description": "Acompañamos a laboratorios y profesionales con tecnología que facilita la toma de decisiones clínicas y contribuye a diagnósticos más seguros para los pacientes.",
    "image": "https://images.unsplash.com/photo-1576086213369-97a306d36557?q=80&w=1000&auto=format&fit=crop"
  },
  {
    "title": "Dispositivos médicos",
    "description": "Ofrecemos soluciones innovadoras en dispositivos médicos para mejorar la calidad de vida de los pacientes y optimizar los procesos clínicos.",
    "image": "https://images.unsplash.com/photo-1551076805-e1869033e561?q=80&w=1000&auto=format&fit=crop"
  },
  {
    "title": "Farma",
    "description": "Garantizamos la excelencia en la cadena de suministro farmacéutica con tecnología de punta y trazabilidad avanzada.",
    "image": "https://images.unsplash.com/photo-1576602976143-09ea4ee77a8d?q=80&w=1000&auto=format&fit=crop"
  }
];

export default function Solut() {
  return (
    <section className="flex min-h-screen items-center justify-center bg-gray-50 py-16 px-4">
      <div className="flex w-full max-w-6xl flex-col gap-6 md:flex-row">
        {cardsData.map((card, index) => (
          <div 
            key={index} 
            className="group relative h-[500px] w-full overflow-hidden rounded-3xl bg-gray-100 shadow-lg md:w-1/3"
          >
            {/* Background Image with Scale on Hover */}
            <Image
              src={card.image}
              alt={card.title}
              fill
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 33vw"
            />

            {/* Gradient Overlay for Text Readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity duration-500 group-hover:via-black/40" />

            {/* Top Center Logo (Three overlapping circles) */}
            <div className="absolute left-1/2 top-8 -translate-x-1/2 text-white">
              <svg width="32" height="32" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="20" cy="15" r="9" fill="currentColor" />
                <circle cx="12" cy="28" r="9" fill="currentColor" />
                <circle cx="28" cy="28" r="9" fill="currentColor" />
              </svg>
            </div>

            {/* Text Content Area */}
            <div className="absolute bottom-10 left-8 right-8 z-10 flex flex-col text-white">
              <h2 className="text-4xl font-light tracking-wide text-white">{card.title}</h2>

              {/* ANIMATED BLOCK: Flows up on hover */}
              <div className="mt-4 flex flex-col space-y-3 transition-all duration-500 ease-in-out translate-y-6 opacity-0 group-hover:translate-y-0 group-hover:opacity-100">
                
                {/* Separator Line */}
                <div className="h-px w-12 bg-white/70" />

                {/* Description */}
                <p className="text-sm font-light leading-relaxed text-white/90">
                  {card.description}
                </p>

                {/* Call to Action */}
                <div className="mt-2 flex items-center gap-2 text-sm font-medium tracking-wide text-white/90 hover:text-white transition-colors">
                  Explorar <span className="text-[10px]">::</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}