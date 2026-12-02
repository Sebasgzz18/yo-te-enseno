"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { SpotlightCard } from "@/components/spotlight-card";

// Reseñas reales, escritas a mano por los alumnos en las tarjetas de la
// oficina. Se transcriben con ortografía corregida y solo nombre + inicial.
const TESTIMONIALS = [
  {
    name: "Briseida H.",
    role: "Alumna, paquete Express",
    quote:
      "Excelente atención, muy buenos precios, tienen buena información y te capacitan muy bien. 10/10.",
  },
  {
    name: "José Adrián",
    role: "Alumno, paquete Básico",
    quote:
      "Me encantó el trato de cada una de las personas que me atendieron. Clases con demasiado aprendizaje donde en todo momento te sientes con confianza.",
  },
  {
    name: "Gastón C.",
    role: "Alumno, paquete Express",
    quote:
      "Al principio estaba un poco nervioso por cómo maneja la gente aquí en Monterrey, pero el simulador y mi instructora, muy profesional y muy paciente, me ayudaron mucho.",
  },
];

export function Testimonials() {
  return (
    <section id="testimonios" className="relative overflow-hidden bg-white py-24 md:py-32">
      <div className="pointer-events-none absolute -right-32 top-32 h-[380px] w-[380px] rounded-full bg-orange-500/[0.06] blur-[120px]" />

      <div className="container relative">
        <div className="mx-auto max-w-2xl text-center">
          <motion.span
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-eyebrow text-orange-600"
          >
            Testimonios
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.05 }}
            className="mt-4 text-balance font-display text-3xl font-bold tracking-tight text-navy-900 md:text-[2.75rem]"
          >
            Lo que dicen nuestros alumnos
          </motion.h2>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-5 md:grid-cols-3">
          {TESTIMONIALS.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              <SpotlightCard className="surface-card group relative h-full rounded-2xl p-8 transition-all duration-500 hover:-translate-y-1 hover:shadow-card">
                <Quote
                  className="h-8 w-8 text-lime-500/60 transition-colors duration-500 group-hover:text-lime-500"
                  strokeWidth={1.6}
                />
                <div className="mt-4 flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-orange-500 text-orange-500" />
                  ))}
                </div>
                <blockquote className="mt-4 text-[15.5px] leading-relaxed text-ink-700">
                  “{testimonial.quote}”
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-navy-800 to-navy-950 font-display text-sm font-semibold text-lime-500 ring-2 ring-lime-500/20">
                    {testimonial.name.charAt(0)}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-navy-900">
                      {testimonial.name}
                    </p>
                    <p className="text-xs text-ink-500">{testimonial.role}</p>
                  </div>
                </figcaption>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
