"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface GalleryItem {
  label: string;
  alt: string;
  image: string;
  // Clases de la rejilla (cuántas columnas/filas ocupa la foto).
  span: string;
  position?: string;
}

// Todas son fotos reales de la escuela. Para agregar más, copia la foto a
// /public/gallery y añade una fila aquí.
const ITEMS: GalleryItem[] = [
  {
    label: "Prácticas con conos",
    alt: "Auto de Yo Te Enseño practicando maniobras con conos en un terreno abierto de Monterrey",
    image: "/gallery/practica-conos.jpg",
    span: "col-span-2",
    position: "object-[50%_62%]",
  },
  {
    label: "Nuestras oficinas",
    alt: "Recepción de las oficinas de Yo Te Enseño, escuela de manejo, con el logo en la pared y la lista de paquetes",
    image: "/gallery/oficinas.jpg",
    span: "col-span-2 md:col-span-1 md:row-span-2",
    position: "object-[50%_55%]",
  },
  {
    label: "Listos para tu clase",
    alt: "Instructor con el pulgar arriba dentro de un auto de Yo Te Enseño con el logo en la puerta",
    image: "/gallery/instructor-auto.jpg",
    span: "col-span-2",
    position: "object-[50%_58%]",
  },
];

export function Gallery() {
  return (
    <section id="galeria" className="relative overflow-hidden bg-ink-100/40 py-24 md:py-32">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[360px] w-[720px] -translate-x-1/2 rounded-full bg-navy-900/[0.04] blur-[130px]" />

      <div className="container relative">
        <div className="mx-auto max-w-2xl text-center">
          <motion.span
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-eyebrow text-orange-600"
          >
            Galería
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.05 }}
            className="mt-4 text-balance font-display text-3xl font-bold tracking-tight text-navy-900 md:text-[2.75rem]"
          >
            Conoce nuestra escuela
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-[17px] leading-relaxed text-ink-500"
          >
            Nuestros autos, nuestras oficinas y el lugar donde practicas.
          </motion.p>
        </div>

        <div className="mt-16 grid auto-rows-[210px] grid-cols-2 gap-4 md:auto-rows-[250px] md:grid-cols-3">
          {ITEMS.map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className={cn(
                "group relative flex flex-col justify-end overflow-hidden rounded-2xl shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-card",
                item.span
              )}
            >
              <Image
                src={item.image}
                alt={item.alt}
                fill
                sizes="(min-width: 768px) 33vw, 50vw"
                className={cn(
                  "object-cover transition-transform duration-700 ease-out group-hover:scale-105",
                  item.position
                )}
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950/80 via-navy-950/5 to-transparent" />
              <p className="relative p-5 font-display text-sm font-semibold text-white">
                {item.label}
              </p>
              <span className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/10 transition-all duration-500 group-hover:ring-white/25" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
