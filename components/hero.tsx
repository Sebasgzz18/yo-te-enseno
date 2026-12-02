"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AnimatedCounter } from "@/components/animated-counter";

const GOOGLE_MAPS_URL =
  "https://www.google.com/maps/place/Yo+Te+Ense%C3%B1o-Escuela+de+Manejo/@25.7632509,-100.4136749,17z";

const STATS: {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
  count: boolean;
}[] = [
  { value: 1200, suffix: "+", label: "alumnos titulados", count: true },
  { value: 1999, prefix: "$", label: "paquetes desde (MXN)", count: false },
  { value: 100, suffix: "%", label: "autos con doble pedal", count: false },
];

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-navy-900 pb-28 pt-40 md:pb-40 md:pt-48"
    >
      {/* Fondo sobrio: grid tenue y un solo resplandor de marca */}
      <div className="pointer-events-none absolute inset-0 bg-grid-faint opacity-50" />
      <div className="pointer-events-none absolute -top-40 right-[-8%] h-[520px] w-[520px] rounded-full bg-lime-500/15 blur-[150px]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-navy-900 to-transparent" />

      {/* Mascota — flota a la derecha en pantallas grandes */}
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.9, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none absolute bottom-0 right-[2%] hidden w-[240px] animate-float xl:block 2xl:right-[6%] 2xl:w-[280px]"
      >
        <Image
          src="/brand/mascot.webp"
          alt="Mascota de Yo Te Enseño, escuela de manejo"
          width={1021}
          height={1501}
          className="h-auto w-full drop-shadow-[0_30px_40px_rgba(0,0,0,0.45)]"
          priority
        />
      </motion.div>

      <div className="container relative">
        <div className="mx-auto max-w-3xl text-center">
          <motion.a
            href={GOOGLE_MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="glass-panel mb-6 inline-flex items-center gap-2.5 rounded-full px-4 py-1.5 text-xs font-semibold text-white/90 transition-colors hover:border-lime-500/40"
          >
            <span className="flex gap-0.5" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-3.5 w-3.5 fill-lime-500 text-lime-500" />
              ))}
            </span>
            5.0 · 29 opiniones en Google
          </motion.a>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="text-balance font-display text-[2.6rem] font-bold leading-[1.06] tracking-tight text-white sm:text-6xl md:text-[4.4rem]"
          >
            Perdemos el miedo,
            <br />
            <span className="relative inline-block text-gradient-lime">
              ganamos confianza
              <svg
                className="absolute -bottom-2 left-0 w-full opacity-90"
                viewBox="0 0 300 12"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <motion.path
                  d="M2 9 C 80 2, 220 2, 298 9"
                  stroke="#FF7A29"
                  strokeWidth="4"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 1, ease: "easeOut" }}
                />
              </svg>
            </span>{" "}
            al volante.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mx-auto mt-7 max-w-xl text-balance text-[17px] leading-relaxed text-white/65 md:text-lg"
          >
            Clases de manejo personalizadas en Monterrey, a tu ritmo, con
            instructores pacientes y autos equipados con doble pedal. Tú
            eliges el horario, nosotros nos encargamos del resto.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <Button asChild size="lg" variant="primary" className="btn-shine">
              <a href="#paquetes" className="group">
                Ver paquetes y precios
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </Button>
            <Button asChild size="lg" variant="outlineLight">
              <a href="/simulacro-examen-manejo-monterrey">Simulacro de examen gratis</a>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto mt-10 w-[150px] animate-float xl:hidden"
          >
            <Image
              src="/brand/mascot.webp"
              alt="Mascota de Yo Te Enseño, escuela de manejo"
              width={1021}
              height={1501}
              className="h-auto w-full drop-shadow-[0_20px_30px_rgba(0,0,0,0.4)]"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mx-auto mt-16 flex max-w-xl flex-wrap items-center justify-center gap-x-10 gap-y-6 border-t border-white/10 pt-10"
          >
            {STATS.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="font-display text-2xl font-bold text-white md:text-3xl">
                  <AnimatedCounter
                    value={stat.value}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                    animateValue={stat.count}
                  />
                </p>
                <p className="mt-1 text-xs text-white/50">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
