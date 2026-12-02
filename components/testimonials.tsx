"use client";

import { motion } from "framer-motion";
import { ExternalLink, Star, Quote } from "lucide-react";
import { SpotlightCard } from "@/components/spotlight-card";

const GOOGLE_MAPS_URL =
  "https://www.google.com/maps/place/Yo+Te+Ense%C3%B1o-Escuela+de+Manejo/@25.7632509,-100.4136749,17z";

// Datos de la ficha de Google Maps (revisados el 2 de diciembre de 2026).
// Si cambian, actualízalos aquí.
const GOOGLE_RATING = "5.0";
const GOOGLE_REVIEW_COUNT = 29;

type Source = "google" | "oficina";

interface Testimonial {
  name: string;
  role?: string;
  quote: string;
  source: Source;
}

// Reseñas reales. Las de Google se copian como las escribió cada persona, sin
// emojis (solo se corrigió "te han sentir" por "te hacen sentir" en la de Lily).
// Las de oficina son tarjetas escritas a mano por alumnos y se transcriben con
// ortografía corregida. Solo nombre + inicial.
const TESTIMONIALS: Testimonial[] = [
  {
    name: "Carmen R.",
    role: "Curso Avanzado",
    quote:
      "Excelente escuela para aprender a manejar, invertí en el curso avanzado y fue la mejor decisión, muy buena atención por parte de todo el personal, muy recomendada!",
    source: "google",
  },
  {
    name: "Nicole Z.",
    quote:
      "La recomendaría mil veces, excelente servicio en cuanto vía mensajes, gran atención de las personas, gran disponibilidad y accesibilidad para mi aprendizaje y carros super cómodos y en buen estado.",
    source: "google",
  },
  {
    name: "Angel E.",
    quote:
      "Enseñan súper bien, son muy amables y tienen paciencia para enseñar y detectan tus fallos y te hacen prácticar lo que te falla, súper bien la verdad lo recomendaría.",
    source: "google",
  },
  {
    name: "Lily C.",
    quote:
      "100% recomendada, super buena atención de los trabajadores e instructores. Te hacen sentir segura en todo momento.",
    source: "google",
  },
  {
    name: "María Fernanda B.",
    quote:
      "Excelente servicio, son muy pacientes y aprendes lo más básico, aunque no hubieras tenido algún aprendizaje previo.",
    source: "google",
  },
  {
    name: "Ian J.",
    quote:
      "Increible escuela, aprendi muy rapido, tambien me toco un buen instructor, excelentes precios.",
    source: "google",
  },
  {
    name: "Briseida H.",
    role: "Alumna, paquete Express",
    quote:
      "Excelente atención, muy buenos precios, tienen buena información y te capacitan muy bien. 10/10.",
    source: "oficina",
  },
  {
    name: "José Adrián",
    role: "Alumno, paquete Básico",
    quote:
      "Me encantó el trato de cada una de las personas que me atendieron. Clases con demasiado aprendizaje donde en todo momento te sientes con confianza.",
    source: "oficina",
  },
  {
    name: "Gastón C.",
    role: "Alumno, paquete Express",
    quote:
      "Al principio estaba un poco nervioso por cómo maneja la gente aquí en Monterrey, pero el simulador y mi instructora, muy profesional y muy paciente, me ayudaron mucho.",
    source: "oficina",
  },
];

const SOURCE_LABEL: Record<Source, string> = {
  google: "Reseña en Google",
  oficina: "Tarjeta de la oficina",
};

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

          <motion.a
            href={GOOGLE_MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mx-auto mt-6 inline-flex items-center gap-3 rounded-full border border-ink-100 bg-white px-5 py-2.5 shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:shadow-card"
          >
            <span className="font-display text-xl font-bold text-navy-900">
              {GOOGLE_RATING}
            </span>
            <span className="flex gap-0.5" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-orange-500 text-orange-500" />
              ))}
            </span>
            <span className="text-sm text-ink-500">
              {GOOGLE_REVIEW_COUNT} opiniones en Google
            </span>
            <ExternalLink className="h-3.5 w-3.5 text-ink-300" />
          </motion.a>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3">
          {TESTIMONIALS.map((testimonial, index) => (
            <motion.div
              key={`${testimonial.source}-${testimonial.name}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.55,
                delay: (index % 3) * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <SpotlightCard className="surface-card group relative flex h-full flex-col rounded-2xl p-8 transition-all duration-500 hover:-translate-y-1 hover:shadow-card">
                <div className="flex items-center justify-between">
                  <Quote
                    className="h-8 w-8 text-lime-500/60 transition-colors duration-500 group-hover:text-lime-500"
                    strokeWidth={1.6}
                  />
                  <span className="text-[11px] font-semibold uppercase tracking-wide text-ink-300">
                    {SOURCE_LABEL[testimonial.source]}
                  </span>
                </div>
                <div className="mt-4 flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-orange-500 text-orange-500" />
                  ))}
                </div>
                <blockquote className="mt-4 flex-1 text-[15.5px] leading-relaxed text-ink-700">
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
                    {testimonial.role && (
                      <p className="text-xs text-ink-500">{testimonial.role}</p>
                    )}
                  </div>
                </figcaption>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href={GOOGLE_MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 underline decoration-lime-500 decoration-2 underline-offset-4 transition-colors hover:text-orange-600"
          >
            Ver todas las opiniones en Google Maps
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
