"use client";

import { motion } from "framer-motion";
import { ArrowRight, BookOpen, CheckCircle2, SignpostBig } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TrafficSignIcon, type SignId } from "@/components/traffic-sign-icon";

const SIMULACRO_HREF = "/simulacro-examen-manejo-monterrey";

const PREVIEW_SIGNS: SignId[] = ["alto", "ceda-paso", "glorieta"];

const POINTS = [
  { icon: BookOpen, text: "20 preguntas de conocimientos generales" },
  { icon: SignpostBig, text: "25 señales de tránsito para identificar" },
  { icon: CheckCircle2, text: "Tu resultado al instante, con lo que fallaste y la respuesta correcta" },
];

export function ExamTeaser() {
  return (
    <section
      id="simulacro"
      className="relative overflow-hidden bg-navy-900 py-24 md:py-28"
    >
      <div className="pointer-events-none absolute inset-0 bg-grid-faint opacity-40" />
      <div className="pointer-events-none absolute -left-24 top-0 h-[360px] w-[360px] rounded-full bg-lime-500/10 blur-[140px]" />

      <div className="container relative grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.1fr,0.9fr]">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-eyebrow text-lime-500">Simulacro gratis</span>
          <h2 className="mt-4 text-balance font-display text-3xl font-bold tracking-tight text-white md:text-[2.75rem]">
            Practica tu examen teórico antes de presentarlo
          </h2>
          <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-white/60">
            Contesta 45 preguntas como las del examen que aplicamos en la
            escuela. Es gratis y no necesitas dejar tus datos. Además, el día de
            teoría en nuestras oficinas ya viene incluido en todos los paquetes.
          </p>

          <ul className="mt-7 flex flex-col gap-3">
            {POINTS.map((point) => (
              <li key={point.text} className="flex items-start gap-3 text-[15px] text-white/80">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-lime-500/15 text-lime-400">
                  <point.icon className="h-4 w-4" strokeWidth={2} />
                </span>
                {point.text}
              </li>
            ))}
          </ul>

          <Button asChild size="lg" variant="primary" className="btn-shine mt-9">
            <a href={SIMULACRO_HREF}>
              Comenzar simulacro
              <ArrowRight className="h-4 w-4" />
            </a>
          </Button>
          <p className="mt-4 max-w-md text-xs text-white/40">
            Es una herramienta de práctica. No es el examen oficial de Vialidad
            y Tránsito de Monterrey.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mx-auto grid w-full max-w-sm grid-cols-3 gap-3 lg:max-w-none"
          aria-hidden="true"
        >
          {PREVIEW_SIGNS.map((sign) => (
            <div
              key={sign}
              className="flex aspect-square items-center justify-center rounded-2xl bg-white p-4 shadow-card ring-1 ring-white/10"
            >
              <TrafficSignIcon sign={sign} className="h-full w-full" />
            </div>
          ))}
          <div className="col-span-3 rounded-2xl border border-white/10 bg-white/[0.04] p-5 text-center">
            <p className="font-display text-lg font-semibold text-white">
              ¿Qué señal es esta?
            </p>
            <p className="mt-1 text-sm text-white/50">
              Así de claro: eliges, avanzas y ves tu calificación al final.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
